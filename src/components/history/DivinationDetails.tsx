import type { Rune } from '../../types/database'
import { getPositionLabel, getRuneById, type DivinationRecord } from './historyData'

/** Būrimo įrašo runų tinklelis su pozicijomis ir orientacija */
export function DivinationDetails({ data, allRunes }: { data: DivinationRecord; allRunes: Rune[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {data.runes.map((r, i) => {
        const rune = getRuneById(allRunes, r.rune_id)
        if (!rune) return null
        const isReversed = r.orientation === 'reversed'

        return (
          <div
            key={i}
            className={`p-3 rounded-lg border text-center ${
              isReversed
                ? 'bg-red-900/10 border-red-500/20'
                : 'bg-purple-900/10 border-purple-500/20'
            }`}
          >
            <div className="text-xs text-gray-500 mb-1 capitalize">{getPositionLabel(data.divination_type, r.position)}</div>
            <div className={`text-3xl mb-1 ${isReversed ? 'rotate-180 inline-block' : ''}`}>
              {rune.symbol}
            </div>
            <div className="text-white text-sm font-medium">{rune.name}</div>
            <div className={`text-xs mt-1 ${isReversed ? 'text-red-400' : 'text-purple-400'}`}>
              {isReversed ? 'Apversta' : 'Tiesi'}
            </div>
          </div>
        )
      })}
    </div>
  )
}
