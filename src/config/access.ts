/**
 * Nemokamo plano ribos ir kainos – vienintelė vieta, kur jos keičiamos.
 * Pakeitus čia, automatiškai atsinaujina visi puslapiai, „paywall" tekstai ir Premium palyginimo lentelė.
 */

export const FREE_LIMITS = {
  /** Taip/Ne klausimai per dieną (ir neprisijungusiems) */
  yesNoPerDay: 1,
  /** Trijų runų būrimai per mėnesį (tik registruotiems) */
  threeRunePerMonth: 1,
  /** Dienoraščio įrašai per mėnesį */
  journalEntriesPerMonth: 1,
  /** Kiek naujausių istorijos įrašų mato nemokamas vartotojas */
  historyItems: 3,
} as const

/** Būrimai, prieinami tik su Premium (be nemokamų bandymų) */
export const PREMIUM_ONLY_DIVINATIONS = ['five_rune_cross', 'seven_rune_map', 'love_reading', 'celtic_cross'] as const

/** Rodomos kainos. SVARBU: turi sutapti su kainomis Stripe paskyroje. */
export const PRICING = {
  monthly: { label: '€9.99', amount: '9.99' },
  yearly: { label: '€79.99', amount: '79.99', perMonthLabel: '€6.67', savings: '−33%' },
} as const

/** Premium privalumai – naudojami „paywall" languose ir kainų kortelėse */
export const PREMIUM_BENEFITS = [
  'Neriboti Taip/Ne ir Trijų runų būrimai',
  '5 Runų Kryžius — situacijos analizė',
  '7 Runų Gyvenimo Žemėlapis',
  'Meilės Būrimas — santykių įžvalgos',
  'Keltų Kryžius — 10 runų būrimas',
  'AI interpretacijos kiekvienam būrimui',
  'Savaitinės, mėnesinės ir metinės horoskopo prognozės',
  'Neribotas dienoraštis ir pilna būrimų istorija',
] as const
