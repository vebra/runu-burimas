import type { PositionLabel } from '../../hooks/useSpread'
import type { Rune } from '../../types/database'
import { randomOrientation, shuffle, type StoredDraw } from '../../utils/drawRunes'

/** Būrimo tipas „divinations" lentelėje ir analitikoje */
export const KUCIOS_TYPE = 'kucios'

export type KuciosPosition = 'leave' | 'carry' | 'await'

export const KUCIOS_POSITIONS: KuciosPosition[] = ['leave', 'carry', 'await']

export const KUCIOS_LABELS: Record<KuciosPosition, PositionLabel> = {
  leave: { label: 'Palik', description: 'Ką verta palikti senuosiuose metuose – runos šešėlinė pusė', emoji: '🍂' },
  carry: { label: 'Pasiimk', description: 'Ką pasiimti su savimi į naujus metus – runos dovana', emoji: '🕯️' },
  await: { label: 'Lauk', description: 'Kas tavęs laukia naujaisiais metais', emoji: '🌟' },
}

/**
 * Ištraukia tris Kūčių runas (tokia pat tvarka kaip `KUCIOS_POSITIONS`). Runos padėtį lemia pozicijos prasmė:
 * „Palik" – apversta runa (jos šešėlinė pusė), todėl traukiama tik iš runų, turinčių apverstą reikšmę;
 * „Pasiimk" – tiesi runa (jos dovana); „Lauk" – padėtis atsitiktinė.
 * Kitaip išeitų beprasmiai patarimai, pvz. „pasiimk su savimi finansinius sunkumus".
 */
export function drawKuciosRunes(runes: Rune[]): StoredDraw[] {
  const leave = shuffle(runes.filter((rune) => rune.reversed_interpretation))[0] ?? shuffle(runes)[0]
  const [carry, ahead] = shuffle(runes.filter((rune) => rune.id !== leave.id))
  return [
    { runeId: leave.id, orientation: leave.reversed_interpretation ? 'reversed' : 'upright' },
    { runeId: carry.id, orientation: 'upright' },
    { runeId: ahead.id, orientation: randomOrientation(ahead) },
  ]
}
