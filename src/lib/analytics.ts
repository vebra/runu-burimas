// Google Analytics 4 - Custom Events
// https://developers.google.com/analytics/devguides/collection/ga4/events

import type { Plan } from '../config/access'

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
let lastTrackedPath: string | null = null

/**
 * Puslapio peržiūra. Kviečiama iš useSEO – tik tada, kai naujo puslapio pavadinimas jau nustatytas
 * (kitaip GA gautų ankstesnio puslapio pavadinimą). To paties adreso iš eilės antrą kartą nesiunčia,
 * nebent `force` – kai lankytojas ką tik sutiko su slapukais.
 */
export function trackPageView(path: string, title: string, force = false) {
  if (typeof window === 'undefined' || !window.gtag) return
  if (!force && path === lastTrackedPath) return
  lastTrackedPath = path
  gtag('event', 'page_view', {
    // Pilnas adresas su užklausos dalimi – iš jo GA nustato UTM kampanijas
    page_location: window.location.href,
    page_path: path,
    page_title: title,
  })
}

// ==========================================
// DIVINATION EVENTS
// ==========================================
export function trackDivination(type: string, isPremium: boolean) {
  gtag('event', 'divination_performed', {
    divination_type: type,
    is_premium: isPremium,
  })
}

export function trackDailyRune(runeName: string) {
  gtag('event', 'daily_rune_drawn', {
    rune_name: runeName,
  })
}

export function trackYesNo(result: string) {
  gtag('event', 'yes_no_performed', {
    result,
  })
}

export function trackThreeRune() {
  gtag('event', 'three_rune_performed')
}

export function trackCelticCross() {
  gtag('event', 'celtic_cross_performed')
}

export function trackFiveRuneCross() {
  gtag('event', 'five_rune_cross_performed')
}

export function trackSevenRuneMap() {
  gtag('event', 'seven_rune_map_performed')
}

export function trackLoveReading() {
  gtag('event', 'love_reading_performed')
}

// ==========================================
// HOROSCOPE EVENTS
// ==========================================
export function trackHoroscopeCalculation(birthRune: string) {
  gtag('event', 'horoscope_calculated', {
    birth_rune: birthRune,
  })
}

// ==========================================
// JOURNAL EVENTS
// ==========================================
export function trackJournalEntry(mood: string | null, hasRune: boolean) {
  gtag('event', 'journal_entry_saved', {
    mood: mood || 'none',
    has_rune: hasRune,
  })
}

// ==========================================
// PREMIUM FUNNEL
// ==========================================
export function trackPaywallView(source: string, reason: 'premium_only' | 'limit_reached' | 'signup_required' = 'premium_only') {
  gtag('event', 'paywall_viewed', {
    source,
    reason,
  })
}

export function trackPremiumPageView() {
  gtag('event', 'premium_page_viewed')
}

function planItem(plan: Plan) {
  return { item_id: plan.id, item_name: `Premium – ${plan.name}`, price: plan.amount, quantity: 1 }
}

/**
 * Paspaustas plano pirkimo mygtukas – ir prisijungus, ir neprisijungus. Pirmas mokėjimo piltuvėlio žingsnis:
 * plan_selected → (checkout_login_required → sign_up / login → checkout_resumed) → begin_checkout → purchase.
 */
export function trackPlanSelected(plan: Plan, loggedIn: boolean) {
  gtag('event', 'plan_selected', {
    plan_id: plan.id,
    currency: 'EUR',
    value: plan.amount,
    logged_in: loggedIn,
  })
}

/** Planą pasirinkęs lankytojas neprisijungęs – nukreipiamas prisijungti arba registruotis */
export function trackCheckoutLoginRequired(plan: Plan) {
  gtag('event', 'checkout_login_required', {
    plan_id: plan.id,
  })
}

/** Prisijungus ar užsiregistravus mokėjimas tęsiamas su anksčiau pasirinktu planu */
export function trackCheckoutResumed(plan: Plan) {
  gtag('event', 'checkout_resumed', {
    plan_id: plan.id,
  })
}

/** GA4 standartinis įvykis „begin_checkout" – lankytojas išeina mokėti į Stripe */
export function trackCheckoutStarted(plan: Plan) {
  gtag('event', 'begin_checkout', {
    currency: 'EUR',
    value: plan.amount,
    items: [planItem(plan)],
  })
}

/**
 * GA4 standartinis įvykis „purchase" – GA skydelyje jis pažymėtas kaip pagrindinis (key event),
 * iš jo skaičiuojamos pajamos. `transactionId` – Stripe sesijos ID: pagal jį GA atmeta pasikartojimus.
 * Jei planas nežinomas (pvz. mokėta kitoje kortelėje), pirkimas užfiksuojamas be sumos.
 */
export function trackPurchase(transactionId: string, plan?: Plan) {
  gtag('event', 'purchase', {
    transaction_id: transactionId,
    ...(plan ? { currency: 'EUR', value: plan.amount, items: [planItem(plan)] } : {}),
  })
}

// ==========================================
// ENGAGEMENT EVENTS
// ==========================================
export function trackRuneFavorited(runeName: string) {
  gtag('event', 'rune_favorited', {
    rune_name: runeName,
  })
}

export function trackRuneConverted(text: string) {
  gtag('event', 'rune_converted', {
    text_length: text.length,
  })
}

export function trackLibraryRuneViewed(runeName: string) {
  gtag('event', 'library_rune_viewed', {
    rune_name: runeName,
  })
}

export function trackSignUp() {
  gtag('event', 'sign_up', {
    method: 'email',
  })
}

export function trackLogin() {
  gtag('event', 'login', {
    method: 'email',
  })
}

export function trackShare(contentType: string) {
  gtag('event', 'share', {
    content_type: contentType,
  })
}

/** Paspausta nuoroda į socialinio tinklo paskyrą; `placement` – vieta svetainėje (poraštė, puslapis) */
export function trackSocialClick(network: 'instagram' | 'facebook', placement: string) {
  gtag('event', 'social_click', {
    network,
    placement,
  })
}

/** Iššokantis kvietimas sekti socialinius tinklus: parodytas arba uždarytas nepaspaudus */
export function trackSocialPrompt(action: 'shown' | 'dismissed') {
  gtag('event', 'social_prompt', {
    action,
  })
}

export function trackNotificationToggle(enabled: boolean) {
  gtag('event', 'notification_toggle', {
    enabled,
  })
}

// ==========================================
// AI EVENTS
// ==========================================
export function trackAIInterpretation(divinationType: string) {
  gtag('event', 'ai_interpretation_requested', {
    divination_type: divinationType,
  })
}
