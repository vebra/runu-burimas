/**
 * Slapukų sutikimas ir Google Analytics įkėlimas.
 * Analitika įkeliama TIK lankytojui sutikus (BDAR / ePrivatumo reikalavimas).
 */

const GA_ID = 'G-LPHLFFN5CH'
const CONSENT_KEY = 'rune-app-cookie-consent'

/** Įvykis, kuriuo iš bet kurios vietos (pvz. poraštės) vėl atidaromas slapukų langas */
export const OPEN_COOKIE_SETTINGS_EVENT = 'rune-open-cookie-settings'

export type Consent = 'accepted' | 'rejected'

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

let analyticsLoaded = false

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'accepted' || value === 'rejected' ? value : null
  } catch {
    return null
  }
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

/** Sustabdo analitiką ir pašalina jos slapukus (kai lankytojas atšaukia sutikimą) */
function disableAnalytics() {
  const disableFlags = window as unknown as Record<string, boolean>
  disableFlags[`ga-disable-${GA_ID}`] = true

  const host = location.hostname
  const domains = [host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!name.startsWith('_ga')) continue
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${domain}`
    }
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
  }
}

export function setConsent(consent: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, consent)
  } catch {
    // localStorage nepasiekiamas – pasirinkimas galios tik šiam apsilankymui
  }
  if (consent === 'accepted') enableAnalytics()
  else disableAnalytics()
}

/** Kviečiama paleidžiant programą: jei sutikimas duotas anksčiau – analitika įkeliama iškart */
export function initAnalyticsFromConsent() {
  if (getConsent() === 'accepted') enableAnalytics()
}
