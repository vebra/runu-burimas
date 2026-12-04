import type { PositionLabel } from '../../hooks/useSpread'

export type CelticCrossPosition = 'present' | 'challenge' | 'past' | 'future' | 'above' | 'below' | 'advice' | 'external' | 'hopes' | 'outcome'

/** Keltų Kryžiaus pozicijų pavadinimai ir aprašymai */
export const CELTIC_CROSS_LABELS: Record<CelticCrossPosition, PositionLabel> = {
  present: { label: 'Dabartis', description: 'Situacija dabar', emoji: '🎯' },
  challenge: { label: 'Iššūkis', description: 'Kliūtis ar konfliktas', emoji: '⚔️' },
  past: { label: 'Praeitis', description: 'Įvykiai vedę į dabartį', emoji: '📜' },
  future: { label: 'Ateitis', description: 'Artimiausia ateitis', emoji: '🔮' },
  above: { label: 'Virš', description: 'Geriausias įmanomas rezultatas', emoji: '⭐' },
  below: { label: 'Po', description: 'Pasąmonė, paslėpti veiksniai', emoji: '🌙' },
  advice: { label: 'Patarimas', description: 'Kaip elgtis', emoji: '💡' },
  external: { label: 'Išoriniai veiksniai', description: 'Aplinka, kiti žmonės', emoji: '🌍' },
  hopes: { label: 'Viltys/Baimės', description: 'Vidiniai lūkesčiai', emoji: '💭' },
  outcome: { label: 'Rezultatas', description: 'Galutinis rezultatas', emoji: '🏆' },
}

/** Traukimo eiliškumas */
export const CELTIC_CROSS_POSITIONS: CelticCrossPosition[] = ['present', 'challenge', 'past', 'future', 'above', 'below', 'advice', 'external', 'hopes', 'outcome']

/** „Lazdos“ (dešiniojo stulpelio) pozicijos, rodomos iš viršaus į apačią */
export const CELTIC_CROSS_STAFF_POSITIONS: CelticCrossPosition[] = ['outcome', 'hopes', 'external', 'advice']
