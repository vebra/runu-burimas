import type { Rune } from '../types/database'

export type Orientation = 'upright' | 'reversed'

/** Ištraukta runa, kokia ji saugoma naršyklėje: tik ID ir padėtis */
export interface StoredDraw {
  runeId: string
  orientation: Orientation
}

/** Ištraukta runa su visais jos duomenimis */
export interface ResolvedDraw {
  rune: Rune
  orientation: Orientation
}

/** Sumaišo masyvo kopiją Fisher–Yates būdu – `sort(() => Math.random() - 0.5)` maišo netolygiai */
export function shuffle<T>(items: readonly T[]): T[] {
  const pool = [...items]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool
}

/** Atsitiktinė padėtis. Runa, neturinti apverstos reikšmės (pvz. Isa, Jera), visada lieka tiesi. */
export function randomOrientation(rune: Rune): Orientation {
  return rune.reversed_interpretation && Math.random() > 0.5 ? 'reversed' : 'upright'
}

/**
 * Atsitiktinai ištraukia `count` skirtingų runų su visais jų duomenimis – bendras traukimas visiems būrimams.
 * Jei runų mažiau nei prašoma, grąžina tiek, kiek yra.
 */
export function drawDistinct(runes: readonly Rune[], count: number): ResolvedDraw[] {
  return shuffle(runes)
    .slice(0, count)
    .map((rune) => ({ rune, orientation: randomOrientation(rune) }))
}

/** Atsitiktinai ištraukia `count` skirtingų runų (be pasikartojimų), praleisdama jau panaudotas */
export function pickRunes(runes: Rune[], count: number, excludeIds: string[] = []): StoredDraw[] {
  return shuffle(runes.filter((rune) => !excludeIds.includes(rune.id)))
    .slice(0, count)
    .map((rune) => ({ runeId: rune.id, orientation: randomOrientation(rune) }))
}

/** Išsaugotą runą susieja su jos duomenimis (undefined, jei tokios runos nebėra) */
export function resolveDraw(runes: Rune[], draw: StoredDraw | undefined): ResolvedDraw | undefined {
  const rune = draw && runes.find((r) => r.id === draw.runeId)
  return rune ? { rune, orientation: draw.orientation } : undefined
}

/** Runos tekstas pagal padėtį: apverstai runai – apverstos reikšmė, jei ji yra */
export function drawText({ rune, orientation }: ResolvedDraw): string {
  return orientation === 'reversed' && rune.reversed_interpretation
    ? rune.reversed_interpretation
    : rune.interpretation
}
