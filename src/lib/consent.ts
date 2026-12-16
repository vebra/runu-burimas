/**
 * Slapukų sutikimas ir Google Analytics bei Meta pikselio įkėlimas.
 * Abu įkeliami TIK lankytojui sutikus (BDAR / ePrivatumo reikalavimas).
 */

import { disableMetaPixel, enableMetaPixel } from './metaPixel'

const GA_ID = 'G-LPHLFFN5CH'
/** Sutikimas, apimantis ir Google Analytics, ir Meta pikselį */
const CONSENT_KEY = 'rune-app-cookie-consent-v2'
/** Senasis sutikimas, duotas dar tik dėl Google Analytics – Meta pikseliui jo nepakanka */
const LEGACY_CONSENT_KEY = 'rune-app-cookie-consent'

/** Įvykis, kuriuo iš bet kurios vietos (pvz. poraštės) vėl atidaromas slapukų langas */
export const OPEN_COOKIE_SETTINGS_EVENT = 'rune-open-cookie-settings'

export type Consent = 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

let analyticsLoaded = false

function readChoice(key: string): Consent | null {
  try {
    const value = localStorage.getItem(key)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
}

/**
 * Lankytojo pasirinkimas; `null` – dar reikia paklausti. Anksčiau atsisakiusių iš naujo neklausiame,
 * o sutikusių tik dėl Google Analytics – klausiame, nes sutikimas dabar apima ir Meta pikselį.
 */
export function getConsent(): Consent | null {
  const current = readChoice(CONSENT_KEY)
  if (current) return current
  return readChoice(LEGACY_CONSENT_KEY) === 'rejected' ? 'rejected' : null
}

/** Įkelia Google Analytics (vieną kartą). Kviečiama tik esant sutikimui. */
export function enableAnalytics() {
  if (typeof window === 'undefined') return

  // Vėliavėlę nuimame kiekvieną kartą – kitaip atšaukus ir vėl davus sutikimą analitika liktų išjungta
  const disableFlags = window as unknown as Record<string, boolean>
  disableFlags[`ga-disable-${GA_ID}`] = false

  if (analyticsLoaded) return
  analyticsLoaded = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js reikalauja būtent „arguments" objekto, ne masyvo
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
  // Puslapių peržiūras siunčia useSEO (kai jau žinomas puslapio pavadinimas) – automatinė peržiūra išjungta,
  // kad nesidubliuotų. GA skydelyje turi būti išjungta ir „Page changes based on browser history events".
  window.gtag('config', GA_ID, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(script)
}

/** Sustabdo analitiką bei pikselį ir pašalina jų slapukus (kai lankytojas atšaukia sutikimą) */
function disableAnalytics() {
  disableMetaPixel()
  const disableFlags = window as unknown as Record<string, boolean>
  disableFlags[`ga-disable-${GA_ID}`] = true

  // _ga… – Google Analytics, _fbp ir _fbc – Meta pikselio slapukai
  deleteCookies(['_ga', '_fbp', '_fbc'])
}

function deleteCookies(prefixes: string[]) {
  const host = location.hostname
  const domains = [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!prefixes.some((prefix) => name.startsWith(prefix))) continue
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`
    }
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  }
}

export function setConsent(consent: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, consent)
    localStorage.removeItem(LEGACY_CONSENT_KEY)
  } catch {
    // localStorage nepasiekiamas – pasirinkimas galios tik šiam apsilankymui
  }
  if (consent === 'accepted') {
    enableAnalytics()
    enableMetaPixel()
  } else {
    disableAnalytics()
  }
}

/** Kviečiama paleidžiant programą: jei sutikimas duotas anksčiau – analitika ir pikselis įkeliami iškart */
export function initAnalyticsFromConsent() {
  const consent = getConsent()
  if (consent === 'accepted') {
    enableAnalytics()
    enableMetaPixel()
  } else if (consent === null && readChoice(LEGACY_CONSENT_KEY) === 'accepted') {
    // Kol lankytojas neatsakė į atnaujintą klausimą, galioja senasis sutikimas – tik Google Analytics
    enableAnalytics()
  }
}
