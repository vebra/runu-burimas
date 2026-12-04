import type { PositionLabel } from '../../hooks/useSpread'

export type SevenRuneMapPosition = 'self' | 'foundation' | 'past' | 'future' | 'obstacles' | 'help' | 'outcome'

/** 7 Runų Žemėlapio pozicijų pavadinimai ir aprašymai */
export const SEVEN_RUNE_MAP_LABELS: Record<SevenRuneMapPosition, PositionLabel> = {
  self: { label: 'Tu Centre', description: 'Tavo dabartinė esmė ir vidinė būsena', emoji: '🧘' },
  foundation: { label: 'Pagrindas', description: 'Kas tave laiko ir palaiko', emoji: '🏛️' },
  past: { label: 'Praeitis', description: 'Kas formavo tavo kelią', emoji: '📜' },
  future: { label: 'Ateitis', description: 'Kur veda tavo kelias', emoji: '🌟' },
  obstacles: { label: 'Kliūtys', description: 'Kas reikalauja dėmesio ir augimo', emoji: '⚠️' },
  help: { label: 'Pagalba', description: 'Tavo stiprybės ir palaikymas', emoji: '🤝' },
  outcome: { label: 'Tikslas', description: 'Tavo aukščiausias potencialas', emoji: '🎯' },
}

/** Traukimo eiliškumas */
export const SEVEN_RUNE_MAP_POSITIONS: SevenRuneMapPosition[] = ['self', 'foundation', 'past', 'future', 'obstacles', 'help', 'outcome']

/** Šešios aplinkinės pozicijos (ratu aplink centrinę runą) */
export const SEVEN_RUNE_MAP_OUTER_POSITIONS: SevenRuneMapPosition[] = ['foundation', 'past', 'future', 'obstacles', 'help', 'outcome']
