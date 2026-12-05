import type { Rune } from '../../types/database'
import { monthNameFromPosition } from '../year/yearRunesData'
import { KUCIOS_LABELS, type KuciosPosition } from '../kucios/kuciosData'

/** Išsaugoto būrimo įrašas iš „divinations" lentelės */
export interface DivinationRecord {
  id: string
  divination_type: string
  runes: { rune_id: string; position: string; orientation: string }[]
  question: string | null
  notes: string | null
  created_at: string
}

/** Kasdienės runos įrašas iš „daily_runes" lentelės */
export interface DailyRuneRecord {
  id: string
  rune_id: string
  date: string
  orientation: string
  reflection: string | null
  notes: string | null
  created_at: string
}

/** Vienas istorijos sąrašo elementas – būrimas arba kasdienė runa */
export type HistoryItem =
  | { type: 'divination'; data: DivinationRecord; date: string }
  | { type: 'daily'; data: DailyRuneRecord; date: string }

/** Būrimo tipų pavadinimai ir jaustukai */
export const DIVINATION_LABELS: Record<string, { name: string; emoji: string }> = {
  'three_rune': { name: '3 Runų Būrimas', emoji: '✨' },
  'yes_no': { name: 'Taip/Ne Būrimas', emoji: '🎱' },
  'five_rune_cross': { name: '5 Runų Kryžius', emoji: '✝️' },
  'seven_rune_map': { name: '7 Runų Žemėlapis', emoji: '🗺️' },
  'love_reading': { name: 'Meilės Būrimas', emoji: '💕' },
  'celtic_cross': { name: 'Keltų Kryžius', emoji: '🔮' },
  'year_runes': { name: '12 Runų Metams', emoji: '🗓️' },
  'kucios': { name: 'Kūčių Būrimas', emoji: '🕯️' },
}

/** Pozicijos pavadinimas istorijoje: metų runoms – mėnuo, Kūčių būrimui – „Palik / Pasiimk / Lauk" */
export function getPositionLabel(divinationType: string, position: string): string {
  if (divinationType === 'year_runes') return monthNameFromPosition(position) ?? position
  if (divinationType === 'kucios') return KUCIOS_LABELS[position as KuciosPosition]?.label ?? position
  return position
}

/** Suranda runą pagal jos ID */
export function getRuneById(runes: Rune[], id: string): Rune | undefined {
  return runes.find(r => r.id === id)
}

/** Suformatuoja datą lietuviškai (su valandomis ir minutėmis) */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('lt-LT', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
