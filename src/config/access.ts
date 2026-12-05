/**
 * Nemokamo plano ribos ir kainos – vienintelė vieta, kur jos keičiamos.
 * Pakeitus čia, automatiškai atsinaujina visi puslapiai, „paywall" tekstai, Premium palyginimo lentelė
 * ir naudojimo sąlygos.
 */

export const FREE_LIMITS = {
  /** Taip/Ne klausimai per kalendorinę savaitę (ir neprisijungusiems) */
  yesNoPerWeek: 1,
  /** Trijų runų būrimai iš viso – vienkartinis išbandymas (tik registruotiems) */
  threeRuneTotal: 1,
  /** Kiek naujausių istorijos įrašų mato nemokamas vartotojas */
  historyItems: 1,
  /** „12 runų metams": kiek pirmųjų mėnesių (nuo sausio) atveriama nemokamai – likę tik su Premium */
  yearRuneMonths: 1,
} as const

/**
 * Kas gali atlikti Kūčių būrimą (atviras tik gruodžio 24–26 d., vienas būrimas per metus):
 * 'everyone' – visi lankytojai, 'registered' – tik registruoti nariai, 'premium' – tik Premium nariai.
 * AI interpretacija visais atvejais lieka tik Premium.
 */
export type KuciosAccess = 'everyone' | 'registered' | 'premium'
export const KUCIOS_ACCESS = 'everyone' as KuciosAccess

/** Būrimai, prieinami tik su Premium (be nemokamų bandymų) */
export const PREMIUM_ONLY_DIVINATIONS = ['five_rune_cross', 'seven_rune_map', 'love_reading', 'celtic_cross'] as const

export type PlanId = 'weekly' | 'monthly' | 'quarterly' | 'semiannual' | 'yearly'

export interface Plan {
  id: PlanId
  /** Plano pavadinimas, pvz. „Mėnesinis" */
  name: string
  /** Kaina eurais už vieną mokėjimo periodą. SVARBU: turi sutapti su kaina Stripe paskyroje. */
  amount: number
  /** Periodo trukmė mėnesiais – iš jos skaičiuojama kaina per mėnesį */
  months: number
  /** Periodas po kainos: „€12.99 / mėn" */
  period: string
  /** Periodas galininko linksniu: „kas mėnesį", „mokant už mėnesį" */
  periodAcc: string
  /** Stripe kainos ID. Planas be ID svetainėje nerodomas. */
  stripePriceId: string
  /** Pažymimas kaip „Populiariausias" ir parenkamas iš anksto */
  popular?: boolean
}

/**
 * Prenumeratos planai. Kaina ir jos Stripe ID keičiami kartu – kitaip svetainė rodys vieną kainą,
 * o Stripe nuskaičiuos kitą. Keičiant kainą, Stripe paskyroje sukuriama nauja kaina ir čia įrašomas jos ID.
 */
export const PLANS: readonly Plan[] = [
  {
    id: 'weekly',
    name: 'Savaitinis',
    amount: 4.99,
    months: 12 / 52,
    period: 'savaitė',
    periodAcc: 'savaitę',
    stripePriceId: 'price_1UizDGCrkUOUgzqjgR8XlUoL',
  },
  {
    id: 'monthly',
    name: 'Mėnesinis',
    amount: 12.99,
    months: 1,
    period: 'mėn',
    periodAcc: 'mėnesį',
    stripePriceId: 'price_1UizBYCrkUOUgzqj3EabdhWQ',
  },
  {
    id: 'quarterly',
    name: '3 mėnesių',
    amount: 29.99,
    months: 3,
    period: '3 mėn',
    periodAcc: '3 mėnesius',
    stripePriceId: 'price_1UizEJCrkUOUgzqjlMgS611U',
    popular: true,
  },
  {
    id: 'semiannual',
    name: '6 mėnesių',
    amount: 49.99,
    months: 6,
    period: '6 mėn',
    periodAcc: '6 mėnesius',
    stripePriceId: 'price_1UizFHCrkUOUgzqjISkybcxD',
  },
  {
    id: 'yearly',
    name: 'Metinis',
    amount: 79.99,
    months: 12,
    period: 'metai',
    periodAcc: 'metus',
    stripePriceId: 'price_1SxB8UCrkUOUgzqjLVUKgcEs',
  },
]

/** Planai, kuriuos galima nusipirkti (turi Stripe kainos ID) */
export const ACTIVE_PLANS: readonly Plan[] = PLANS.filter((plan) => plan.stripePriceId)

export function formatEur(amount: number): string {
  return `€${amount.toFixed(2)}`
}

/** Plano kaina, perskaičiuota vienam mėnesiui */
export function pricePerMonth(plan: Plan): number {
  return plan.amount / plan.months
}

/** Kiek procentų planas pigesnis už mėnesinį (0, jei nepigesnis arba mėnesinio plano nėra) */
export function planSavingsPercent(plan: Plan): number {
  const monthly = ACTIVE_PLANS.find((p) => p.id === 'monthly')
  if (!monthly || plan.id === 'monthly') return 0
  return Math.max(0, Math.round((1 - pricePerMonth(plan) / monthly.amount) * 100))
}

/**
 * Prenumeratos plano pavadinimas. Planas atpažįstamas pagal Stripe kainos ID, nes serveris į `plan_type`
 * įrašo tik „monthly" arba „yearly" (savaitinis, 3 ir 6 mėn. planai ten taptų „monthly").
 * `plan_type` lieka atsarginis variantas senoms kainoms ir kodu suteiktai narystei.
 */
export function planLabel(subscription: { price_id: string | null; plan_type: string | null }): string {
  const { price_id, plan_type } = subscription
  if (plan_type === 'admin' || plan_type === 'promo') return 'Aktyvavimo kodas'
  const plan = PLANS.find((p) => p.stripePriceId === price_id) ?? PLANS.find((p) => p.id === plan_type)
  return plan?.name ?? 'Premium'
}

/** Planas su mažiausia kaina per mėnesį – naudojamas tekstuose „nuo €X/mėn" */
export const BEST_VALUE_PLAN: Plan | undefined = [...ACTIVE_PLANS].sort((a, b) => pricePerMonth(a) - pricePerMonth(b))[0]

/** Planas, kuris Premium puslapyje parenkamas iš anksto */
export const DEFAULT_PLAN: Plan | undefined = ACTIVE_PLANS.find((plan) => plan.popular) ?? BEST_VALUE_PLAN

/** Premium privalumai – naudojami „paywall" languose ir Premium puslapyje */
export const PREMIUM_BENEFITS = [
  'Neriboti Taip/Ne ir Trijų runų būrimai',
  '5 Runų Kryžius — situacijos analizė',
  '7 Runų Gyvenimo Žemėlapis',
  'Meilės Būrimas — santykių įžvalgos',
  'Keltų Kryžius — 10 runų būrimas',
  '12 runų metams — visų metų prognozė pagal mėnesius',
  'AI interpretacijos kiekvienam būrimui',
  'Savaitinės, mėnesinės ir metinės horoskopo prognozės',
  'Runų dienoraštis ir pilna būrimų istorija',
] as const
