-- =====================================================================
-- PREMIUM SAUGUMAS
-- Paleisti vieną kartą: Supabase → SQL Editor → įklijuoti visą failą → Run.
-- Skriptą saugu leisti pakartotinai.
--
-- Ką jis daro:
--   1. Užrakina `subscriptions` lentelę: vartotojas gali tik SKAITYTI savo
--      prenumeratą. Kurti ir keisti ją gali tik serveris (Stripe funkcijos
--      su service_role raktu ir žemiau esanti kodo aktyvavimo funkcija).
--   2. Sukuria aktyvavimo kodų lentelę ir funkciją `redeem_activation_code`,
--      kuri kodą tikrina serveryje (anksčiau kodas buvo matomas svetainės kode).
--   3. Sukuria funkciją `delete_my_account`, kuri profilio puslapyje ištrina
--      vartotojo duomenis kartu su pačia paskyra.
--
-- PRIEŠ PALEIDŽIANT patikrinkite: Edge funkcijos `verify-session`,
-- `create-checkout` ir Stripe „webhook" turi rašyti į `subscriptions`
-- su SUPABASE_SERVICE_ROLE_KEY (ne su vartotojo raktu). Jei rašo vartotojo
-- vardu – po šio skripto mokėjimai nebeaktyvuos Premium, kol funkcijos
-- nebus pataisytos.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PRENUMERATŲ LENTELĖS UŽRAKINIMAS
-- ---------------------------------------------------------------------
ALTER TABLE public.subscriptions ENABLE ROW LEVEL SECURITY;

-- Pašalinamos visos esamos taisyklės (tarp jų – leidžiančios vartotojui pačiam įsirašyti „active")
DO $$
DECLARE
  pol record;
BEGIN
  FOR pol IN
    SELECT policyname FROM pg_policies WHERE schemaname = 'public' AND tablename = 'subscriptions'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.subscriptions', pol.policyname);
  END LOOP;
END $$;

CREATE POLICY "Users view own subscription"
  ON public.subscriptions FOR SELECT
  USING (auth.uid() = user_id);

REVOKE INSERT, UPDATE, DELETE ON public.subscriptions FROM anon, authenticated;

-- ---------------------------------------------------------------------
-- 2. AKTYVAVIMO KODAI
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.activation_codes (
  code        text PRIMARY KEY,
  plan_type   text NOT NULL DEFAULT 'admin',   -- kas bus įrašyta į subscriptions.plan_type
  grant_days  integer,                         -- kiek dienų galioja narystė; NULL = neribotai
  max_uses    integer NOT NULL DEFAULT 1,      -- kiek kartų kodą galima panaudoti
  used_count  integer NOT NULL DEFAULT 0,
  expires_at  timestamptz,                     -- iki kada kodą galima aktyvuoti; NULL = visada
  note        text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.activation_attempts (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  success      boolean NOT NULL,
  attempted_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS activation_attempts_user_time_idx
  ON public.activation_attempts (user_id, attempted_at DESC);

-- RLS įjungtas be jokių taisyklių: iš naršyklės šių lentelių nei skaityti, nei keisti negalima
ALTER TABLE public.activation_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activation_attempts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.activation_codes FROM anon, authenticated;
REVOKE ALL ON public.activation_attempts FROM anon, authenticated;

-- ---------------------------------------------------------------------
-- 3. KODO AKTYVAVIMO FUNKCIJA (kviečiama iš svetainės: supabase.rpc)
-- Grąžina true, jei kodas tinkamas ir narystė suteikta.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.redeem_activation_code(p_code text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user   uuid := auth.uid();
  v_code   public.activation_codes%ROWTYPE;
  v_until  timestamptz;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Neprisijungta';
  END IF;

  -- Apsauga nuo spėliojimo: ne daugiau kaip 5 nesėkmingi bandymai per valandą
  IF (SELECT count(*) FROM public.activation_attempts
      WHERE user_id = v_user AND NOT success AND attempted_at > now() - interval '1 hour') >= 5 THEN
    RAISE EXCEPTION 'Per daug bandymų. Pabandykite vėliau.';
  END IF;

  SELECT * INTO v_code
  FROM public.activation_codes
  WHERE code = btrim(p_code)
    AND used_count < max_uses
    AND (expires_at IS NULL OR expires_at > now())
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO public.activation_attempts (user_id, success) VALUES (v_user, false);
    RETURN false;
  END IF;

  -- Mokančio Stripe prenumeratoriaus įrašo neperrašome (kodas nesunaudojamas)
  IF EXISTS (SELECT 1 FROM public.subscriptions
             WHERE user_id = v_user AND status = 'active' AND stripe_subscription_id IS NOT NULL) THEN
    RETURN false;
  END IF;

  v_until := CASE
    WHEN v_code.grant_days IS NULL THEN now() + interval '100 years'
    ELSE now() + make_interval(days => v_code.grant_days)
  END;

  UPDATE public.subscriptions
  SET status = 'active',
      plan_type = v_code.plan_type,
      current_period_start = now(),
      current_period_end = v_until,
      cancel_at_period_end = false
  WHERE user_id = v_user;

  IF NOT FOUND THEN
    INSERT INTO public.subscriptions (user_id, status, plan_type, current_period_start, current_period_end, cancel_at_period_end)
    VALUES (v_user, 'active', v_code.plan_type, now(), v_until, false);
  END IF;

  UPDATE public.activation_codes SET used_count = used_count + 1 WHERE code = v_code.code;
  INSERT INTO public.activation_attempts (user_id, success) VALUES (v_user, true);

  RETURN true;
END;
$$;

REVOKE ALL ON FUNCTION public.redeem_activation_code(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.redeem_activation_code(text) TO authenticated;

-- ---------------------------------------------------------------------
-- 4. PASKYROS IŠTRYNIMAS (kviečiama iš profilio: supabase.rpc('delete_my_account'))
-- Ištrina vartotojo duomenis IR pačią paskyrą (el. paštą) – to reikalauja BDAR.
-- Iš naršyklės paskyros ištrinti neįmanoma, todėl tai daro ši funkcija.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.delete_my_account()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user  uuid := auth.uid();
  v_table text;
BEGIN
  IF v_user IS NULL THEN
    RAISE EXCEPTION 'Neprisijungta';
  END IF;

  -- Mokama Stripe prenumerata pirmiausia turi būti atšaukta, kitaip mokėjimai tęstųsi
  IF EXISTS (SELECT 1 FROM public.subscriptions
             WHERE user_id = v_user AND status = 'active'
               AND stripe_subscription_id IS NOT NULL AND NOT cancel_at_period_end) THEN
    RAISE EXCEPTION 'Pirmiausia atšaukite prenumeratą';
  END IF;

  -- Vartotojo duomenys (lentelės, kurių nėra, praleidžiamos)
  FOREACH v_table IN ARRAY ARRAY['daily_runes', 'divinations', 'user_favorite_runes', 'journal_entries',
                                 'subscriptions', 'activation_attempts']
  LOOP
    IF to_regclass('public.' || v_table) IS NOT NULL THEN
      EXECUTE format('DELETE FROM public.%I WHERE user_id = $1', v_table) USING v_user;
    END IF;
  END LOOP;

  DELETE FROM auth.users WHERE id = v_user;
END;
$$;

REVOKE ALL ON FUNCTION public.delete_my_account() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;

-- ---------------------------------------------------------------------
-- 5. KAIP SUKURTI KODĄ (paleisti atskirai, pakeitus reikšmes)
-- ---------------------------------------------------------------------
-- Senasis kodas buvo matomas svetainės kode ir git istorijoje – jo nebenaudokite.
-- Kodą sugalvokite ilgą ir atsitiktinį (bent 16 simbolių).
--
-- Neribota narystė sau (vienkartinis kodas):
--   INSERT INTO public.activation_codes (code, note)
--   VALUES ('CIA-IRASYKITE-SAVO-ILGA-KODA', 'Savininko paskyra');
--
-- Dovanų kodas: 30 dienų Premium, galima panaudoti 50 kartų, galioja iki metų pabaigos:
--   INSERT INTO public.activation_codes (code, plan_type, grant_days, max_uses, expires_at, note)
--   VALUES ('KALEDOS-2026-XXXXXXXX', 'promo', 30, 50, '2026-12-31', 'Kalėdų akcija');
--
-- Peržiūrėti, kas šiuo metu turi kodu suteiktą Premium:
--   SELECT user_id, plan_type, current_period_end FROM public.subscriptions
--   WHERE stripe_subscription_id IS NULL AND status = 'active';
