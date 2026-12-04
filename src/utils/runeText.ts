import type { DrawnRune } from '../hooks/useSpread'

/** Grąžina nurodytos pozicijos runos pavadinimą ir interpretaciją (mažosiomis raidėmis, tinkamą įterpti į sakinį). */
export function getRuneText(drawnRunes: DrawnRune[], position: string): { name: string; text: string } {
  const rune = drawnRunes.find(r => r.position === position)
  if (!rune) return { name: '', text: '' }
  const text = rune.orientation === 'reversed' && rune.rune.reversed_interpretation
    ? rune.rune.reversed_interpretation.toLowerCase()
    : rune.rune.interpretation.toLowerCase()
  return { name: rune.rune.name, text }
}
