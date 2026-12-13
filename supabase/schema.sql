-- =====================================================================
-- RUNŲ BŪRIMAS – DUOMENŲ BAZĖS SCHEMA
--
-- Atitinka gyvą Supabase projektą (sutikrinta 2026-12-13) kartu su pataisymais iš
-- 2026-12-13_notes_and_history.sql.
--
-- Nauja aplinka: Supabase → SQL Editor → paleisti šį failą, tada premium_security.sql
-- (aktyvavimo kodai, redeem_activation_code ir delete_my_account funkcijos).
--
-- Keičiant bazę Supabase skydelyje, tą patį pakeitimą įrašykite ir čia – kitaip iš šių failų
-- bazės atkurti nebepavyks.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ================================
-- RUNOS (viešas katalogas, 24 eilutės)
-- ================================
CREATE TABLE runes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(50) NOT NULL,
  symbol VARCHAR(10) NOT NULL,
  sound VARCHAR(10) NOT NULL,
  meaning TEXT NOT NULL,
  keywords TEXT[] NOT NULL,
  interpretation TEXT NOT NULL,
  reversed_interpretation TEXT,
  element VARCHAR(20),
  aett VARCHAR(20),
  position INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ================================
-- KASDIENĖS RUNOS
-- ================================
CREATE TABLE daily_runes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rune_id UUID REFERENCES runes(id),
  date DATE NOT NULL,
  orientation VARCHAR(20) DEFAULT 'upright',
  reflection TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- ================================
-- BŪRIMAI
-- ================================
CREATE TABLE divinations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  divination_type VARCHAR(50) NOT NULL,
  runes JSONB NOT NULL,
  question TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ================================
-- MĖGSTAMOS RUNOS
-- ================================
CREATE TABLE user_favorite_runes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rune_id UUID REFERENCES runes(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, rune_id)
);

-- ================================
-- DIENORAŠTIS (vienas įrašas per dieną)
-- ================================
CREATE TABLE journal_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  content TEXT NOT NULL,
  mood VARCHAR(10),
  rune_id UUID REFERENCES runes(id),
  rune_name VARCHAR(50),
  rune_symbol VARCHAR(10),
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, date)
);

CREATE INDEX idx_journal_entries_user_date ON journal_entries (user_id, date DESC);

-- ================================
-- PRENUMERATOS
-- Rašo tik serveris: Edge funkcijos (create-checkout, verify-session, stripe-webhook) su service_role raktu
-- ir Postgres funkcija redeem_activation_code. Naršyklė gali tik skaityti savo eilutę.
-- ================================
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id TEXT UNIQUE,
  stripe_subscription_id TEXT UNIQUE,
  status TEXT NOT NULL DEFAULT 'inactive',        -- active | inactive | past_due | canceled
  price_id TEXT,                                   -- Stripe kainos ID (žr. PLANS src/config/access.ts)
  plan_type TEXT,                                  -- monthly | yearly (Stripe) arba admin | promo (aktyvavimo kodas)
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_period_end BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Viena prenumerata vienam vartotojui – Edge funkcijos daro upsert pagal user_id
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions (user_id);
CREATE INDEX idx_subscriptions_status ON subscriptions (status);
CREATE INDEX idx_subscriptions_stripe_customer ON subscriptions (stripe_customer_id);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_subscriptions_updated_at
  BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ================================
-- KLAIDŲ ŽURNALAS (rašo svetainė: src/main.tsx ir ErrorBoundary)
-- ================================
CREATE TABLE error_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  error_message TEXT NOT NULL,
  error_stack TEXT,
  component_stack TEXT,
  url TEXT,
  user_agent TEXT,
  -- Svetainė šio stulpelio nepildo. Jei kada pildys – reikės ON DELETE SET NULL, kitaip neišsitrins paskyra.
  user_id UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ================================
-- KONTAKTŲ FORMOS ŽINUTĖS (svetainė šiuo metu nenaudoja)
-- ================================
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id),
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ================================
-- ROW LEVEL SECURITY – įjungta visoms lentelėms
-- ================================
ALTER TABLE runes ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_runes ENABLE ROW LEVEL SECURITY;
ALTER TABLE divinations ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorite_runes ENABLE ROW LEVEL SECURITY;
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE error_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Ar prisijungęs vartotojas turi galiojančią Premium narystę (ta pati taisyklė kaip usePremium.ts ir interpret-runes)
CREATE OR REPLACE FUNCTION is_premium()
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

REVOKE ALL ON FUNCTION is_premium() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_premium() TO authenticated;

-- Runos: skaityti gali visi, keisti – tik per skydelį
CREATE POLICY "Anyone can read runes"
  ON runes FOR SELECT
  USING (true);

-- Kasdienės runos
CREATE POLICY "Users view own daily runes"
  ON daily_runes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users insert own daily runes"
  ON daily_runes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own daily runes"
  ON daily_runes FOR UPDATE
  USING (auth.uid() = user_id);

-- Istorijos įrašų trynimas – Premium funkcija
CREATE POLICY "Premium users delete own daily runes"
  ON daily_runes FOR DELETE
  USING (auth.uid() = user_id AND is_premium());

-- Būrimai
CREATE POLICY "Users view own divinations"
  ON divinations FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users insert own divinations"
  ON divinations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Keisti galima tik užrašus: jei vartotojas galėtų pakeisti būrimo tipą ar ištrinti įrašą,
-- nemokamo plano riba (skaičiuojama iš šios lentelės, žr. useDivinationCount.ts) nebegaliotų
CREATE POLICY "Users update own divination notes"
  ON divinations FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

REVOKE UPDATE ON divinations FROM anon, authenticated;
GRANT UPDATE (notes) ON divinations TO authenticated;

CREATE POLICY "Premium users delete own divinations"
  ON divinations FOR DELETE
  USING (auth.uid() = user_id AND is_premium());

-- Mėgstamos runos
CREATE POLICY "Users view own favorites"
  ON user_favorite_runes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users insert own favorites"
  ON user_favorite_runes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own favorites"
  ON user_favorite_runes FOR DELETE
  USING (auth.uid() = user_id);

-- Dienoraštis
CREATE POLICY "Users view own journal entries"
  ON journal_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users insert own journal entries"
  ON journal_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own journal entries"
  ON journal_entries FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users delete own journal entries"
  ON journal_entries FOR DELETE
  USING (auth.uid() = user_id);

-- Prenumeratos: tik skaityti savo (tą patį pakartoja premium_security.sql)
CREATE POLICY "Users view own subscription"
  ON subscriptions FOR SELECT
  USING (auth.uid() = user_id);

REVOKE INSERT, UPDATE, DELETE ON subscriptions FROM anon, authenticated;

-- Klaidų žurnalas ir kontaktų žinutės: įrašyti gali visi, skaityti – tik savininkas.
-- Gyvoje bazėje vietoje ADMIN_EMAIL įrašytas savininko el. paštas; čia jo nėra, nes repozitorija vieša.
CREATE POLICY "Anyone can insert error logs"
  ON error_logs FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can read error logs"
  ON error_logs FOR SELECT
  USING (auth.uid() IN (SELECT id FROM auth.users WHERE email = 'ADMIN_EMAIL'));

CREATE POLICY "Anyone can insert contact messages"
  ON contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admin can read contact messages"
  ON contact_messages FOR SELECT
  USING (auth.uid() IN (SELECT id FROM auth.users WHERE email = 'ADMIN_EMAIL'));

-- ================================
-- PAGALBOS POKALBIO UŽKLAUSŲ RIBA (naudoja Edge funkcija chat-support)
-- Skaitiklis vienai valandai: lankytojui (IP adreso HMAC, ne pats adresas) ir visiems kartu ('global').
-- RLS be taisyklių – lentelę pasiekia tik serveris.
-- ================================
CREATE TABLE chat_rate_limits (
  bucket text NOT NULL,
  window_start timestamptz NOT NULL,
  hits integer NOT NULL DEFAULT 0,
  PRIMARY KEY (bucket, window_start)
);

ALTER TABLE chat_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON chat_rate_limits FROM anon, authenticated;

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

-- ================================
-- ĮKELTI RUNAS
-- ================================
INSERT INTO runes (position, name, symbol, sound, meaning, keywords, interpretation, reversed_interpretation, element, aett) VALUES
(1, 'Fehu', 'ᚠ', 'F', 'Turtas, gyvuliai, mobilusis turtas', 
 ARRAY['Turtas', 'Energija', 'Sėkmė', 'Naujas pradžia'], 
 'Materialinė gerovė, nauji pradžiai, turtingumas. Energijos ir galios simbolis. Laikas investuoti ir augti. Judanti energija ir galimybės.',
 'Finansiniai sunkumai, prarastas turtas, nevykusi investicija. Reikia būti atsargiam su pinigais. Energijos stygius.',
 'Ugnis', 'Freyr'),

(2, 'Uruz', 'ᚢ', 'U', 'Stumbras, laukinė jėga', 
 ARRAY['Jėga', 'Sveikata', 'Drąsa', 'Ištvermė'], 
 'Fizinė jėga, sveikata, naujų galimybių pradžia. Laukinis ir nenuspėjamas energijos šaltinis. Pasitikėk savo vidinėmis galiomis.',
 'Silpnumas, praleistos galimybės, sveikatos problemos. Laikas atsistatyti. Baimė imtis iniciatyvos.',
 'Žemė', 'Freyr'),

(3, 'Thurisaz', 'ᚦ', 'TH', 'Milžinas, Thor, erškėtis', 
 ARRAY['Apsauga', 'Konfliktas', 'Katalizatorius', 'Ribos'], 
 'Gynybinė jėga, apsauga nuo priešų. Transformacija per iššūkius. Galimybė pažvelgti į save per sunkumus. Ribų nustatymas.',
 'Nesaugumas, pažeidžiamumas, vidinis konfliktas. Destruktyvios jėgos. Ribų perkirtimas.',
 'Ugnis', 'Freyr'),

(4, 'Ansuz', 'ᚨ', 'A', 'Dievas (Odin), pranešimas', 
 ARRAY['Išmintis', 'Komunikacija', 'Įkvėpimas', 'Ženklai'], 
 'Dieviškų ženklų gavimas, įkvėpimas, išmintis. Komunikacija su aukštesnėmis jėgomis. Laikas klausytis vidinės išminties ir ženklų.',
 'Nesusikalbėjimas, ignoruojami ženklai, blokuota išmintis. Sunku išreikšti mintis.',
 'Oras', 'Freyr'),

(5, 'Raidho', 'ᚱ', 'R', 'Kelionė, važiavimas, ratas', 
 ARRAY['Kelionė', 'Judėjimas', 'Ritmas', 'Progresija'], 
 'Gyvenimo kelias, fizinės ar dvasinės kelionės. Judėjimas teisinga kryptimi. Ritmas ir tvarka gyvenime. Pažanga link tikslo.',
 'Užstrigimas, kelionės vėlavimas, klaidinga kryptis. Trūksta judėjimo. Netinkamas laikas keliauti.',
 'Oras', 'Freyr'),

(6, 'Kenaz', 'ᚲ', 'K', 'Fakelas, ugnis, šviesa', 
 ARRAY['Ugnis', 'Žinojimas', 'Kūrybiškumas', 'Transformacija'], 
 'Vidinė ugnis, kūrybiškumas, aiškumas. Apšvietimas tamsiose situacijose. Transformacija per vidinę šviesą ir kūrybiškumą.',
 'Tamsumas, kūrybiškumo stygius, išdegimas. Vidinės ugnies praradimas. Neaiškumas.',
 'Ugnis', 'Freyr'),

(7, 'Gebo', 'ᚷ', 'G', 'Dovana', 
 ARRAY['Dovana', 'Partnerystė', 'Mainai', 'Harmonija'], 
 'Dovanos, mainai, partnerystė. Pusiausvyra tarp davimo ir gavimo. Santykiai ir bendradarbiavimas. Harmoningi mainai.',
 NULL,
 'Oras', 'Freyr'),

(8, 'Wunjo', 'ᚹ', 'W', 'Džiaugsmas, malonumas', 
 ARRAY['Džiaugsmas', 'Laimė', 'Harmonija', 'Pasitenkinimas'], 
 'Džiaugsmas, harmonija, sėkmė. Pasitenkinimas gyvenimu. Teigiamas periodas ir emocinė gerovė. Džiaukis dabartimi.',
 'Liūdesys, nepasitenkinimas, harmonijos stygius. Sunkumai rasti džiaugsmą. Atidėta sėkmė.',
 'Žemė', 'Freyr'),

(9, 'Hagalaz', 'ᚺ', 'H', 'Kruša', 
 ARRAY['Pokyčiai', 'Destrukcija', 'Transformacija', 'Katastrofa'], 
 'Gamtos jėgos, netikėti sukrėtimai, destrukcija vedanti į naujus pradžius. Priimk pokyčius kaip augimo galimybę.',
 NULL,
 'Ledas', 'Heimdall'),

(10, 'Nauthiz', 'ᚾ', 'N', 'Būtinybė, poreikis', 
 ARRAY['Poreikis', 'Vargas', 'Ištvermė', 'Atsparumas'], 
 'Iššūkiai, apribojimai, vargas. Augimas per sunkumus. Ištvermė ir atsparumas. Tikrų poreikių suvokimas.',
 'Pernelyg didelis vargas, desperacija, apribojimų vengimas. Neišmoktos pamokos kartojasi.',
 'Ugnis', 'Heimdall'),

(11, 'Isa', 'ᛁ', 'I', 'Ledas', 
 ARRAY['Ledas', 'Sustingimas', 'Laukimas', 'Koncentracija'], 
 'Sustabdymas, laukimas, koncentracija. Laikas ramybei ir apmąstymui. Situacija sustingusi, bet laikina.',
 NULL,
 'Ledas', 'Heimdall'),

(12, 'Jera', 'ᛃ', 'J', 'Metų laikas, derlius', 
 ARRAY['Derlius', 'Ciklai', 'Kantrybė', 'Rezultatai'], 
 'Derlius už įdėtą darbą, natūralūs ciklai, kantrybė. Teigiami rezultatai laiku. Viskas turi savo laiką.',
 NULL,
 'Žemė', 'Heimdall'),

(13, 'Eihwaz', 'ᛇ', 'EI', 'Tisa, medis', 
 ARRAY['Tisa', 'Ištvermė', 'Apsauga', 'Transformacija'], 
 'Ištvermė, apsauga, transformacija. Jungtis tarp pasaulių. Mirtis ir atgimimas. Vidinė jėga.',
 NULL,
 'Viskas', 'Heimdall'),

(14, 'Perthro', 'ᛈ', 'P', 'Kauliukų taurė, paslaptis', 
 ARRAY['Paslaptis', 'Likimas', 'Intuicija', 'Nežinomybė'], 
 'Paslaptys, nežinomybė, likimas. Priimk dalykus, kurių negali kontroliuoti. Pasitikėk intuicija.',
 'Paslėpti motyvai, nesurasta paslaptis, blokuota intuicija. Baimė nežinomybės.',
 'Vanduo', 'Heimdall'),

(15, 'Algiz', 'ᛉ', 'Z', 'Briedis, apsauga', 
 ARRAY['Apsauga', 'Gynimas', 'Dvasinė jungtis', 'Budumas'], 
 'Dvasinė apsauga, jungtis su aukštesnėmis jėgomis. Gynybinė energija. Būk budrus.',
 'Pažeidžiamumas, silpna apsauga, atsijungimas nuo dvasinių jėgų. Aplaidumas.',
 'Oras', 'Heimdall'),

(16, 'Sowilo', 'ᛊ', 'S', 'Saulė', 
 ARRAY['Saulė', 'Pergalė', 'Sėkmė', 'Energija'], 
 'Sėkmė, pergalė, aiškumas. Gyvenimo jėga ir energija. Šviesos ir tiesos simbolis. Spinduliuok.',
 NULL,
 'Ugnis', 'Heimdall'),

(17, 'Tiwaz', 'ᛏ', 'T', 'Tyr (karo dievas)', 
 ARRAY['Pergalė', 'Teisingumas', 'Karžygystė', 'Garbė'], 
 'Teisingumas, pergalė, karžygystė. Pasiaukojimas didesniam tikslui. Savikontrolė ir drąsa.',
 'Neteisingumas, pralaimėjimas, garbės praradimas. Silpna valia. Pralaimėta kova.',
 'Oras', 'Tyr'),

(18, 'Berkano', 'ᛒ', 'B', 'Beržas, motinystė', 
 ARRAY['Augimas', 'Gimimas', 'Motinystė', 'Atsinaujinimas'], 
 'Naujų pradžių, augimo, motiniško rūpesčio simbolis. Atsinaujinimas ir brandimas. Kūryba ir auginimas.',
 'Augimo sunkumai, stagnacija, nesėkmingi pradžiai. Rūpesčio stygius.',
 'Žemė', 'Tyr'),

(19, 'Ehwaz', 'ᛖ', 'E', 'Arklys', 
 ARRAY['Arklys', 'Judėjimas', 'Partnerystė', 'Pasitikėjimas'], 
 'Partnerystė, bendradarbiavimas, judėjimas į priekį. Pasitikėjimas ir lojalumas. Pažanga per komandą.',
 'Nesutarimai, sulėtėjimas, pasitikėjimo stygius. Bloga partnerystė.',
 'Žemė', 'Tyr'),

(20, 'Mannaz', 'ᛗ', 'M', 'Žmogus, žmogiškumas', 
 ARRAY['Žmogus', 'Bendruomenė', 'Savęs pažinimas', 'Intelektas'], 
 'Žmogiškumas, savęs pažinimas, bendruomenė. Vieta visuomenėje. Intelektas ir savianalizė.',
 'Izoliacija, savęs praradimas, atskirtis nuo bendruomenės. Ego problemos.',
 'Oras', 'Tyr'),

(21, 'Laguz', 'ᛚ', 'L', 'Vanduo, ežeras', 
 ARRAY['Vanduo', 'Intuicija', 'Emocijos', 'Tekėjimas'], 
 'Intuicija, emocijos, pasąmonė. Tekėjimas su gyvenimu. Įsiklausyk į jausmus ir sapnus.',
 'Emocinis chaosas, blokuota intuicija, pasipriešinimas tekėjimui. Nuskendimas emocijose.',
 'Vanduo', 'Tyr'),

(22, 'Ingwaz', 'ᛜ', 'NG', 'Ing (dievas), vaisingumas', 
 ARRAY['Vaisingumas', 'Potencialas', 'Užbaigimas', 'Naujas pradžia'], 
 'Vaisingumas, potencialo išskleidimas. Ciklo užbaigimas ir naujo pradžia. Vidinė energija bręstanti.',
 NULL,
 'Žemė', 'Tyr'),

(23, 'Dagaz', 'ᛞ', 'D', 'Diena, aušra', 
 ARRAY['Diena', 'Proveržis', 'Transformacija', 'Aiškumas'], 
 'Proveržis, transformacija, aiškumas. Perėjimas iš tamsos į šviesą. Apšvietimas ir nauja perspektyva.',
 NULL,
 'Šviesa', 'Tyr'),

(24, 'Othala', 'ᛟ', 'O', 'Paveldas, šeimos žemė', 
 ARRAY['Paveldas', 'Šeima', 'Tradicijos', 'Šaknys'], 
 'Paveldėtas turtas, šeimos vertybės, tradicijos. Šaknys ir priklausymas. Materialinis ir dvasinis paveldas.',
 'Paveld praradimas, šeimos konfliktai, tradicijų atmetimas. Šaknų neigimas.',
 'Žemė', 'Tyr');
