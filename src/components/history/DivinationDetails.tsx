import type { Rune } from '../../types/database'
import { getPositionLabel, getRuneById, type DivinationRecord } from './historyData'
import { RuneStone } from '../common/RuneStone'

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
            <RuneStone symbol={rune.symbol} position={rune.position} reversed={isReversed} width={48} className="mb-1 w-12" />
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
