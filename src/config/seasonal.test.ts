import { describe, expect, it } from 'vitest'
import { isKuciosSeason, isYearRunesSeason, kuciosWindow, readingYear } from './seasonal'

describe('kuciosWindow', () => {
  it('iki gruodžio 24 d. būrimas dar neatsivėręs', () => {
    const window = kuciosWindow(new Date(2026, 11, 23, 23, 59))
    expect(window.state).toBe('before')
    expect(window.seasonYear).toBe(2026)
    expect(window.daysLeft).toBe(1)
    expect(window.opensAt).toEqual(new Date(2026, 11, 24))
  })

  it('atviras nuo gruodžio 24 d. 00:00 iki gruodžio 26 d. pabaigos', () => {
    for (const now of [new Date(2026, 11, 24, 0, 0), new Date(2026, 11, 25, 12), new Date(2026, 11, 26, 23, 59)]) {
      const window = kuciosWindow(now)
      expect(window.state, now.toString()).toBe('open')
      expect(window.daysLeft).toBe(0)
      expect(window.seasonYear).toBe(2026)
    }
  })

  it('nuo gruodžio 27 d. užsidaro ir skaičiuoja dienas iki kitų metų Kūčių', () => {
    const window = kuciosWindow(new Date(2026, 11, 27, 0, 0))
    expect(window.state).toBe('after')
    expect(window.opensAt).toEqual(new Date(2027, 11, 24))
    expect(window.daysLeft).toBe(362)
  })

  it('sausį laukia tų pačių metų Kūčių', () => {
    const window = kuciosWindow(new Date(2027, 0, 1, 10))
    expect(window.state).toBe('before')
    expect(window.seasonYear).toBe(2027)
    expect(window.daysLeft).toBe(357)
  })
})

describe('readingYear', () => {
  it('nuo lapkričio 1 d. metų runos traukiamos jau kitiems metams', () => {
    expect(readingYear(new Date(2026, 9, 31, 23, 59))).toBe(2026)
    expect(readingYear(new Date(2026, 10, 1))).toBe(2027)
    expect(readingYear(new Date(2026, 11, 31))).toBe(2027)
    expect(readingYear(new Date(2027, 0, 1))).toBe(2027)
  })
})

describe('sezoniniai kvietimai', () => {
  it('metų runų kvietimas rodomas lapkričio 15 d. – sausio 31 d.', () => {
    expect(isYearRunesSeason(new Date(2026, 10, 14))).toBe(false)
    expect(isYearRunesSeason(new Date(2026, 10, 15))).toBe(true)
    expect(isYearRunesSeason(new Date(2026, 11, 20))).toBe(true)
    expect(isYearRunesSeason(new Date(2027, 0, 31))).toBe(true)
    expect(isYearRunesSeason(new Date(2027, 1, 1))).toBe(false)
  })

  it('Kūčių kvietimas rodomas gruodžio 1–26 d.', () => {
    expect(isKuciosSeason(new Date(2026, 10, 30))).toBe(false)
    expect(isKuciosSeason(new Date(2026, 11, 1))).toBe(true)
    expect(isKuciosSeason(new Date(2026, 11, 26))).toBe(true)
    expect(isKuciosSeason(new Date(2026, 11, 27))).toBe(false)
  })
})
