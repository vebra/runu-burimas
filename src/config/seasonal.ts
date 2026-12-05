/**
 * Sezoniniai būrimai: Kūčių būrimo langas ir metai, kuriems traukiamos „12 runų metams".
 */

/** Kūčių būrimas atviras gruodžio 24–26 d. (imtinai) */
export const KUCIOS_DAYS = { first: 24, last: 26 } as const

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Dabartinė data. Kūrimo režime ją galima pakeisti adresu „?data=2026-12-24" –
 * kad sezoninius puslapius būtų galima išbandyti ne gruodį. Svetainėje parametras neveikia.
 */
export function seasonalNow(): Date {
  if (import.meta.env.DEV && typeof window !== 'undefined') {
    const match = /[?&]data=(\d{4})-(\d{2})-(\d{2})/.exec(window.location.search)
    if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12)
  }
  return new Date()
}

export interface KuciosWindow {
  /** 'before' – dar neatsivėrė, 'open' – galima burti, 'after' – šių metų būrimas baigėsi */
  state: 'before' | 'open' | 'after'
  /** Kalendoriniai metai, kurių Kūčios turimos omenyje – pagal juos saugomas būrimas */
  seasonYear: number
  /** Artimiausio atsivėrimo data (kai būrimas atviras – šių metų gruodžio 24 d.) */
  opensAt: Date
  /** Kiek dienų liko iki atsivėrimo (0, kai atviras) */
  daysLeft: number
}

export function kuciosWindow(now: Date = seasonalNow()): KuciosWindow {
  const seasonYear = now.getFullYear()
  const opens = new Date(seasonYear, 11, KUCIOS_DAYS.first)
  const closes = new Date(seasonYear, 11, KUCIOS_DAYS.last + 1)
  const state = now < opens ? 'before' : now < closes ? 'open' : 'after'
  const opensAt = state === 'after' ? new Date(seasonYear + 1, 11, KUCIOS_DAYS.first) : opens
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const daysLeft = state === 'open' ? 0 : Math.round((opensAt.getTime() - today.getTime()) / DAY_MS)
  return { state, seasonYear, opensAt, daysLeft }
}

/**
 * Metai, kuriems traukiamos metų runos ir apie kuriuos kalba Kūčių būrimas:
 * nuo lapkričio 1 d. – jau kiti metai, iki tol – einamieji.
 */
export function readingYear(now: Date = seasonalNow()): number {
  return now.getMonth() >= 10 ? now.getFullYear() + 1 : now.getFullYear()
}

/** Ar pradžios puslapyje rodyti šventinį kvietimą (lapkričio 15 d. – sausio 31 d.) */
export function isYearRunesSeason(now: Date = seasonalNow()): boolean {
  const month = now.getMonth()
  return month === 11 || month === 0 || (month === 10 && now.getDate() >= 15)
}

/** Ar jau metas kviesti į Kūčių būrimą (gruodžio 1–26 d.) */
export function isKuciosSeason(now: Date = seasonalNow()): boolean {
  return now.getMonth() === 11 && now.getDate() <= KUCIOS_DAYS.last
}
