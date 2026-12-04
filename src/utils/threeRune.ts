import type { Rune } from '../types/database'

export type ThreeRunePosition = 'past' | 'present' | 'future'

export interface ThreeRuneDraw {
  rune: Rune
  orientation: 'upright' | 'reversed'
  revealed: boolean
  position: ThreeRunePosition
}

export const THREE_RUNE_POSITIONS: ThreeRunePosition[] = ['past', 'present', 'future']

export const THREE_RUNE_LABELS: Record<ThreeRunePosition, { label: string; description: string }> = {
  past: { label: 'Praeitis', description: 'Kas įtakojo dabartinę situaciją' },
  present: { label: 'Dabartis', description: 'Dabartinė situacija ir iššūkiai' },
  future: { label: 'Ateitis', description: 'Galimas rezultatas ir patarimai' },
}

/** Runos interpretacija pagal jos padėtį (tiesi / apversta) */
export function interpretationOf(draw: Pick<ThreeRuneDraw, 'rune' | 'orientation'>): string {
  return draw.orientation === 'reversed' && draw.rune.reversed_interpretation
    ? draw.rune.reversed_interpretation
    : draw.rune.interpretation
}
