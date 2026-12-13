-- =====================================================================
-- PAGALBOS POKALBIO (chat-support) UŽKLAUSŲ RIBA
-- Paleisti vieną kartą gyvoje bazėje: Supabase → SQL Editor → įklijuoti visą failą → Run.
-- Skriptą saugu leisti pakartotinai. schema.sql šiuos pakeitimus jau apima.
--
-- Kam to reikia: pagalbos pokalbis atviras ir neprisijungusiems lankytojams, o kiekvienas atsakymas
-- kainuoja (OpenAI). Be ribos funkcija galima naudotis kaip nemokamu GPT svetainės sąskaita.
--
-- Skaitiklis laikomas bazėje, nes Edge funkcija tarp užklausų atminties neišsaugo.
-- Lankytojo IP adresas nesaugomas – tik jo neatkuriamas kodas (HMAC), eilutės ištrinamos po paros.
-- =====================================================================

CREATE TABLE IF NOT EXISTS public.chat_rate_limits (
  bucket text NOT NULL,
  window_start timestamptz NOT NULL,
  hits integer NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, window_start)
);

-- RLS įjungtas be jokių taisyklių: lentelę pasiekia tik serveris (service_role)
ALTER TABLE public.chat_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.chat_rate_limits FROM anon, authenticated;

-- Priskaičiuoja vieną užklausą šios valandos skaitikliui ir grąžina, ar riba dar neviršyta
CREATE OR REPLACE FUNCTION public.chat_rate_limit_hit(p_bucket text, p_limit integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_window timestamptz := date_trunc('hour', now());
  v_hits integer;
BEGIN
  INSERT INTO public.chat_rate_limits AS r (bucket, window_start, hits)
  VALUES (p_bucket, v_window, 1)
  ON CONFLICT (bucket, window_start) DO UPDATE SET hits = r.hits + 1
  RETURNING r.hits INTO v_hits;

  -- Senų valandų skaitikliai išvalomi retkarčiais, kad lentelė neaugtų
  IF random() < 0.02 THEN
    DELETE FROM public.chat_rate_limits WHERE window_start < now() - interval '1 day';
  END IF;

  RETURN v_hits <= p_limit;
END;
$$;

-- Kviesti gali tik serveris: kitaip bet kas galėtų išnaudoti bendrą ribą ir išjungti pokalbį visiems
REVOKE ALL ON FUNCTION public.chat_rate_limit_hit(text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.chat_rate_limit_hit(text, integer) TO service_role;
