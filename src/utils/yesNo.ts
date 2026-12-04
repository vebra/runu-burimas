import { ThumbsUp, ThumbsDown, Minus } from 'lucide-react'
import type { Rune } from '../types/database'

export type Answer = 'yes' | 'no' | 'maybe'

// Runos, kurios tiesioje padėtyje linksta į „taip"
const POSITIVE_RUNES = ['Fehu', 'Wunjo', 'Gebo', 'Sowilo', 'Tiwaz', 'Berkano', 'Ehwaz', 'Mannaz', 'Dagaz', 'Othala']
// Runos, kurios tiesioje padėtyje linksta į „ne"
const NEGATIVE_RUNES = ['Hagalaz', 'Nauthiz', 'Isa', 'Thurisaz']

export function getAnswer(rune: Rune, orientation: 'upright' | 'reversed'): Answer {
  const isUpright = orientation === 'upright'

  if (POSITIVE_RUNES.includes(rune.name)) return isUpright ? 'yes' : 'maybe'
  if (NEGATIVE_RUNES.includes(rune.name)) return isUpright ? 'no' : 'maybe'
  // Neutralios runos
  return isUpright ? 'maybe' : 'no'
}

export const ANSWER_CONFIG = {
  yes: {
    text: 'TAIP',
    color: 'text-green-400',
    bgColor: 'from-green-900/30 to-emerald-900/30',
    borderColor: 'border-green-500/50',
    icon: ThumbsUp,
    description: 'Runos rodo teigiamą energiją. Atsakymas linksta į TAIP.',
  },
  no: {
    text: 'NE',
    color: 'text-red-400',
    bgColor: 'from-red-900/30 to-rose-900/30',
    borderColor: 'border-red-500/50',
    icon: ThumbsDown,
    description: 'Runos rodo kliūtis ar iššūkius. Atsakymas linksta į NE.',
  },
  maybe: {
    text: 'GALBŪT',
    color: 'text-amber-400',
    bgColor: 'from-amber-900/30 to-yellow-900/30',
    borderColor: 'border-amber-500/50',
    icon: Minus,
    description: 'Situacija neaiški. Gali būti ir taip, ir ne - priklauso nuo tavo veiksmų.',
  },
} as const
