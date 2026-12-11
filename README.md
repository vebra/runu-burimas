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
│   ├── consent.ts     # Slapukų sutikimas ir Google Analytics įkėlimas
│   └── analytics.ts   # Analitikos įvykiai
├── pages/             # Visi puslapiai
├── entry-server.tsx   # Statinio HTML generatoriaus įėjimo taškas ir maršrutų sąrašas
├── types/             # TypeScript tipai
└── utils/             # Pagalbinės funkcijos
```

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
