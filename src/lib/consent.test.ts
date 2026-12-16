import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PLANS } from '../config/access'
import { META_PIXEL_ID } from './metaPixel'

// Slapukų sutikimas: kas įkeliama ir kas siunčiama į Meta pikselį. Naršyklės aplinka pakeičiama paprastais objektais.

const LEGACY_KEY = 'rune-app-cookie-consent'
const KEY = 'rune-app-cookie-consent-v2'

let store: Map<string, string>
let scripts: string[]
let win: Record<string, unknown>

/** Pikseliui skirti kvietimai – tikrasis fbevents.js teste neįkeliamas, todėl jie lieka eilėje */
function fbqCalls(): unknown[][] {
  const fbq = win.fbq as { queue: ArrayLike<unknown>[] } | undefined
  return fbq ? fbq.queue.map((args) => Array.from(args)) : []
}

async function load() {
  return { consent: await import('./consent'), analytics: await import('./analytics') }
}

beforeEach(() => {
  vi.resetModules()
  store = new Map()
  scripts = []
  win = { location: { href: 'https://www.runes.lt/', hostname: 'www.runes.lt' } }
  vi.stubGlobal('window', win)
  vi.stubGlobal('location', win.location)
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
    removeItem: (key: string) => void store.delete(key),
  })
  vi.stubGlobal('document', {
    cookie: '',
    createElement: () => ({}),
    head: { appendChild: (el: { src: string }) => scripts.push(el.src) },
  })
})

describe('senasis sutikimas (tik Google Analytics)', () => {
  it('sutikusio klausiama iš naujo, o kol neatsakė – veikia tik Google Analytics', async () => {
    store.set(LEGACY_KEY, 'accepted')
    const { consent } = await load()

    expect(consent.getConsent()).toBeNull()
    consent.initAnalyticsFromConsent()

    expect(scripts).toHaveLength(1)
    expect(scripts[0]).toContain('googletagmanager.com')
    expect(win.fbq).toBeUndefined()
  })

  it('atsisakiusio iš naujo neklausiama ir niekas neįkeliama', async () => {
    store.set(LEGACY_KEY, 'rejected')
    const { consent } = await load()

    expect(consent.getConsent()).toBe('rejected')
    consent.initAnalyticsFromConsent()

    expect(scripts).toHaveLength(0)
    expect(win.fbq).toBeUndefined()
  })
})

describe('naujas pasirinkimas', () => {
  it('įrašomas nauju raktu, senasis pašalinamas', async () => {
    store.set(LEGACY_KEY, 'accepted')
    const { consent } = await load()

    consent.setConsent('rejected')

    expect(store.get(KEY)).toBe('rejected')
    expect(store.has(LEGACY_KEY)).toBe(false)
    expect(consent.getConsent()).toBe('rejected')
  })

  it.skipIf(!!META_PIXEL_ID)('kol pikselio ID neįrašytas, pikselis neįkeliamas net sutikus', async () => {
    const { consent, analytics } = await load()

    consent.setConsent('accepted')
    analytics.trackPageView('/', 'Pradžia')

    expect(scripts.some((src) => src.includes('facebook'))).toBe(false)
    expect(win.fbq).toBeUndefined()
  })
})

describe.skipIf(!META_PIXEL_ID)('Meta pikselis', () => {
  it('sutikus įkeliamas be automatinių įvykių ir gauna puslapio peržiūrą vieną kartą', async () => {
    const { consent, analytics } = await load()

    consent.setConsent('accepted')
    analytics.trackPageView('/', 'Pradžia')
    analytics.trackPageView('/', 'Pradžia')

    expect(scripts.some((src) => src.includes('connect.facebook.net'))).toBe(true)
    // Peržiūras siunčiame patys kiekvienam puslapiui: automatinės išjungtos, pakartotinės – leidžiamos
    const fbq = win.fbq as { disablePushState: boolean; allowDuplicatePageViews: boolean }
    expect(fbq.disablePushState).toBe(true)
    expect(fbq.allowDuplicatePageViews).toBe(true)
    expect(fbqCalls()).toEqual([
      ['set', 'autoConfig', false, META_PIXEL_ID],
      ['init', META_PIXEL_ID],
      ['track', 'PageView'],
    ])
  })

  it('anksčiau sutikusiam įkeliamas iškart paleidžiant svetainę', async () => {
    store.set(KEY, 'accepted')
    const { consent } = await load()

    consent.initAnalyticsFromConsent()

    expect(fbqCalls()).toContainEqual(['init', META_PIXEL_ID])
  })

  it('mokėjimo eiga siunčiama standartiniais įvykiais, pirkimas – su Stripe sesijos ID', async () => {
    const { consent, analytics } = await load()
    const plan = PLANS[0]
    const item = {
      content_ids: [plan.id],
      content_name: `Premium – ${plan.name}`,
      content_type: 'product',
      currency: 'EUR',
      value: plan.amount,
    }

    consent.setConsent('accepted')
    analytics.trackPlanSelected(plan, true)
    analytics.trackCheckoutStarted(plan)
    analytics.trackPurchase('cs_test_1', plan)

    expect(fbqCalls().slice(2)).toEqual([
      ['track', 'AddToCart', item],
      ['track', 'InitiateCheckout', { ...item, num_items: 1 }],
      ['track', 'Purchase', { ...item, num_items: 1 }, { eventID: 'cs_test_1' }],
    ])
  })

  it('būrimo detalės į Meta nesiunčiamos – tik pats veiksmas', async () => {
    const { consent, analytics } = await load()

    consent.setConsent('accepted')
    analytics.trackDailyRune('Fehu')
    analytics.trackYesNo('taip')
    analytics.trackJournalEntry('liūdna', true)

    expect(fbqCalls().slice(2)).toEqual([
      ['trackCustom', 'DailyRuneDrawn'],
      ['trackCustom', 'YesNoPerformed'],
      ['trackCustom', 'JournalEntrySaved'],
    ])
  })

  it('atšaukus sutikimą įvykiai nebesiunčiami, sutikus vėl – siunčiami', async () => {
    const { consent, analytics } = await load()

    consent.setConsent('accepted')
    consent.setConsent('rejected')
    analytics.trackSignUp()
    analytics.trackPageView('/premium', 'Premium')
    expect(fbqCalls().slice(2)).toEqual([['consent', 'revoke']])

    consent.setConsent('accepted')
    analytics.trackSignUp()
    expect(fbqCalls().slice(3)).toEqual([
      ['consent', 'grant'],
      ['track', 'CompleteRegistration'],
    ])
  })
})
