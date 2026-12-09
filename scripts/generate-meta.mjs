/**
 * Post-build script: generates per-route HTML files with correct meta tags.
 * This ensures Google and social media crawlers see correct title/description/OG
 * without needing SSR or a headless browser.
 *
 * It also decides which URLs exist: vercel.json has no catch-all rewrite, so a URL without
 * a generated file gets dist/404.html with a real 404 status (no "soft 404" in Search Console).
 * EVERY route in src/App.tsx must therefore be listed here.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join, dirname } from 'path'

const DIST = join(import.meta.dirname, '..', 'dist')
const BASE_URL = 'https://www.runes.lt'
const SITE_NAME = 'Runų Būrimas'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`

// Year the "12 runes for the year" page is about: from November on it is next year
// (same rule as readingYear() in src/config/seasonal.ts).
const today = new Date()
const READING_YEAR = today.getMonth() >= 10 ? today.getFullYear() + 1 : today.getFullYear()

// All app routes with SEO meta data (must match useSEO() calls in each page).
// `noindex: true` marks account pages that must stay out of search results.
const routes = [
  {
    path: '/dienos-runa',
    title: 'Kasdienė Runa',
    description: 'Traukite savo kasdienę Elder Futhark runą ir gaukite asmeninę interpretaciją. Pradėkite dieną su senovės runų išmintimi.',
  },
  {
    path: '/trys-runos',
    title: 'Trijų Runų Būrimas',
    description: 'Trijų runų būrimas — praeitis, dabartis ir ateitis. Gaukite gilesnį supratimą apie savo gyvenimo kelią per Elder Futhark runas.',
    image: `${BASE_URL}/og-trys-runos.jpg`,
    imageAlt: 'Trijų runų būrimas – trys runų akmenys eilėje žvakės šviesoje',
  },
  {
    path: '/penkiu-runu-kryzius',
    title: 'Penkių Runų Kryžius',
    description: 'Penkių runų kryžiaus būrimas — išsami situacijos analizė per Elder Futhark runas. Dabartis, praeitis, ateitis, patarimas ir rezultatas.',
  },
  {
    path: '/septiniu-runu-zemelapis',
    title: 'Septynių Runų Žemėlapis',
    description: 'Septynių runų žemėlapio būrimas — giliausia Elder Futhark runų analizė. Praeitis, dabartis, ateitis, paslėptos įtakos ir galutinis rezultatas.',
  },
  {
    path: '/celtic-kryzius',
    title: 'Keltų Kryžius',
    description: 'Keltų kryžiaus runų būrimas — 10 runų išdėstymas detaliam gyvenimo situacijos tyrimui. Seniausias ir išsamiausias būrimo metodas.',
    image: `${BASE_URL}/og-keltu-kryzius.jpg`,
    imageAlt: 'Keltų kryžius – dešimt runų akmenų, išdėliotų kryžiumi ir stulpeliu',
  },
  {
    path: '/meiles-skaitymas',
    title: 'Meilės Būrimas',
    description: 'Meilės runų būrimas — sužinokite apie savo santykius per Elder Futhark runas. Jūsų jausmai, partnerio jausmai ir santykių ateitis.',
    image: `${BASE_URL}/og-meiles-burimas.jpg`,
    imageAlt: 'Meilės būrimas – du runų akmenys, apjuosti raudonu siūlu, ir rožių žiedlapiai',
  },
  {
    path: '/taip-ne',
    title: 'Taip arba Ne Būrimas',
    description: 'Užduokite klausimą ir gaukite atsakymą per Elder Futhark runas. Paprastas ir greitas būrimo metodas.',
    image: `${BASE_URL}/og-taip-ne.jpg`,
    imageAlt: 'Taip arba Ne būrimas – vienas runų akmuo su švytinčia runa',
  },
  {
    path: '/biblioteka',
    title: 'Runų Biblioteka',
    description: 'Pilna Elder Futhark runų biblioteka su reikšmėmis, simboliais ir interpretacijomis. 24 senovės runos su detaliais aprašymais.',
  },
  {
    path: '/konverteris',
    title: 'Runų Konverteris',
    description: 'Konvertuokite tekstą į Elder Futhark runas. Rašykite savo vardą ar žinutę runomis.',
  },
  {
    path: '/horoskopas',
    title: 'Runų Horoskopas',
    description: 'Sužinokite savo gimimo runą pagal gimimo datą. Atraskite ką Elder Futhark runos atskleidžia apie jūsų asmenybę.',
  },
  {
    path: '/premium',
    title: 'Premium Narystė',
    description: 'Atrakinkite visas Runų Būrimo funkcijas — neriboti būrimai, AI interpretacijos, runų dienoraštis ir daugiau.',
  },
  {
    path: '/privatumo-politika',
    title: 'Privatumo Politika',
    description: 'Runų Būrimo privatumo politika — kaip renkame, saugome ir naudojame jūsų duomenis.',
  },
  {
    path: '/naudojimosi-salygos',
    title: 'Naudojimo Sąlygos',
    description: 'Runų Būrimo naudojimo sąlygos ir taisyklės.',
  },
  {
    path: '/dienorastis',
    title: 'Runų Dienoraštis',
    description: 'Asmeninis mistinis dienoraštis — užrašykite mintis, priskirkite dienos runą ir stebėkite savo dvasinę kelionę.',
  },
  {
    path: '/metu-runos',
    title: `12 Runų ${READING_YEAR} Metams`,
    description: `12 runų metams — po vieną Elder Futhark runą kiekvienam ${READING_YEAR} metų mėnesiui. Sausio runa nemokamai, visų metų prognozė ir metų lapas su Premium.`,
    image: `${BASE_URL}/og-metu-runos.jpg`,
    imageAlt: '12 runų metams – dvylika runų akmenų ratu aplink žvakę',
  },
  {
    path: '/kuciu-burimas',
    title: 'Kūčių Būrimas Runomis',
    description: 'Kūčių būrimas runomis — trys Elder Futhark runos atskleis, ką palikti senuosiuose metuose, ką pasiimti ir ko laukti naujaisiais. Atviras tik gruodžio 24–26 d.',
    image: `${BASE_URL}/og-kuciu-burimas.jpg`,
    imageAlt: 'Kūčių būrimas runomis – trys švytinčios runos ant šventinio stalo',
  },
  {
    path: '/prisijungti',
    title: 'Prisijungimas',
    description: 'Prisijunkite prie Runų Būrimo — išsaugokite savo būrimus, kasdienę runą ir mėgstamas runas.',
    noindex: true,
  },
  {
    path: '/profilis',
    title: 'Profilis',
    description: 'Jūsų Runų Būrimo profilis — statistika, pasiekimai, būrimų istorija ir mėgstamos runos.',
    noindex: true,
  },
  {
    path: '/istorija',
    title: 'Būrimų Istorija',
    description: 'Jūsų visų atliktų Elder Futhark runų būrimų ir kasdienių runų istorija.',
    noindex: true,
  },
]

// Served by Vercel with a 404 status for every URL that has no file. It is the same app shell,
// so the React "page not found" screen still renders.
const notFound = {
  path: '/404',
  title: 'Puslapis Nerastas',
  description: 'Puslapis nerastas. Grįžkite į Runų Būrimo pradžią.',
  noindex: true,
}

const template = readFileSync(join(DIST, 'index.html'), 'utf-8')

function render(route) {
  const fullTitle = `${route.title} | ${SITE_NAME}`
  const canonicalUrl = `${BASE_URL}${route.path}`

  let html = template
    // Title
    .replace(
      /<title>[^<]*<\/title>/,
      `<title>${fullTitle}</title>`
    )
    // meta name="title"
    .replace(
      /<meta name="title" content="[^"]*"/,
      `<meta name="title" content="${fullTitle}"`
    )
    // meta name="description"
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${route.description}"`
    )
    // canonical
    .replace(
      /<link rel="canonical" href="[^"]*"/,
      `<link rel="canonical" href="${canonicalUrl}"`
    )
    // og:title
    .replace(
      /<meta property="og:title" content="[^"]*"/,
      `<meta property="og:title" content="${fullTitle}"`
    )
    // og:description
    .replace(
      /<meta property="og:description" content="[^"]*"/,
      `<meta property="og:description" content="${route.description}"`
    )
    // og:url
    .replace(
      /<meta property="og:url" content="[^"]*"/,
      `<meta property="og:url" content="${canonicalUrl}"`
    )
    // twitter:title
    .replace(
      /<meta name="twitter:title" content="[^"]*"/,
      `<meta name="twitter:title" content="${fullTitle}"`
    )
    // twitter:description
    .replace(
      /<meta name="twitter:description" content="[^"]*"/,
      `<meta name="twitter:description" content="${route.description}"`
    )
    // twitter:url
    .replace(
      /<meta name="twitter:url" content="[^"]*"/,
      `<meta name="twitter:url" content="${canonicalUrl}"`
    )

  // Route's own share picture (must be 1200x630 like the default one – the size tags stay as they are)
  if (route.image) {
    html = html
      .replace(/<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${route.image}"`)
      .replace(/<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${route.image}"`)
    if (route.imageAlt) {
      html = html.replace(/<meta name="twitter:image:alt" content="[^"]*"/, `<meta name="twitter:image:alt" content="${route.imageAlt}"`)
    }
  }

  if (route.noindex) {
    html = html.replace(
      /<meta name="robots" content="[^"]*"/,
      '<meta name="robots" content="noindex, nofollow"'
    )
  }

  return html
}

let count = 0

for (const route of routes) {
  const html = render(route)

  // Write to dist/path/index.html (e.g. dist/dienos-runa/index.html)
  const dir = join(DIST, route.path)
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true })
  }
  writeFileSync(join(dir, 'index.html'), html, 'utf-8')
  count++
}

// The 404 page must not claim to be a real page: no canonical / og:url pointing anywhere
const notFoundHtml = render(notFound)
  .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '')
  .replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/, '')
  .replace(/\s*<meta name="twitter:url" content="[^"]*"\s*\/?>/, '')
writeFileSync(join(DIST, '404.html'), notFoundHtml, 'utf-8')

console.log(`✓ Generated ${count} prerendered HTML files with per-route meta tags + 404.html`)
