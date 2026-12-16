// Lankytojo eigos įvykiai – siunčiami į Google Analytics 4 ir į Meta (Facebook) pikselį.
// https://developers.google.com/analytics/devguides/collection/ga4/events
// https://developers.facebook.com/docs/meta-pixel/reference
//
// Į Meta keliauja tik pats veiksmas ir tai, ko reikia reklamai (planas, suma, būrimo rūšis).
// Asmeniškesnių detalių – iškritusios runos, atsakymo, nuotaikos, gimimo runos – Meta negauna.

import type { Plan } from '../config/access'
import { isMetaPixelActive, metaTrack, metaTrackCustom } from './metaPixel'

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}

function gtag(...args: unknown[]) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag(...args)
  }
}

// ==========================================
// PAGE VIEWS (SPA route changes)
// ==========================================
const lastTrackedPath: { ga: string | null; meta: string | null } = { ga: null, meta: null }

/**
 * Puslapio peržiūra. Kviečiama iš useSEO – tik tada, kai naujo puslapio pavadinimas jau nustatytas
 * (kitaip GA gautų ankstesnio puslapio pavadinimą). To paties adreso iš eilės antrą kartą nesiunčia,
 * nebent `force` – kai lankytojas vėl sutiko su slapukais po to, kai buvo jų atsisakęs.
 * GA ir Meta sekami atskirai: vienas gali būti įjungtas vėliau už kitą.
 */
export function trackPageView(path: string, title: string, force = false) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function' && (force || path !== lastTrackedPath.ga)) {
    lastTrackedPath.ga = path
    gtag('event', 'page_view', {
      // Pilnas adresas su užklausos dalimi – iš jo GA nustato UTM kampanijas
      page_location: window.location.href,
      page_path: path,
      page_title: title,
    })
  }
  if (isMetaPixelActive() && (force || path !== lastTrackedPath.meta)) {
    lastTrackedPath.meta = path
    metaTrack('PageView')
  }
}

// ==========================================
// DIVINATION EVENTS
// ==========================================
export function trackDivination(type: string, isPremium: boolean) {
  gtag('event', 'divination_performed', {
    divination_type: type,
    is_premium: isPremium,
  })
  metaTrackCustom('DivinationPerformed', { divination_type: type, is_premium: isPremium })
}

export function trackDailyRune(runeName: string) {
  gtag('event', 'daily_rune_drawn', {
    rune_name: runeName,
  })
  metaTrackCustom('DailyRuneDrawn')
}

export function trackYesNo(result: string) {
  gtag('event', 'yes_no_performed', {
    result,
  })
  metaTrackCustom('YesNoPerformed')
}

export function trackThreeRune() {
  gtag('event', 'three_rune_performed')
  metaTrackCustom('ThreeRunePerformed')
}

export function trackCelticCross() {
  gtag('event', 'celtic_cross_performed')
  metaTrackCustom('CelticCrossPerformed')
}

export function trackFiveRuneCross() {
  gtag('event', 'five_rune_cross_performed')
  metaTrackCustom('FiveRuneCrossPerformed')
}

export function trackSevenRuneMap() {
  gtag('event', 'seven_rune_map_performed')
  metaTrackCustom('SevenRuneMapPerformed')
}

export function trackLoveReading() {
  gtag('event', 'love_reading_performed')
  metaTrackCustom('LoveReadingPerformed')
}

// ==========================================
// HOROSCOPE EVENTS
// ==========================================
export function trackHoroscopeCalculation(birthRune: string) {
  gtag('event', 'horoscope_calculated', {
    birth_rune: birthRune,
  })
  metaTrackCustom('HoroscopeCalculated')
}

// ==========================================
// JOURNAL EVENTS
// ==========================================
export function trackJournalEntry(mood: string | null, hasRune: boolean) {
  gtag('event', 'journal_entry_saved', {
    mood: mood || 'none',
    has_rune: hasRune,
  })
  metaTrackCustom('JournalEntrySaved')
}

// ==========================================
// PREMIUM FUNNEL
// ==========================================
export function trackPaywallView(source: string, reason: 'premium_only' | 'limit_reached' | 'signup_required' = 'premium_only') {
  gtag('event', 'paywall_viewed', {
    source,
    reason,
  })
  metaTrackCustom('PaywallViewed', { source, reason })
}

export function trackPremiumPageView() {
  gtag('event', 'premium_page_viewed')
  metaTrack('ViewContent', { content_name: 'Premium', content_category: 'premium' })
}

function planItem(plan: Plan) {
  return { item_id: plan.id, item_name: `Premium – ${plan.name}`, price: plan.amount, quantity: 1 }
}

/** Plano duomenys Meta standartiniams pirkimo įvykiams (AddToCart, InitiateCheckout, Purchase) */
function metaPlan(plan: Plan) {
  return {
    content_ids: [plan.id],
    content_name: `Premium – ${plan.name}`,
    content_type: 'product',
    currency: 'EUR',
    value: plan.amount,
  }
}

/**
 * Paspaustas plano pirkimo mygtukas – ir prisijungus, ir neprisijungus. Pirmas mokėjimo piltuvėlio žingsnis:
 * plan_selected → (checkout_login_required → sign_up / login → checkout_resumed) → begin_checkout → purchase.
 * Meta tą patį piltuvėlį mato kaip AddToCart → InitiateCheckout → Purchase.
 */
export function trackPlanSelected(plan: Plan, loggedIn: boolean) {
  gtag('event', 'plan_selected', {
    plan_id: plan.id,
    currency: 'EUR',
    value: plan.amount,
    logged_in: loggedIn,
  })
  metaTrack('AddToCart', metaPlan(plan))
}

/** Planą pasirinkęs lankytojas neprisijungęs – nukreipiamas prisijungti arba registruotis */
export function trackCheckoutLoginRequired(plan: Plan) {
  gtag('event', 'checkout_login_required', {
    plan_id: plan.id,
  })
  metaTrackCustom('CheckoutLoginRequired', { plan_id: plan.id })
}

/** Prisijungus ar užsiregistravus mokėjimas tęsiamas su anksčiau pasirinktu planu */
export function trackCheckoutResumed(plan: Plan) {
  gtag('event', 'checkout_resumed', {
    plan_id: plan.id,
  })
  metaTrackCustom('CheckoutResumed', { plan_id: plan.id })
}

/** GA4 „begin_checkout" ir Meta „InitiateCheckout" – lankytojas išeina mokėti į Stripe */
export function trackCheckoutStarted(plan: Plan) {
  gtag('event', 'begin_checkout', {
    currency: 'EUR',
    value: plan.amount,
    items: [planItem(plan)],
  })
  metaTrack('InitiateCheckout', { ...metaPlan(plan), num_items: 1 })
}

/**
 * GA4 standartinis įvykis „purchase" – GA skydelyje jis pažymėtas kaip pagrindinis (key event),
 * iš jo skaičiuojamos pajamos. `transactionId` – Stripe sesijos ID: pagal jį GA atmeta pasikartojimus.
 * Jei planas nežinomas (pvz. mokėta kitoje kortelėje), pirkimas užfiksuojamas be sumos.
 * Meta gauna „Purchase" su tuo pačiu ID; jai suma privaloma, todėl nežinomam planui siunčiamas 0.
 */
export function trackPurchase(transactionId: string, plan?: Plan) {
  gtag('event', 'purchase', {
    transaction_id: transactionId,
    ...(plan ? { currency: 'EUR', value: plan.amount, items: [planItem(plan)] } : {}),
  })
  metaTrack('Purchase', plan ? { ...metaPlan(plan), num_items: 1 } : { currency: 'EUR', value: 0 }, transactionId)
}

// ==========================================
// ENGAGEMENT EVENTS
// ==========================================
export function trackRuneFavorited(runeName: string) {
  gtag('event', 'rune_favorited', {
    rune_name: runeName,
  })
  metaTrackCustom('RuneFavorited')
}

export function trackRuneConverted(text: string) {
  gtag('event', 'rune_converted', {
    text_length: text.length,
  })
  metaTrackCustom('RuneConverted')
}

export function trackLibraryRuneViewed(runeName: string) {
  gtag('event', 'library_rune_viewed', {
    rune_name: runeName,
  })
  // Bibliotekos puslapis – viešas turinys, todėl runos pavadinimas čia siunčiamas
  metaTrack('ViewContent', { content_name: runeName, content_category: 'biblioteka' })
}

export function trackSignUp() {
  gtag('event', 'sign_up', {
    method: 'email',
  })
  metaTrack('CompleteRegistration')
}

export function trackLogin() {
  gtag('event', 'login', {
    method: 'email',
  })
  metaTrackCustom('Login')
}

export function trackShare(contentType: string) {
  gtag('event', 'share', {
    content_type: contentType,
  })
  metaTrackCustom('Share', { content_type: contentType })
}

/** Paspausta nuoroda į socialinio tinklo paskyrą; `placement` – vieta svetainėje (poraštė, puslapis) */
export function trackSocialClick(network: 'instagram' | 'facebook', placement: string) {
  gtag('event', 'social_click', {
    network,
    placement,
  })
  metaTrackCustom('SocialClick', { network, placement })
}

/** Iššokantis kvietimas sekti socialinius tinklus: parodytas arba uždarytas nepaspaudus. Tik GA – tai ne lankytojo žingsnis. */
export function trackSocialPrompt(action: 'shown' | 'dismissed') {
  gtag('event', 'social_prompt', {
    action,
  })
}

export function trackNotificationToggle(enabled: boolean) {
  gtag('event', 'notification_toggle', {
    enabled,
  })
  metaTrackCustom('NotificationToggle', { enabled })
}

// ==========================================
// AI EVENTS
// ==========================================
export function trackAIInterpretation(divinationType: string) {
  gtag('event', 'ai_interpretation_requested', {
    divination_type: divinationType,
  })
  metaTrackCustom('AIInterpretationRequested', { divination_type: divinationType })
}
