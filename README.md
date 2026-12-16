# 🔮 Runų Būrimas - Elder Futhark Runų Aplikacija

Lietuviška runų būrimo aplikacija su kasdienėmis runomis, trijų runų išdėstymu, runų biblioteka ir teksto konverteriu.

## ✨ Funkcijos

- **Kasdienė Runa** - Traukite vieną runą per dieną ir užrašykite savo refleksiją
- **Trijų Runų Būrimas** - Praeitis, Dabartis, Ateitis išdėstymas
- **Runų Biblioteka** - Visos 24 Elder Futhark runos su interpretacijomis
- **Runų Konverteris** - Paverskite tekstą runomis (palaiko lietuviškas raides)
- **Vartotojo Profilis** - Statistika ir būrimų istorija

## 🛠️ Tech Stack

- **Frontend:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 4
- **Animacijos:** Framer Motion
- **Backend:** Supabase (PostgreSQL + Auth)
- **Icons:** Lucide React

## 🚀 Pradžia

### 1. Klonuokite projektą

```bash
git clone <repository-url>
cd rune-app
npm install
```

### 2. Sukurkite Supabase projektą

1. Eikite į [supabase.com](https://supabase.com) ir sukurkite naują projektą
2. Nukopijuokite `Project URL` ir `anon public` raktą

### 3. Sukonfigūruokite aplinkos kintamuosius

Redaguokite `.env.local` failą:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Įkelkite duomenų bazės schemą

Supabase Dashboard → SQL Editor → New Query → Įklijuokite `supabase/schema.sql` turinį ir paleiskite.

Tada tokiu pat būdu paleiskite `supabase/premium_security.sql` – jis užrakina prenumeratų lentelę
(vartotojas gali tik skaityti savo prenumeratą) ir sukuria saugų aktyvavimo kodų mechanizmą.
Prieš tai perskaitykite pastabą failo viršuje apie Edge funkcijas.

`supabase/schema.sql` aprašo visą bazę taip, kaip ji veikia gyvai. Failai su data pavadinime
(pvz. `supabase/2026-12-13_notes_and_history.sql`) – vienkartiniai pataisymai jau veikiančiai bazei;
naujai aplinkai jų nereikia, nes `schema.sql` juos apima. Keisdami bazę Supabase skydelyje, tą patį
pakeitimą įrašykite ir į `schema.sql`.

Administratoriaus taisyklėse `schema.sql` faile vietoj el. pašto įrašyta `ADMIN_EMAIL` – prieš paleisdami
pakeiskite ją savo adresu.

### 5. Paleiskite aplikaciją

```bash
npm run dev
```

Aplikacija bus pasiekiama: http://localhost:5173

## 📁 Projekto Struktūra

```
src/
├── components/
│   ├── auth/          # Prisijungimo/registracijos formos
│   ├── common/        # Bendri komponentai (Button, Modal, RuneCard, ChatWidget...)
│   ├── home/          # Pradžios puslapio sekcijos (hero, funkcijos, Premium pasiūlymas, CTA)
│   ├── layout/        # Header, Footer
│   ├── premium/       # Kainų kortelės, palyginimo lentelė, paywall, kodo aktyvavimas
│   ├── reading/       # Kasdienės runos, Taip/Ne ir Trijų runų rezultatų blokai
│   └── spread/        # Būrimų išdėstymų komponentai
├── content/           # Puslapių aprašymai ir DUK (rodomi puslapyje, statiniame HTML ir llms.txt)
├── config/
│   └── access.ts      # Nemokamo plano ribos, kainos ir Premium privalumų sąrašas
├── hooks/             # useAuth, useRunes, usePremium, useSEO, useIsMobile, useToast...
├── lib/
│   ├── supabase.ts    # Supabase klientas
│   ├── consent.ts     # Slapukų sutikimas, Google Analytics ir Meta pikselio įkėlimas
│   ├── metaPixel.ts   # Meta (Facebook) pikselis – ID ir įvykių siuntimas
│   └── analytics.ts   # Lankytojo eigos įvykiai (į Google Analytics ir Meta)
├── pages/             # Visi puslapiai
├── entry-server.tsx   # Statinio HTML generatoriaus įėjimo taškas ir maršrutų sąrašas
├── types/             # TypeScript tipai
└── utils/             # Pagalbinės funkcijos (šalia – jų testai, *.test.ts)

supabase/
├── schema.sql             # Visa duomenų bazė: lentelės, RLS taisyklės, runų sąrašas
├── premium_security.sql   # Prenumeratų užrakinimas, aktyvavimo kodai, paskyros trynimas
├── config.toml            # Edge funkcijų nustatymai (JWT tikrinimas)
└── functions/             # Edge funkcijos: Stripe, AI interpretacijos, pagalbos pokalbis
```

### 🧪 Testai

```bash
npm test            # paleidžia visus testus vieną kartą
npm run test:watch  # paleidžia iš naujo po kiekvieno pakeitimo
```

Testuojama gryna logika: runų traukimas (`drawRunes`), nemokamo plano skaitikliai (`freeQuota`),
ribos ir kainos (`access`), savaitės horoskopas, Kūčių bei metų runų datos, dienoraščio mėnesio ribos.
Testai paleidžiami ir `npm run build` metu – nepraėjus bent vienam, svetainė nepaskelbiama.

`src/config/access.test.ts` saugo `FREE_LIMITS` reikšmes: sąmoningai keičiant ribą, reikia pataisyti ir testą.

### ⚡ Serverio funkcijos (Supabase Edge Functions)

| Funkcija | Paskirtis |
|---|---|
| `create-checkout` | Sukuria Stripe apmokėjimo sesiją pasirinktam planui; priima tik `PLANS` sąrašo kainas |
| `stripe-webhook` | Gauna Stripe pranešimus ir atnaujina `subscriptions` lentelę – pagrindinis Premium šaltinis |
| `verify-session` | Grįžus iš Stripe patikrina sesiją ir aktyvuoja Premium (atsarginis kelias, jei pranešimas vėluoja) |
| `create-portal` | Atidaro Stripe prenumeratos valdymo puslapį |
| `interpret-runes` | AI būrimo interpretacija; serveryje tikrina prisijungimą ir Premium |
| `chat-support` | Pagalbos pokalbis svetainės kampe; riboja žinutės ilgį ir žinučių skaičių per valandą |

Kodas yra `supabase/functions/<funkcija>/index.ts`. **Funkcijos diegiamos atskirai nuo svetainės** –
`git push` jų neatnaujina. Pakeitus failą, tą patį kodą reikia įdiegti Supabase: skydelyje
(Edge Functions → funkcija → Code → Deploy updates) arba su Supabase CLI (`supabase functions deploy <funkcija>`).
Pakeitus kodą skydelyje, nukopijuokite jį ir į repozitoriją.

Funkcijoms reikalingi slapti raktai nustatomi Supabase (Edge Functions → Secrets), repozitorijoje jų nėra:
`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `OPENAI_API_KEY`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`.

Visoms funkcijoms Supabase JWT tikrinimas išjungtas (`supabase/config.toml`): prisijungimą jos tikrina pačios,
o `stripe-webhook` – Stripe parašą.

`chat-support` veikia ir neprisijungusiems lankytojams, todėl ribos surašytos funkcijos viršuje: žinutė iki
1000 ženklų, 20 žinučių per valandą vienam lankytojui ir 200 visiems kartu. Skaitikliai laikomi lentelėje
`chat_rate_limits` (lankytojo IP adresas nesaugomas – tik jo neatkuriamas kodas, eilutės ištrinamos po paros).
Funkcijos instrukcijose nemokamo plano ribos ir kainos surašytos tekstu – keičiant `src/config/access.ts`,
jas reikia pataisyti ir ten.

### 🤖 Statinis HTML paieškai ir AI agentams

Svetainė yra React programa, tačiau `npm run build` kiekvienam puslapiui sugeneruoja ir pilną statinį HTML –
kad paieškos bei AI robotai (GPTBot, ClaudeBot, PerplexityBot ir kt.), kurie nevykdo JavaScript, matytų visą tekstą.

Build'as vyksta trimis žingsniais:

1. `vite build` – įprasta naršyklės versija (`dist/`).
2. `vite build --ssr src/entry-server.tsx` – ta pati programa serveriniam atvaizdavimui (`dist-ssr/`, laikinas).
3. `node scripts/prerender.mjs` – kiekvieną maršrutą atvaizduoja į `dist/<kelias>/index.html` su jo `<title>`,
   meta žymomis ir JSON-LD, sukuria `404.html`, `sitemap.xml`, `llms.txt` ir `llms-full.txt`.

Ką svarbu žinoti:

- **Naujas maršrutas** įrašomas dviejose vietose: `src/App.tsx` ir `PRERENDER_ROUTES` (`src/entry-server.tsx`).
  Adresas be sugeneruoto failo serveryje grąžina 404.
- **Puslapių aprašymai ir DUK** rašomi `src/content/` (`pageGuides.ts`, `guides/`, `homeFaq.ts`). Iš ten jie patenka
  į puslapį, statinį HTML, FAQPage JSON-LD ir `llms-full.txt`. Ribos ir pozicijų pavadinimai imami iš tų pačių
  konfigūracijos failų kaip ir programoje, todėl tekstas nepasensta pakeitus `FREE_LIMITS`.
- **Statinis HTML rodomas neprisijungusio lankytojo akimis.** Kas priklauso nuo dienos (datos, atgalinis skaičiavimas),
  jame praleidžiama – žr. `IS_PRERENDER` (`src/lib/prerender.ts`).
- Naršyklėje statinis HTML paslėptas (`.prerendered`, `src/index.css`) ir pakeičiamas programa, kai tik ji užsikrauna.
  Išjungus JavaScript jis rodomas kaip paprastas puslapis.
- Runų reikšmės build'o metu paimamos iš Supabase `runes` lentelės, todėl build'ui reikalingi
  `VITE_SUPABASE_URL` ir `VITE_SUPABASE_ANON_KEY`. Jei Supabase nepasiekiamas, build'as nesustoja – tik išveda įspėjimą.
- **Content-Security-Policy** nustatyta `vercel.json`. Pridedant naują išorinį šaltinį (skriptą, šriftą, API),
  jo adresą reikia įrašyti ir ten – kitaip naršyklė jį užblokuos.

### 💰 Nemokamas planas ir Premium

Visos nemokamo plano ribos ir rodomos kainos yra viename faile – `src/config/access.ts`:

| Funkcija | Nemokamai | Premium |
|---|---|---|
| Kasdienė runa, biblioteka, konverteris, gimimo runa | ✔ | ✔ |
| Taip/Ne būrimas | 1 per savaitę | neribotai |
| Trijų runų būrimas | 1 kartą iš viso (tik registruotiems) | neribotai |
| Būrimų istorija | 1 naujausias įrašas | visa |
| 12 runų metams (`/metu-runos`) | tik sausio runa | visi 12 mėn., AI prognozė, metų lapas |
| Kūčių būrimas (`/kuciu-burimas`, tik gruodžio 24–26 d.) | 1 per metus (`KUCIOS_ACCESS`) | 1 per metus + AI |
| Dienoraštis (nauji įrašai), 5 / 7 runų, Meilės būrimas, Keltų Kryžius, horoskopo prognozės, AI | ✖ | ✔ |

Pakeitus skaičius `FREE_LIMITS` objekte, automatiškai atsinaujina puslapiai, „paywall" tekstai,
Premium palyginimo lentelė ir naudojimo sąlygos.

Prenumeratos planai aprašyti tame pačiame faile, `PLANS` sąraše. Kiekvieno plano kaina turi sutapti
su Stripe kaina, kurios ID įrašytas šalia. Keičiant kainą, Stripe paskyroje sukuriama nauja kaina ir
`PLANS` sąraše kartu pakeičiama suma bei ID. Planas be Stripe kainos ID svetainėje nerodomas.

**Naują kainos ID reikia įrašyti dviejose vietose:** `PLANS` sąraše ir Edge funkcijos `create-checkout`
sąraše `ALLOWED_PRICE_IDS`, o funkciją iš naujo įdiegti Supabase. Funkcija atmeta kainas, kurių jos sąraše nėra,
tad pamiršus antrą vietą planas nebus parduodamas. Kad sąrašai sutampa, tikrina testas – nesutapus `build` sustoja.

Ribos tikrinamos naršyklėje – jos skirtos nukreipti lankytoją į Premium, o ne apsaugoti duomenis.
Tai, kas kainuoja pinigus (AI interpretacijos), turi tikrinti Premium būseną serveryje, Edge funkcijoje.

### ⚠️ Stiliai (Tailwind CSS 4)

`src/index.css` faile **nerašykite globalių taisyklių už `@layer` ribų** (pvz. `* { margin: 0; padding: 0 }`).
Tokios taisyklės perrašo visas Tailwind klases (`p-*`, `m-*`, `mx-auto`, `space-y-*`) ir jos nustoja veikti.
Elementų stilius rašykite į `@layer base`, savo klases – į `@layer components`.

## 🎨 Dizaino Sistema

- **Primary:** `#8B5CF6` (Purple)
- **Secondary:** `#EC4899` (Pink)  
- **Accent:** `#F59E0B` (Amber)
- **Šriftai:** Cinzel (antraštės), Inter (tekstas)

## 🚀 Deployment

```bash
npm run build
vercel deploy
```

## 📄 Licencija

MIT
