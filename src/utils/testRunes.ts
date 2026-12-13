import type { Rune } from '../types/database'

/**
 * Bandomosios runos testams. Kas trečia (pozicijos 3, 6, 9...) neturi apverstos reikšmės –
 * kaip simetriškos runos (Isa, Jera ir kt.) tikroje lentelėje.
 */
export function makeTestRunes(count = 24): Rune[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `rune-${i + 1}`,
    name: `Runa${i + 1}`,
    symbol: 'ᚠ',
    sound: 'F',
    meaning: `Reikšmė ${i + 1}`,
    keywords: [],
    interpretation: `Tiesi ${i + 1}`,
    reversed_interpretation: (i + 1) % 3 === 0 ? null : `Apversta ${i + 1}`,
    element: null,
    aett: null,
    position: i + 1,
  }))
}

/** Atsitiktinių skaičių generatorius su pradine reikšme – kad statistiniai testai visada duotų tą patį rezultatą */
export function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
