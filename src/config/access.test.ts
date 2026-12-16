import { describe, expect, it } from 'vitest'
import {
  ACTIVE_PLANS,
  BEST_VALUE_PLAN,
  DEFAULT_PLAN,
  FREE_LIMITS,
  PLANS,
  PREMIUM_ONLY_DIVINATIONS,
  formatEur,
  planLabel,
  planSavingsPercent,
  pricePerMonth,
} from './access'
import { FREE_PLAN_TEXT } from './freePlanText'
import { pluralLt } from '../utils/plural'
import checkoutSource from '../../supabase/functions/create-checkout/index.ts?raw'

const plan = (id: string) => PLANS.find((p) => p.id === id)!

describe('nemokamo plano ribos', () => {
  it('atitinka sutartas reikšmes', () => {
    // Sargas nuo netyčinio ribų padidinimo. Keičiant ribas sąmoningai – pataisykite šį testą
    // ir Supabase funkcijos chat-support instrukcijas (jose ribos surašytos tekstu).
    expect(FREE_LIMITS).toEqual({
      yesNoPerWeek: 1,
      threeRuneTotal: 1,
      historyItems: 1,
      yearRuneMonths: 1,
    })
  })

  it('išplėstiniai būrimai lieka tik Premium', () => {
    expect([...PREMIUM_ONLY_DIVINATIONS].sort()).toEqual(['celtic_cross', 'five_rune_cross', 'love_reading', 'seven_rune_map'])
  })

  it('ribų tekstai sudaromi iš tų pačių skaičių', () => {
    expect(FREE_PLAN_TEXT.yesNo).toBe('1 klausimas per savaitę')
    expect(FREE_PLAN_TEXT.threeRune).toBe('1 nemokamas būrimas')
    expect(FREE_PLAN_TEXT.history).toBe('matomas 1 naujausias įrašas')
    expect(FREE_PLAN_TEXT.yearRunes).toBe('1 mėnuo (sausis)')
  })
})

describe('pluralLt', () => {
  const forms = ['klausimas', 'klausimai', 'klausimų'] as const

  it('parenka lietuvišką daugiskaitos formą', () => {
    expect(pluralLt(1, forms)).toBe('klausimas')
    expect(pluralLt(2, forms)).toBe('klausimai')
    expect(pluralLt(9, forms)).toBe('klausimai')
    expect(pluralLt(10, forms)).toBe('klausimų')
    expect(pluralLt(11, forms)).toBe('klausimų')
    expect(pluralLt(19, forms)).toBe('klausimų')
    expect(pluralLt(20, forms)).toBe('klausimų')
    expect(pluralLt(21, forms)).toBe('klausimas')
    expect(pluralLt(22, forms)).toBe('klausimai')
    expect(pluralLt(111, forms)).toBe('klausimų')
  })
})

describe('prenumeratos planai', () => {
  it('kiekvienas planas turi kainą, trukmę ir Stripe kainos ID', () => {
    expect(PLANS.length).toBeGreaterThan(0)
    for (const p of PLANS) {
      expect(p.amount, p.id).toBeGreaterThan(0)
      expect(p.months, p.id).toBeGreaterThan(0)
      expect(p.stripePriceId, p.id).toMatch(/^price_[A-Za-z0-9]+$/)
    }
  })

  it('planų ID ir Stripe kainų ID nesikartoja', () => {
    expect(new Set(PLANS.map((p) => p.id)).size).toBe(PLANS.length)
    // Du planai su tuo pačiu Stripe ID reikštų, kad svetainė rodo vieną kainą, o nuskaičiuojama kita
    expect(new Set(PLANS.map((p) => p.stripePriceId)).size).toBe(PLANS.length)
  })

  it('apmokėjimo funkcija leidžia lygiai tas pačias Stripe kainas', () => {
    // create-checkout atmeta kainas, kurių nėra jos sąraše: pridėjus ar pakeitus planą čia,
    // tą patį ID reikia įrašyti funkcijoje ir ją iš naujo įdiegti Supabase – kitaip planas nebus parduodamas
    const allowedInFunction = [...new Set(checkoutSource.match(/price_[A-Za-z0-9]+/g) ?? [])].sort()
    expect(allowedInFunction).toEqual(PLANS.map((p) => p.stripePriceId).sort())
  })

  it('ilgesnis planas per mėnesį kainuoja mažiau', () => {
    const order = ['weekly', 'monthly', 'quarterly', 'semiannual', 'yearly'].map((id) => pricePerMonth(plan(id)))
    for (let i = 1; i < order.length; i++) expect(order[i]).toBeLessThan(order[i - 1])
  })

  it('pricePerMonth dalija kainą iš periodo mėnesių', () => {
    expect(pricePerMonth(plan('monthly'))).toBe(plan('monthly').amount)
    expect(pricePerMonth(plan('quarterly'))).toBeCloseTo(plan('quarterly').amount / 3, 10)
    expect(pricePerMonth(plan('weekly'))).toBeCloseTo((plan('weekly').amount * 52) / 12, 10)
  })

  it('planSavingsPercent lygina su mėnesiniu planu', () => {
    expect(planSavingsPercent(plan('monthly'))).toBe(0)
    // Savaitinis per mėnesį brangesnis už mėnesinį – „sutaupymas" negali būti neigiamas
    expect(planSavingsPercent(plan('weekly'))).toBe(0)

    const yearly = plan('yearly')
    expect(planSavingsPercent(yearly)).toBe(Math.round((1 - yearly.amount / 12 / plan('monthly').amount) * 100))
    expect(planSavingsPercent(yearly)).toBeGreaterThan(planSavingsPercent(plan('semiannual')))
    expect(planSavingsPercent(plan('semiannual'))).toBeGreaterThan(planSavingsPercent(plan('quarterly')))
    expect(planSavingsPercent(plan('quarterly'))).toBeGreaterThan(0)
  })

  it('iš anksto parenkamas „Populiariausias", pigiausias per mėnesį – geriausias pasiūlymas', () => {
    expect(ACTIVE_PLANS.filter((p) => p.popular)).toHaveLength(1)
    expect(DEFAULT_PLAN?.popular).toBe(true)
    expect(BEST_VALUE_PLAN).toBeDefined()
    for (const p of ACTIVE_PLANS) expect(pricePerMonth(BEST_VALUE_PLAN!)).toBeLessThanOrEqual(pricePerMonth(p))
  })

  it('formatEur rodo du skaitmenis po kablelio', () => {
    expect(formatEur(4.5)).toBe('€4.50')
    expect(formatEur(79.99)).toBe('€79.99')
  })
})

describe('planLabel', () => {
  it('kodu suteikta narystė', () => {
    expect(planLabel({ price_id: null, plan_type: 'admin' })).toBe('Aktyvavimo kodas')
    expect(planLabel({ price_id: null, plan_type: 'promo' })).toBe('Aktyvavimo kodas')
  })

  it('planą atpažįsta pagal Stripe kainos ID, net jei serveris įrašė „monthly"', () => {
    // Stripe funkcijos į plan_type rašo tik „monthly" arba „yearly" – savaitinis ir 3 mėn. planai ten tampa „monthly"
    expect(planLabel({ price_id: plan('weekly').stripePriceId, plan_type: 'monthly' })).toBe('Savaitinis')
    expect(planLabel({ price_id: plan('quarterly').stripePriceId, plan_type: 'monthly' })).toBe('3 mėnesių')
  })

  it('nežinomai kainai naudoja plan_type, o jei ir jo nėra – „Premium"', () => {
    expect(planLabel({ price_id: 'price_sena', plan_type: 'yearly' })).toBe('Metinis')
    expect(planLabel({ price_id: null, plan_type: null })).toBe('Premium')
  })
})
