import { describe, expect, it } from 'vitest'
import {
  calculateBirthNumber,
  getMonthlyRunePosition,
  getRuneByPosition,
  getWeeklyRunePosition,
  getYearlyRunePosition,
} from './horoscope'
import { makeTestRunes } from './testRunes'

/** Kiekviena diena nuo `from` iki `to` (imtinai), nurodytą valandą */
function* eachDay(from: Date, to: Date, hour = 12): Generator<Date> {
  for (let d = new Date(from.getFullYear(), from.getMonth(), from.getDate(), hour); d <= to; d.setDate(d.getDate() + 1)) {
    yield new Date(d)
  }
}

describe('getWeeklyRunePosition', () => {
  it('2026 m. gruodžio 7–13 d. savaitę runa ta pati, pirmadienį pasikeičia', () => {
    const week = [7, 8, 9, 10, 11, 12, 13].map((day) => getWeeklyRunePosition(1, new Date(2026, 11, day, 15)))
    expect(new Set(week).size).toBe(1)
    expect(getWeeklyRunePosition(1, new Date(2026, 11, 14, 15))).not.toBe(week[0])
  })

  it('keičiasi tik pirmadieniais (2024–2030 m.)', () => {
    let previous: number | null = null
    let changes = 0

    for (const day of eachDay(new Date(2024, 0, 1), new Date(2030, 11, 31))) {
      const position = getWeeklyRunePosition(7, day)
      if (previous !== null && position !== previous) {
        changes++
        // getDay() === 1 – pirmadienis
        expect(day.getDay(), `pasikeitė ${day.toDateString()}`).toBe(1)
      }
      previous = position
    }

    // Per 7 metus – apie 365 savaites; jei runa nesikeistų, testas nieko netikrintų
    expect(changes).toBeGreaterThan(300)
  })

  it('nepriklauso nuo paros laiko', () => {
    const sunday = [new Date(2026, 11, 13, 0, 0, 1), new Date(2026, 11, 13, 12), new Date(2026, 11, 13, 23, 59, 59)]
    const monday = [new Date(2026, 11, 14, 0, 0, 1), new Date(2026, 11, 14, 23, 59, 59)]

    expect(new Set(sunday.map((d) => getWeeklyRunePosition(1, d))).size).toBe(1)
    expect(new Set(monday.map((d) => getWeeklyRunePosition(1, d))).size).toBe(1)
    expect(getWeeklyRunePosition(1, sunday[2])).not.toBe(getWeeklyRunePosition(1, monday[0]))
  })

  it('nesikeičia savaitės viduryje per vasaros laiko keitimą ir Naujuosius metus', () => {
    // 2026-03-29 (sekmadienis) – perėjimas į vasaros laiką; 2026-12-28 – 2027-01-03 savaitė apima Naujuosius
    for (const monday of [new Date(2026, 2, 23), new Date(2026, 9, 19), new Date(2026, 11, 28)]) {
      const positions = Array.from({ length: 7 }, (_, i) =>
        getWeeklyRunePosition(5, new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i, 0, 30))
      )
      expect(new Set(positions).size, monday.toDateString()).toBe(1)
    }
  })
})

describe('runų pozicijos visada 1–24', () => {
  it('savaitinė, mėnesinė ir metinė', () => {
    for (const day of eachDay(new Date(2026, 0, 1), new Date(2027, 11, 31))) {
      for (const birthPos of [1, 12, 24]) {
        for (const position of [
          getWeeklyRunePosition(birthPos, day),
          getMonthlyRunePosition(birthPos, day),
          getYearlyRunePosition(birthPos, day),
        ]) {
          expect(position).toBeGreaterThanOrEqual(1)
          expect(position).toBeLessThanOrEqual(24)
        }
      }
    }
  })

  it('gimimo skaičius', () => {
    for (const day of eachDay(new Date(1940, 0, 1), new Date(1941, 11, 31))) {
      const birthNumber = calculateBirthNumber(day)
      expect(birthNumber).toBeGreaterThanOrEqual(1)
      expect(birthNumber).toBeLessThanOrEqual(24)
    }
  })
})

describe('calculateBirthNumber', () => {
  it('sudeda gimimo datos skaitmenis ir redukuoja iki 1–24', () => {
    // 1+9+9+0+0+5+1+5 = 30 → 3+0 = 3
    expect(calculateBirthNumber(new Date(1990, 4, 15))).toBe(3)
    // 2+0+0+0+0+1+0+1 = 4
    expect(calculateBirthNumber(new Date(2000, 0, 1))).toBe(4)
    // 1+9+8+5+1+2+0+4 = 30 → 3; 1+9+7+8+0+3+0+2 = 30 → 3; 1+9+6+0+0+1+0+3 = 20
    expect(calculateBirthNumber(new Date(1960, 0, 3))).toBe(20)
  })
})

describe('getRuneByPosition', () => {
  it('randa runą pagal poziciją', () => {
    const runes = makeTestRunes()
    expect(getRuneByPosition(runes, 5)?.id).toBe('rune-5')
    expect(getRuneByPosition(runes, 25)).toBeUndefined()
  })
})
