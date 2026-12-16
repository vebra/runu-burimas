import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageView } from '../lib/analytics'
import { IS_PRERENDER, collectHead, collectJsonLd } from '../lib/prerender'

const SITE_NAME = 'Runų Būrimas'
const BASE_URL = 'https://www.runes.lt'
const DEFAULT_TITLE = `${SITE_NAME} 🔮 | Sužinok savo likimą`
const DEFAULT_DESCRIPTION = 'Atraskite senovės išmintį per Elder Futhark runas. Kasdienės runos, būrimai, runų biblioteka ir dienoraštis. Pradėkite savo dvasinį kelią šiandien!'
const DEFAULT_IMAGE = `${BASE_URL}/og-image.jpg`
const DEFAULT_IMAGE_ALT = 'Runų Būrimas - Sužinok savo likimą'
const DEFAULT_KEYWORDS = 'runos, runų būrimas, Elder Futhark, būrimas internetu, runų reikšmės, kasdienė runa, runų horoskopas, ateities spėjimas, nemokamas būrimas, skandinavų runos, vikingų runos'

export interface SEOConfig {
  title?: string
  description?: string
  keywords?: string
  image?: string
  /** Paveikslėlio aprašymas socialiniams tinklams (twitter:image:alt) */
  imageAlt?: string
  type?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function setMetaTag(property: string, content: string, isProperty = false) {
  const attr = isProperty ? 'property' : 'name'
  let el = document.querySelector(`meta[${attr}="${property}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, property)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setCanonical(url: string) {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', url)
}

function setJsonLd(id: string, data: Record<string, unknown> | string) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement('script')
    el.id = id
    el.type = 'application/ld+json'
    document.head.appendChild(el)
  }
  el.textContent = typeof data === 'string' ? data : JSON.stringify(data)
}

function removeJsonLd(id: string) {
  const el = document.getElementById(id)
  if (el) el.remove()
}

/**
 * Papildomas JSON-LD blokas puslapio <head> dalyje (pvz. DUK). `id` – <script> elemento id:
 * statiniame HTML blokas jau yra su tuo pačiu id, todėl naršyklėje jis atnaujinamas, o ne dubliuojamas.
 */
export function useJsonLd(id: string, data: Record<string, unknown> | Record<string, unknown>[] | null) {
  const text = data ? JSON.stringify(data) : null
  if (IS_PRERENDER && data) collectJsonLd(id, data)

  useEffect(() => {
    if (!text) return
    setJsonLd(id, text)
    return () => removeJsonLd(id)
  }, [id, text])
}

export function useSEO(config: SEOConfig = {}) {
  const location = useLocation()
  const {
    title,
    description = DEFAULT_DESCRIPTION,
    keywords,
    image = DEFAULT_IMAGE,
    imageAlt,
    type = 'website',
    noindex = false,
  } = config
  // JSON-LD lyginamas kaip tekstas, kad naujas objektas kiekvieno atvaizdavimo metu nepaleistų efekto iš naujo
  const jsonLdText = config.jsonLd ? JSON.stringify(config.jsonLd) : null

  // Generuojant statinį HTML efektai nevykdomi – tie patys duomenys perduodami scripts/prerender.mjs
  if (IS_PRERENDER) {
    collectHead({
      title: title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE,
      description,
      keywords: keywords ?? DEFAULT_KEYWORDS,
      image,
      imageAlt,
      type,
      robots: noindex ? 'noindex, nofollow' : 'index, follow',
      canonicalUrl: `${BASE_URL}${location.pathname}`,
    })
    if (config.jsonLd) collectJsonLd('seo-jsonld-page', config.jsonLd)
    const crumbs = buildBreadcrumbs(location.pathname, title)
    // Neindeksuojamiems puslapiams (paskyra, 404) naršymo kelias statiniame HTML nereikalingas
    if (!noindex && crumbs.itemListElement.length > 1) collectJsonLd('seo-jsonld-breadcrumb', crumbs)
  }

  useEffect(() => {
    // Title
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE
    document.title = fullTitle
    // Peržiūra siunčiama čia, o ne keičiantis adresui – tik dabar pavadinimas tikrai naujo puslapio
    trackPageView(location.pathname, fullTitle)

    // Primary meta
    setMetaTag('title', fullTitle)
    setMetaTag('description', description)
    if (keywords) setMetaTag('keywords', keywords)
    setMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow')

    // Canonical
    const canonicalUrl = `${BASE_URL}${location.pathname}`
    setCanonical(canonicalUrl)

    // Open Graph
    setMetaTag('og:title', fullTitle, true)
    setMetaTag('og:description', description, true)
    setMetaTag('og:image', image, true)
    setMetaTag('og:url', canonicalUrl, true)
    setMetaTag('og:type', type, true)
    setMetaTag('og:site_name', SITE_NAME, true)
    setMetaTag('og:locale', 'lt_LT', true)

    // Twitter
    setMetaTag('twitter:card', 'summary_large_image')
    setMetaTag('twitter:title', fullTitle)
    setMetaTag('twitter:description', description)
    setMetaTag('twitter:image', image)
    setMetaTag('twitter:image:alt', imageAlt ?? DEFAULT_IMAGE_ALT)
    setMetaTag('twitter:url', canonicalUrl)

    // JSON-LD (page-specific)
    if (jsonLdText) {
      setJsonLd('seo-jsonld-page', jsonLdText)
    }

    // BreadcrumbList
    const breadcrumbs = buildBreadcrumbs(location.pathname, title)
    if (breadcrumbs.itemListElement.length > 1) {
      setJsonLd('seo-jsonld-breadcrumb', breadcrumbs)
    }

    return () => {
      // Reset to defaults on unmount
      document.title = DEFAULT_TITLE
      setMetaTag('title', DEFAULT_TITLE)
      setMetaTag('description', DEFAULT_DESCRIPTION)
      setMetaTag('robots', 'index, follow')
      setCanonical(BASE_URL + '/')
      setMetaTag('og:title', DEFAULT_TITLE, true)
      setMetaTag('og:description', DEFAULT_DESCRIPTION, true)
      setMetaTag('og:image', DEFAULT_IMAGE, true)
      setMetaTag('og:url', BASE_URL + '/', true)
      setMetaTag('og:type', 'website', true)
      setMetaTag('twitter:title', DEFAULT_TITLE)
      setMetaTag('twitter:description', DEFAULT_DESCRIPTION)
      setMetaTag('twitter:image', DEFAULT_IMAGE)
      setMetaTag('twitter:image:alt', DEFAULT_IMAGE_ALT)
      setMetaTag('twitter:url', BASE_URL + '/')
      removeJsonLd('seo-jsonld-page')
      removeJsonLd('seo-jsonld-breadcrumb')
      setMetaTag('keywords', DEFAULT_KEYWORDS)
    }
  }, [title, description, keywords, image, imageAlt, type, noindex, jsonLdText, location.pathname])
}

const PATH_LABELS: Record<string, string> = {
  '/dienos-runa': 'Kasdienė Runa',
  '/trys-runos': '3 Runų Būrimas',
  '/penkiu-runu-kryzius': '5 Runų Kryžius',
  '/septiniu-runu-zemelapis': '7 Runų Žemėlapis',
  '/celtic-kryzius': 'Keltų Kryžius',
  '/meiles-skaitymas': 'Meilės Būrimas',
  '/taip-ne': 'Taip/Ne Būrimas',
  '/biblioteka': 'Runų Biblioteka',
  '/runu-skaitymo-gidas': 'Runų Skaitymo Gidas',
  '/konverteris': 'Runų Konverteris',
  '/premium': 'Premium',
  '/horoskopas': 'Runų Horoskopas',
  '/dienorastis': 'Runų Dienoraštis',
  '/metu-runos': '12 Runų Metams',
  '/kuciu-burimas': 'Kūčių Būrimas',
  '/profilis': 'Profilis',
  '/istorija': 'Būrimų Istorija',
  '/prisijungti': 'Prisijungimas',
  '/privatumo-politika': 'Privatumo Politika',
  '/naudojimosi-salygos': 'Naudojimo Sąlygos',
}

function buildBreadcrumbs(pathname: string, title?: string) {
  const items: { name: string; url: string }[] = [
    { name: 'Pradžia', url: BASE_URL + '/' },
  ]

  if (pathname !== '/') {
    items.push({
      name: title || PATH_LABELS[pathname] || pathname.slice(1),
      url: BASE_URL + pathname,
    })
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
