/**
 * Statinio HTML generatoriaus įėjimo taškas (naudoja scripts/prerender.mjs, naršyklėje nekraunamas).
 * Kiekvienas puslapis atvaizduojamas taip, kaip jį mato neprisijungęs lankytojas – kad paieškos ir AI robotai,
 * kurie nevykdo JavaScript, gautų visą tekstą, antraštes, nuorodas ir struktūrinius duomenis.
 */
import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppProviders, AppShell } from './App'
import { beginPrerender, prerenderResult, type PrerenderHead } from './lib/prerender'
import { PAGE_GUIDES } from './content/pageGuides'
import { HOME_FAQ } from './content/homeFaq'
import { FACEBOOK_URL, INSTAGRAM_URL } from './config/social'
import type { Rune } from './types/database'

export interface PrerenderRoute {
  path: string
  /** Rodyti sitemap.xml ir llms.txt (paskyros puslapiai ten nerodomi) */
  listed: boolean
  /** Trumpas pavadinimas llms.txt sąrašui */
  label: string
  /** llms.txt skyrius */
  group: 'Būrimai' | 'Žinios ir įrankiai' | 'Apie svetainę'
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: number
}

/**
 * Visi svetainės adresai. SVARBU: turi sutapti su maršrutais src/App.tsx – vercel.json neturi bendros
 * peradresavimo taisyklės, todėl adresas be sugeneruoto failo grąžina 404 būseną.
 */
export const PRERENDER_ROUTES: PrerenderRoute[] = [
  { path: '/', listed: true, label: 'Pradžia', group: 'Apie svetainę', changefreq: 'weekly', priority: 1.0 },
  { path: '/dienos-runa', listed: true, label: 'Kasdienė runa', group: 'Būrimai', changefreq: 'daily', priority: 0.9 },
  { path: '/trys-runos', listed: true, label: 'Trijų runų būrimas', group: 'Būrimai', changefreq: 'weekly', priority: 0.9 },
  { path: '/taip-ne', listed: true, label: 'Taip arba Ne būrimas', group: 'Būrimai', changefreq: 'weekly', priority: 0.8 },
  { path: '/biblioteka', listed: true, label: 'Runų biblioteka (24 runų reikšmės)', group: 'Žinios ir įrankiai', changefreq: 'monthly', priority: 0.9 },
  { path: '/runu-skaitymo-gidas', listed: true, label: 'Runų skaitymo gidas pradedantiesiems', group: 'Žinios ir įrankiai', changefreq: 'monthly', priority: 0.9 },
  { path: '/horoskopas', listed: true, label: 'Runų horoskopas ir gimimo runa', group: 'Žinios ir įrankiai', changefreq: 'weekly', priority: 0.8 },
  { path: '/konverteris', listed: true, label: 'Runų konverteris (tekstas runomis)', group: 'Žinios ir įrankiai', changefreq: 'monthly', priority: 0.7 },
  { path: '/metu-runos', listed: true, label: '12 runų metams', group: 'Būrimai', changefreq: 'monthly', priority: 0.9 },
  { path: '/kuciu-burimas', listed: true, label: 'Kūčių būrimas runomis', group: 'Būrimai', changefreq: 'monthly', priority: 0.9 },
  { path: '/penkiu-runu-kryzius', listed: true, label: 'Penkių runų kryžius', group: 'Būrimai', changefreq: 'monthly', priority: 0.8 },
  { path: '/septiniu-runu-zemelapis', listed: true, label: 'Septynių runų žemėlapis', group: 'Būrimai', changefreq: 'monthly', priority: 0.8 },
  { path: '/meiles-skaitymas', listed: true, label: 'Meilės būrimas', group: 'Būrimai', changefreq: 'monthly', priority: 0.8 },
  { path: '/celtic-kryzius', listed: true, label: 'Keltų kryžius (10 runų)', group: 'Būrimai', changefreq: 'monthly', priority: 0.8 },
  { path: '/dienorastis', listed: true, label: 'Runų dienoraštis', group: 'Žinios ir įrankiai', changefreq: 'monthly', priority: 0.6 },
  { path: '/premium', listed: true, label: 'Premium narystė ir kainos', group: 'Apie svetainę', changefreq: 'monthly', priority: 0.7 },
  { path: '/privatumo-politika', listed: true, label: 'Privatumo politika', group: 'Apie svetainę', changefreq: 'yearly', priority: 0.3 },
  { path: '/naudojimosi-salygos', listed: true, label: 'Naudojimo sąlygos', group: 'Apie svetainę', changefreq: 'yearly', priority: 0.3 },
  { path: '/prisijungti', listed: false, label: 'Prisijungimas', group: 'Apie svetainę', changefreq: 'yearly', priority: 0 },
  { path: '/profilis', listed: false, label: 'Profilis', group: 'Apie svetainę', changefreq: 'yearly', priority: 0 },
  { path: '/istorija', listed: false, label: 'Būrimų istorija', group: 'Apie svetainę', changefreq: 'yearly', priority: 0 },
]

/** Adresas, kurio nėra tarp maršrutų – iš jo sugeneruojamas 404.html */
export const NOT_FOUND_PATH = '/404'

export interface PrerenderedPage {
  html: string
  head: PrerenderHead | null
  jsonLd: Record<string, unknown>
}

export async function render(path: string, runes: Rune[] | null): Promise<PrerenderedPage> {
  beginPrerender(runes)

  const errors: unknown[] = []
  const { prelude } = await prerender(
    <StrictMode>
      <AppProviders>
        <StaticRouter location={path}>
          <AppShell />
        </StaticRouter>
      </AppProviders>
    </StrictMode>,
    {
      onError: (error) => void errors.push(error),
      // Be šito React didelius Suspense blokus išveda atskirai (paslėptus) ir sukeičia inline skriptu –
      // robotams reikia vientiso HTML be skriptų
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
    }
  )
  if (errors.length > 0) throw errors[0]

  const html = await new Response(prelude).text()
  return { html, ...prerenderResult() }
}

/** Turinys llms.txt failams: puslapių gidai ir DUK tuo pačiu tekstu, kurį mato lankytojai */
export const CONTENT = { PAGE_GUIDES, HOME_FAQ, INSTAGRAM_URL, FACEBOOK_URL }
