import type { Rune } from '../../types/database'
import { getRuneById, type DailyRuneRecord } from './historyData'
import { RuneStone } from '../common/RuneStone'

/** Kasdienės runos įrašo kortelė su simboliu, reikšme ir orientacija */
export function DailyRuneDetails({ data, allRunes }: { data: DailyRuneRecord; allRunes: Rune[] }) {
  const rune = getRuneById(allRunes, data.rune_id)
  if (!rune) return <p className="text-gray-500 text-sm">Runa nerasta</p>

  const isReversed = data.orientation === 'reversed'

  return (
    <div className={`p-4 rounded-lg border text-center ${
      isReversed
        ? 'bg-red-900/10 border-red-500/20'
        : 'bg-amber-900/10 border-amber-500/20'
    }`}>
      <RuneStone symbol={rune.symbol} position={rune.position} reversed={isReversed} width={72} className="mb-2 w-18" />
      <div className="text-white text-lg font-cinzel font-semibold">{rune.name}</div>
      <div className="text-gray-400 text-sm mt-1">{rune.meaning}</div>
      <div className={`text-xs mt-2 ${isReversed ? 'text-red-400' : 'text-amber-400'}`}>
        {isReversed ? 'Apversta' : 'Tiesi'}
      </div>
    </div>
  )
}
