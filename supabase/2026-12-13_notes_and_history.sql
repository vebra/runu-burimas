-- =====================================================================
-- PATAISYMAS: būrimų užrašai, kasdienės runos užrašai ir istorijos trynimas
-- Paleisti vieną kartą gyvoje bazėje: Supabase → SQL Editor → įklijuoti visą failą → Run.
-- Skriptą saugu leisti pakartotinai. schema.sql šiuos pakeitimus jau apima.
--
-- Kas buvo negerai (sutikrinta su gyva baze 2026-12-13):
--   1. `daily_runes` neturėjo stulpelio `notes`, todėl kasdienės runos užrašų išsaugoti nepavykdavo.
--   2. `divinations` neturėjo UPDATE taisyklės: būrimo užrašai „išsaugomi", bet bazėje niekas nepasikeisdavo.
--   3. `divinations` ir `daily_runes` neturėjo DELETE taisyklių: istorijoje „ištrintas" įrašas
--      perkrovus puslapį atsirasdavo vėl.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. KASDIENĖS RUNOS UŽRAŠAI
-- ---------------------------------------------------------------------
ALTER TABLE public.daily_runes ADD COLUMN IF NOT EXISTS notes text;

-- ---------------------------------------------------------------------
-- 2. BŪRIMO UŽRAŠAI
-- Vartotojas gali keisti tik savo būrimo stulpelį `notes`. Kitų stulpelių keisti neleidžiama:
-- pakeitus būrimo tipą, nemokamo plano riba (skaičiuojama iš šios lentelės) nebegaliotų.
-- ---------------------------------------------------------------------
DROP POLICY IF EXISTS "Users update own divination notes" ON public.divinations;
CREATE POLICY "Users update own divination notes"
  ON public.divinations FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

REVOKE UPDATE ON public.divinations FROM anon, authenticated;
GRANT UPDATE (notes) ON public.divinations TO authenticated;

-- ---------------------------------------------------------------------
-- 3. ISTORIJOS ĮRAŠŲ TRYNIMAS – TIK PREMIUM NARIAMS
-- Nemokamam vartotojui trinti neleidžiama: ištrynęs vienintelį Trijų runų būrimą,
-- jis gautų dar vieną nemokamą bandymą.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_premium()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.subscriptions s
    WHERE s.user_id = auth.uid()
      AND s.status = 'active'
      AND (coalesce(s.plan_type, '') NOT IN ('admin', 'promo')
           OR s.current_period_end IS NULL
           OR s.current_period_end > now())
  );
$$;

REVOKE ALL ON FUNCTION public.is_premium() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_premium() TO authenticated;

DROP POLICY IF EXISTS "Premium users delete own divinations" ON public.divinations;
CREATE POLICY "Premium users delete own divinations"
  ON public.divinations FOR DELETE
  USING (auth.uid() = user_id AND public.is_premium());

DROP POLICY IF EXISTS "Premium users delete own daily runes" ON public.daily_runes;
CREATE POLICY "Premium users delete own daily runes"
  ON public.daily_runes FOR DELETE
  USING (auth.uid() = user_id AND public.is_premium());
