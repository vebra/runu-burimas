/**
 * Post-build: iš kiekvieno maršruto sugeneruoja statinį HTML failą su visu puslapio turiniu.
 *
 * Kodėl: svetainė yra React programa, todėl be šio žingsnio serveris grąžintų tuščią <div id="root">,
 * o paieškos ir AI robotai (GPTBot, ClaudeBot, PerplexityBot ir kt.), kurie nevykdo JavaScript, nematytų
 * nei teksto, nei antraščių, nei DUK. Čia kiekvienas puslapis atvaizduojamas serveriniu React
 * (dist-ssr/entry-server.js) ir įrašomas į dist/<kelias>/index.html kartu su savo meta žymomis ir JSON-LD.
 *
 * Naršyklėje šis HTML paslėptas (žr. `.prerendered` src/index.css) ir pakeičiamas tikra programa, kai tik
 * ji užsikrauna – lankytojui niekas nepasikeičia. Išjungus JavaScript jis rodomas kaip paprastas puslapis.
 *
 * Papildomai sugeneruojami sitemap.xml, llms.txt ir llms-full.txt.
 *
 * Šis žingsnis nusprendžia ir tai, kurie adresai egzistuoja: vercel.json neturi bendros peradresavimo
 * taisyklės, todėl adresas be failo gauna dist/404.html su tikra 404 būsena.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const ROOT = join(import.meta.dirname, '..')
const DIST = join(ROOT, 'dist')
const SSR_DIST = join(ROOT, 'dist-ssr')
const BASE_URL = 'https://www.runes.lt'
const CONTACT_EMAIL = 'info@runes.lt'

const { render, PRERENDER_ROUTES, NOT_FOUND_PATH, CONTENT } = await import(
  pathToFileURL(join(SSR_DIST, 'entry-server.js')).href
)

/** Viešos runų lentelės turinys – iš jo sudaroma biblioteka ir llms-full.txt */
async function fetchRunes() {
  const env = { ...loadEnv('production', ROOT, 'VITE_'), ...process.env }
  const url = env.VITE_SUPABASE_URL
  const key = env.VITE_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Trūksta VITE_SUPABASE_URL arba VITE_SUPABASE_ANON_KEY')

  const res = await fetch(`${url}/rest/v1/runes?select=*&order=position.asc`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(15_000),
  })
  if (!res.ok) throw new Error(`Supabase atsakė ${res.status}`)
  const runes = await res.json()
  if (!Array.isArray(runes) || runes.length === 0) throw new Error('Runų lentelė tuščia')
  return runes
}

let runes = null
try {
  runes = await fetchRunes()
} catch (error) {
  // Diegimo dėl to nestabdome: puslapiai sugeneruojami be runų sąrašo, o naršyklėje jis užsikrauna kaip įprasta
  console.warn(`⚠ Nepavyko gauti runų (${error.message}) – statiniame HTML runų reikšmių nebus`)
}

const escapeAttr = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const escapeXml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Sutvarko serverinio React HTML taip, kad jis tiktų skaityti be JavaScript:
 * – pašalina SVG ikonas ir išteklių užuominas (robotams nereikalingos, tik didina failą);
 * – nuima animacijų pradines būsenas (opacity: 0, nulinis aukštis), kurias naršyklėje panaikintų Framer Motion;
 * – visus paveikslėlius padaro „lazy", kad paslėptas HTML nesiųstų nuotraukų, kurių lankytojas nemato.
 */
function cleanSnapshot(html) {
  return html
    .replace(/<link\b[^>]*\brel="(?:preload|modulepreload|stylesheet)"[^>]*>/g, '')
    .replace(/<svg\b[\s\S]*?<\/svg>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/ style="([^"]*)"/g, (match, style) => {
      const declarations = style.split(';').map((d) => d.trim()).filter(Boolean)
      const hidden = declarations.some((d) => /^opacity:\s*0$/.test(d))
      if (!hidden) return match
      const kept = declarations.filter((d) => !/^(opacity|transform|will-change|height):/.test(d))
      return kept.length > 0 ? ` style="${kept.join(';')}"` : ''
    })
    .replace(/<img\b[^>]*>/g, (img) => {
      const tag = img.replace(/ (?:loading|fetchPriority|fetchpriority)="[^"]*"/g, '')
      return tag.replace(/^<img/, '<img loading="lazy"')
    })
}

const jsonLdScript = (id, data) =>
  `<script type="application/ld+json" id="${id}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const template = readFileSync(join(DIST, 'index.html'), 'utf-8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html neturi tuščio <div id="root"></div> – šablonas pasikeitė')
}

function setMeta(html, pattern, tag) {
  if (!pattern.test(html)) throw new Error(`Šablone nerasta žyma: ${pattern}`)
  return html.replace(pattern, tag)
}

function buildPage(page, { isNotFound = false } = {}) {
  const { head, jsonLd } = page
  if (!head) throw new Error('Puslapis nekviečia useSEO() – nėra pavadinimo ir aprašymo')

  const title = escapeAttr(head.title)
  const description = escapeAttr(head.description)
  const url = escapeAttr(head.canonicalUrl)

  let html = template
  html = setMeta(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`)
  html = setMeta(html, /<meta name="title" content="[^"]*"/, `<meta name="title" content="${title}"`)
  html = setMeta(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`)
  html = setMeta(html, /<meta name="keywords" content="[^"]*"/, `<meta name="keywords" content="${escapeAttr(head.keywords ?? '')}"`)
  html = setMeta(html, /<meta name="robots" content="[^"]*"/, `<meta name="robots" content="${head.robots}"`)
  html = setMeta(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`)
  html = setMeta(html, /<meta property="og:type" content="[^"]*"/, `<meta property="og:type" content="${escapeAttr(head.type)}"`)
  html = setMeta(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`)
  html = setMeta(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${description}"`)
  html = setMeta(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`)
  html = setMeta(html, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${escapeAttr(head.image)}"`)
  html = setMeta(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`)
  html = setMeta(html, /<meta name="twitter:description" content="[^"]*"/, `<meta name="twitter:description" content="${description}"`)
  html = setMeta(html, /<meta name="twitter:url" content="[^"]*"/, `<meta name="twitter:url" content="${url}"`)
  html = setMeta(html, /<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${escapeAttr(head.image)}"`)
  if (head.imageAlt) {
    html = setMeta(html, /<meta name="twitter:image:alt" content="[^"]*"/, `<meta name="twitter:image:alt" content="${escapeAttr(head.imageAlt)}"`)
  }
  html = html.replace(/<link rel="alternate" hreflang="(lt|x-default)" href="[^"]*"/g, `<link rel="alternate" hreflang="$1" href="${url}"`)

  // 404 puslapis neturi apsimesti tikru puslapiu: jokio canonical / og:url / hreflang
  if (isNotFound) {
    html = html
      .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '')
      .replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?>/, '')
      .replace(/\s*<meta name="twitter:url" content="[^"]*"\s*\/?>/, '')
      .replace(/\s*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/?>/g, '')
  }

  // Puslapio JSON-LD su tais pačiais id, kuriuos naršyklėje naudoja useSEO – kad blokai nesidubliuotų
  const scripts = Object.entries(jsonLd).map(([id, data]) => `    ${jsonLdScript(id, data)}`).join('\n')
  if (scripts) html = html.replace('</head>', `${scripts}\n  </head>`)

  return html.replace('<div id="root"></div>', `<div id="root"><div class="prerendered">${cleanSnapshot(page.html)}</div></div>`)
}

function write(relativePath, content) {
  const file = join(DIST, relativePath)
  mkdirSync(join(file, '..'), { recursive: true })
  writeFileSync(file, content, 'utf-8')
}

/** Matomo teksto žodžių skaičius – kad būtų matyti, jei kuris puslapis liko tuščias */
function countWords(html) {
  const text = html.replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length
}

const pages = []
for (const route of PRERENDER_ROUTES) {
  const page = await render(route.path, runes)
  const html = buildPage(page)
  write(route.path === '/' ? 'index.html' : join(route.path, 'index.html'), html)
  pages.push({ route, head: page.head, words: countWords(html), h2: (html.match(/<h2\b/g) ?? []).length })
}

write('404.html', buildPage(await render(NOT_FOUND_PATH, runes), { isNotFound: true }))

// Vite suspaudė dar tuščią index.html – tos kopijos nebeatitinka naujo failo
for (const stale of ['index.html.br', 'index.html.gz']) rmSync(join(DIST, stale), { force: true })

// ---------------------------------------------------------------------------------------------
// sitemap.xml
// ---------------------------------------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10)
const listed = pages.filter(({ route, head }) => route.listed && head.robots.startsWith('index'))

write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed
  .map(
    ({ route }) => `  <url>
    <loc>${BASE_URL}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`
)

// ---------------------------------------------------------------------------------------------
// llms.txt – trumpas svetainės žemėlapis AI agentams (https://llmstxt.org), llms-full.txt – visas turinys
// ---------------------------------------------------------------------------------------------
const SUMMARY =
  'Runų Būrimas (runes.lt) – lietuviška Elder Futhark runų būrimo svetainė: kasdienė runa, Taip/Ne ir trijų runų būrimai, ' +
  'išplėstiniai išdėstymai (5 runų kryžius, 7 runų žemėlapis, meilės būrimas, Keltų kryžius), 12 runų metams, ' +
  'runų horoskopas pagal gimimo datą, visų 24 runų reikšmių biblioteka ir teksto užrašymas runomis.'

const FACTS = [
  'Kalba: lietuvių. Svetainė skirta Lietuvos lankytojams, veikia naršyklėje (diegti nereikia).',
  'Nemokamai: kasdienė runa, runų biblioteka, runų konverteris ir gimimo runa. Taip/Ne ir trijų runų būrimus nemokamai galima išbandyti ribotai.',
  'Premium narystė (mokama prenumerata per Stripe) atrakina neribotus būrimus, išplėstinius išdėstymus, AI interpretacijas, horoskopo prognozes ir dienoraštį. Kainos – puslapyje /premium.',
  'Runų būrimas čia pateikiamas kaip apmąstymų ir savęs pažinimo praktika, o ne kaip tikslus ateities spėjimas ar profesionali konsultacija.',
  `Kontaktai: ${CONTACT_EMAIL}, Instagram ${CONTENT.INSTAGRAM_URL.split('?')[0]}, Facebook ${CONTENT.FACEBOOK_URL}.`,
]

const groupNames = ['Būrimai', 'Žinios ir įrankiai', 'Apie svetainę']

const llmsIndex = [
  '# Runų Būrimas',
  '',
  `> ${SUMMARY}`,
  '',
  ...FACTS.map((fact) => `- ${fact}`),
  '',
  ...groupNames.flatMap((group) => {
    const items = listed.filter(({ route }) => route.group === group)
    if (items.length === 0) return []
    return [`## ${group}`, '', ...items.map(({ route, head }) => `- [${route.label}](${BASE_URL}${route.path}): ${head.description}`), '']
  }),
  '## Papildomai',
  '',
  `- [Visas svetainės turinys vienu failu](${BASE_URL}/llms-full.txt): visų 24 runų reikšmės, būrimų aprašymai ir dažni klausimai`,
  `- [Svetainės žemėlapis](${BASE_URL}/sitemap.xml)`,
  '',
].join('\n')

write('llms.txt', llmsIndex)

function guideMarkdown(guide) {
  const lines = []
  for (const section of guide.sections) {
    lines.push(`### ${section.heading}`, '')
    for (const paragraph of section.paragraphs ?? []) lines.push(paragraph, '')
    if (section.items) {
      section.items.forEach((item, index) => {
        const term = item.to ? `[${item.term}](${BASE_URL}${item.to})` : item.term
        lines.push(`${section.ordered ? `${index + 1}.` : '-'} **${term}** – ${item.text}`)
      })
      lines.push('')
    }
    for (const paragraph of section.closing ?? []) lines.push(paragraph, '')
  }
  if (guide.faq.length > 0) {
    lines.push('### Dažni klausimai', '')
    for (const item of guide.faq) lines.push(`**${item.question}**`, '', item.answer, '')
  }
  return lines
}

const llmsFull = [
  '# Runų Būrimas – visas turinys',
  '',
  `> ${SUMMARY}`,
  '',
  ...FACTS.map((fact) => `- ${fact}`),
  '',
  '## Dažni klausimai apie runas ir svetainę',
  '',
  ...CONTENT.HOME_FAQ.flatMap((item) => [`**${item.question}**`, '', item.answer, '']),
  ...listed.flatMap(({ route, head }) => {
    const guide = CONTENT.PAGE_GUIDES[route.path]
    if (!guide) return []
    return [`## ${route.label}`, '', `Adresas: ${BASE_URL}${route.path}`, '', head.description, '', ...guideMarkdown(guide)]
  }),
  ...(runes
    ? [
        '## Elder Futhark runų reikšmės',
        '',
        `Šaltinis: ${BASE_URL}/biblioteka`,
        '',
        ...runes.flatMap((rune) => [
          `### ${rune.symbol} ${rune.name} (${rune.position}-oji runa)`,
          '',
          `- Reikšmė: ${rune.meaning}`,
          `- Garsas: ${rune.sound}`,
          ...(rune.aett ? [`- Aettas (runų šeima): ${rune.aett}`] : []),
          ...(rune.element ? [`- Elementas: ${rune.element}`] : []),
          `- Raktiniai žodžiai: ${rune.keywords.join(', ')}`,
          `- Tiesi padėtis: ${rune.interpretation}`,
          rune.reversed_interpretation
            ? `- Apversta padėtis: ${rune.reversed_interpretation}`
            : '- Apversta padėtis: ši runa simetriška – apverstos reikšmės neturi.',
          '',
        ]),
      ]
    : []),
].join('\n')

write('llms-full.txt', llmsFull)

rmSync(SSR_DIST, { recursive: true, force: true })

console.log(`✓ Sugeneruota ${pages.length} puslapių su visu turiniu + 404.html, sitemap.xml, llms.txt, llms-full.txt`)
console.table(pages.map(({ route, words, h2 }) => ({ puslapis: route.path, žodžiai: words, h2 })))

// Supabase klientas palieka veikiantį laikmatį – procesą užbaigiame patys
process.exit(0)
