import { Link } from 'react-router-dom'
import { Lock, Crown } from 'lucide-react'
import { FREE_LIMITS } from '../../config/access'
import { pluralLt } from '../../utils/plural'

/** Užrakinta kortelė „Dar N įrašų" – kvietimas įsigyti Premium pilnai istorijai */
export function HistoryLockedCard({ lockedCount }: { lockedCount: number }) {
  return (
    <div
      className="rounded-xl p-6 text-center"
      style={{
        background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.08), rgba(147, 51, 234, 0.08))',
        border: '2px solid rgba(217, 119, 6, 0.3)',
      }}
    >
      <Lock className="mx-auto mb-3 h-8 w-8 text-amber-400" aria-hidden="true" />
      <h3 className="mb-2 font-cinzel text-lg font-bold text-white">
        Dar {lockedCount} {pluralLt(lockedCount, ['įrašas', 'įrašai', 'įrašų'])} jūsų istorijoje
      </h3>
      <p className="mb-4 text-sm text-gray-400">
        Nemokamame plane matomi {FREE_LIMITS.historyItems} naujausi įrašai. Visa būrimų istorija – su Premium.
      </p>
      <Link
        to="/premium"
        className="inline-flex items-center gap-3 rounded-lg bg-linear-to-r from-amber-600 to-amber-500 px-8 py-3 font-semibold text-white transition-colors hover:from-amber-500 hover:to-amber-400"
      >
        <Crown className="h-5 w-5" aria-hidden="true" />
        Gauti Premium
      </Link>
    </div>
  )
}
