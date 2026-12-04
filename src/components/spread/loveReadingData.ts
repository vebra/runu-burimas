import type { PositionLabel } from '../../hooks/useSpread'

export type LoveReadingPosition = 'you' | 'partner' | 'foundation' | 'challenges' | 'potential'

/** Meilės Būrimo pozicijų pavadinimai ir aprašymai */
export const LOVE_READING_LABELS: Record<LoveReadingPosition, PositionLabel> = {
  you: { label: 'Tu', description: 'Tavo energija santykiuose', emoji: '💜' },
  partner: { label: 'Partneris', description: 'Partnerio energija', emoji: '💙' },
  foundation: { label: 'Pagrindas', description: 'Kas jus jungia', emoji: '💕' },
  challenges: { label: 'Iššūkiai', description: 'Kliūtys santykiuose', emoji: '⚡' },
  potential: { label: 'Potencialas', description: 'Santykių ateitis', emoji: '✨' },
}

/** Traukimo eiliškumas */
export const LOVE_READING_POSITIONS: LoveReadingPosition[] = ['you', 'partner', 'foundation', 'challenges', 'potential']
