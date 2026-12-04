import { ACTIVE_PLANS, BEST_VALUE_PLAN, formatEur, pricePerMonth } from '../../config/access'

/** Trumpa kainos eilutė „paywall" languose: „Nuo €6.67/mėn mokant už metus arba €9.99 už mėnesį." */
export function PriceFrom() {
  if (!BEST_VALUE_PLAN) return null

  // Mažiausias vienkartinis mokėjimas – lengviausias būdas pradėti
  const entry = [...ACTIVE_PLANS].sort((a, b) => a.amount - b.amount)[0]

  return (
    <>
      Nuo <span className="text-green-400 font-semibold">{formatEur(pricePerMonth(BEST_VALUE_PLAN))}/mėn</span> mokant už{' '}
      {BEST_VALUE_PLAN.periodAcc}
      {entry.id !== BEST_VALUE_PLAN.id && (
        <>
          {' '}arba <span className="text-amber-400 font-semibold">{formatEur(entry.amount)}</span> už {entry.periodAcc}
        </>
      )}
      .
    </>
  )
}
