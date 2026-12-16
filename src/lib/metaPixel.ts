/**
 * Meta (Facebook) pikselis. Įkeliamas TIK lankytojui sutikus su slapukais – įjungia ir išjungia consent.ts.
 * Įvykius siunčia analytics.ts, kad Meta ir Google Analytics matytų tą pačią lankytojo eigą.
 */

/**
 * Pikselio (duomenų rinkinio) „Runes.lt" ID iš Meta Events Manager, portfelis „Marius Vebra's Business".
 * Jei tuščias – pikselis neįkeliamas.
 */
export const META_PIXEL_ID: string = '1224096783615216'

const PIXEL_SCRIPT = 'https://connect.facebook.net/en_US/fbevents.js'

interface Fbq {
  (...args: unknown[]): void
  callMethod?: (...args: unknown[]) => void
  queue: unknown[]
  push: Fbq
  loaded: boolean
  version: string
  disablePushState: boolean
  allowDuplicatePageViews: boolean
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

let pixelLoaded = false
let pixelActive = false

/** Ar įvykiai šiuo metu siunčiami: pikselis įkeltas ir sutikimas neatšauktas */
export function isMetaPixelActive(): boolean {
  return pixelActive
}

/** Įkelia pikselį (vieną kartą). Kviečiama tik esant sutikimui. */
export function enableMetaPixel() {
  if (typeof window === 'undefined' || !META_PIXEL_ID) return
  pixelActive = true

  if (pixelLoaded) {
    // Sutikimas duotas iš naujo po atšaukimo
    window.fbq?.('consent', 'grant')
    return
  }
  pixelLoaded = true

  const fbq = function () {
    // fbevents.js eilėje laukia būtent „arguments" objektų
    // eslint-disable-next-line prefer-rest-params
    const args = arguments as unknown as unknown[]
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  } as Fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  // Puslapių peržiūras siunčia useSEO per trackPageView – automatinės (keičiantis adresui) išjungtos, kad nesidubliuotų
  fbq.disablePushState = true
  // Be šito pikselis praleidžia tik pirmąją „PageView" – kitų puslapių peržiūras atmestų kaip pasikartojančias
  fbq.allowDuplicatePageViews = true
  window.fbq = fbq
  window._fbq = fbq

  // Be automatinių įvykių: pikselis nerenka mygtukų tekstų ir puslapio metaduomenų – siunčiame tik tai, ką nurodome patys
  fbq('set', 'autoConfig', false, META_PIXEL_ID)
  fbq('init', META_PIXEL_ID)

  const script = document.createElement('script')
  script.async = true
  script.src = PIXEL_SCRIPT
  document.head.appendChild(script)
}

/** Sustabdo pikselį, kai lankytojas atšaukia sutikimą. Slapukus (_fbp, _fbc) pašalina consent.ts. */
export function disableMetaPixel() {
  pixelActive = false
  if (pixelLoaded) window.fbq?.('consent', 'revoke')
}

/** Standartinis Meta įvykis (PageView, Purchase…). `eventId` – pasikartojimams atmesti. */
export function metaTrack(event: string, params?: Record<string, unknown>, eventId?: string) {
  if (!pixelActive || !window.fbq) return
  if (eventId) window.fbq('track', event, params ?? {}, { eventID: eventId })
  else if (params) window.fbq('track', event, params)
  else window.fbq('track', event)
}

/** Savas įvykis – veiksmai, kuriems Meta neturi standartinio pavadinimo (būrimai, mokėjimo sienos…) */
export function metaTrackCustom(event: string, params?: Record<string, unknown>) {
  if (!pixelActive || !window.fbq) return
  if (params) window.fbq('trackCustom', event, params)
  else window.fbq('trackCustom', event)
}
