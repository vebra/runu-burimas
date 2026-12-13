import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { FREE_LIMITS } from '../config/access'
import {
  LIFETIME,
  addUsage,
  getUsage,
  loadDailyData,
  loadPeriodData,
  localDateKey,
  localWeekKey,
  saveDailyData,
  savePeriodData,
} from './freeQuota'

const STORAGE_KEY = 'rune-app-free-usage'

function memoryStorage() {
  const data = new Map<string, string>()
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
    removeItem: (key: string) => void data.delete(key),
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', memoryStorage())
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('localDateKey', () => {
  it('formatuoja vietinę datą su nuliais', () => {
    expect(localDateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })

  it('naudoja vietinį, ne UTC laiką – diena keičiasi vidurnaktį', () => {
    expect(localDateKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31')
    expect(localDateKey(new Date(2027, 0, 1, 0, 1))).toBe('2027-01-01')
  })
})

describe('localWeekKey', () => {
  it('savaitė prasideda pirmadienį ir baigiasi sekmadienį', () => {
    expect(localWeekKey(new Date(2026, 11, 7))).toBe('W2026-12-07') // pirmadienis
    expect(localWeekKey(new Date(2026, 11, 10))).toBe('W2026-12-07') // ketvirtadienis
    expect(localWeekKey(new Date(2026, 11, 13, 23, 59))).toBe('W2026-12-07') // sekmadienis
    expect(localWeekKey(new Date(2026, 11, 14))).toBe('W2026-12-14') // kitas pirmadienis
  })

  it('savaitė, apimanti Naujuosius metus, turi vieną raktą', () => {
    expect(localWeekKey(new Date(2026, 11, 31))).toBe('W2026-12-28')
    expect(localWeekKey(new Date(2027, 0, 1))).toBe('W2026-12-28')
    expect(localWeekKey(new Date(2027, 0, 4))).toBe('W2027-01-04')
  })
})

describe('naudojimo skaitiklis', () => {
  it('pradžioje lygus nuliui ir didėja po kiekvieno panaudojimo', () => {
    expect(getUsage('yes_no', 'W2026-12-07')).toBe(0)
    expect(addUsage('yes_no', 'W2026-12-07')).toBe(1)
    expect(addUsage('yes_no', 'W2026-12-07')).toBe(2)
    expect(getUsage('yes_no', 'W2026-12-07')).toBe(2)
  })

  it('skirtingų funkcijų skaitikliai nepriklauso vienas nuo kito', () => {
    addUsage('yes_no', 'W2026-12-07')
    expect(getUsage('three_rune:anon', LIFETIME)).toBe(0)
  })

  it('naujam periodui skaitiklis prasideda iš naujo', () => {
    addUsage('yes_no', 'W2026-12-07')
    addUsage('yes_no', 'W2026-12-07')
    expect(getUsage('yes_no', 'W2026-12-14')).toBe(0)
    expect(addUsage('yes_no', 'W2026-12-14')).toBe(1)
  })

  it('vienkartinė riba (LIFETIME) neatsinaujina', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 13))
    addUsage('three_rune:user-1', LIFETIME)

    vi.setSystemTime(new Date(2028, 5, 1))
    expect(getUsage('three_rune:user-1', LIFETIME)).toBe(1)
  })

  it('Taip/Ne riba: išnaudojus savaitės klausimus riba pasiekiama, kitą pirmadienį – vėl laisva', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 9, 10)) // trečiadienis
    for (let i = 0; i < FREE_LIMITS.yesNoPerWeek; i++) addUsage('yes_no', localWeekKey())
    expect(getUsage('yes_no', localWeekKey())).toBeGreaterThanOrEqual(FREE_LIMITS.yesNoPerWeek)

    vi.setSystemTime(new Date(2026, 11, 13, 23, 59)) // sekmadienio vakaras – ta pati savaitė
    expect(getUsage('yes_no', localWeekKey())).toBeGreaterThanOrEqual(FREE_LIMITS.yesNoPerWeek)

    vi.setSystemTime(new Date(2026, 11, 14, 0, 1)) // pirmadienis
    expect(getUsage('yes_no', localWeekKey())).toBe(0)
  })
})

describe('periodo duomenys', () => {
  it('išsaugo ir grąžina to paties periodo duomenis', () => {
    savePeriodData('year_runes:anon', '2027', { runes: ['a', 'b'] })
    expect(loadPeriodData('year_runes:anon', '2027')).toEqual({ runes: ['a', 'b'] })
  })

  it('kito periodo duomenų negrąžina', () => {
    savePeriodData('year_runes:anon', '2027', { runes: ['a'] })
    expect(loadPeriodData('year_runes:anon', '2028')).toBeNull()
  })

  it('dienos duomenys galioja iki vidurnakčio', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(2026, 11, 13, 9))
    saveDailyData('daily_rune', { runeId: 'rune-1', orientation: 'upright' })

    vi.setSystemTime(new Date(2026, 11, 13, 23, 59))
    expect(loadDailyData('daily_rune')).toEqual({ runeId: 'rune-1', orientation: 'upright' })

    vi.setSystemTime(new Date(2026, 11, 14, 0, 1))
    expect(loadDailyData('daily_rune')).toBeNull()
  })
})

describe('kai naršyklės saugykla sugadinta arba nepasiekiama', () => {
  it('sugadintus duomenis laiko tuščiais', () => {
    localStorage.setItem(STORAGE_KEY, '{ne json')
    expect(getUsage('yes_no', 'W2026-12-07')).toBe(0)
    expect(addUsage('yes_no', 'W2026-12-07')).toBe(1)

    localStorage.setItem(STORAGE_KEY, 'null')
    expect(getUsage('yes_no', 'W2026-12-07')).toBe(0)
  })

  it('nemeta klaidos, kai saugykla nepasiekiama (privatus režimas)', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('SecurityError')
      },
      setItem: () => {
        throw new Error('SecurityError')
      },
    })

    expect(getUsage('yes_no', 'W2026-12-07')).toBe(0)
    expect(() => addUsage('yes_no', 'W2026-12-07')).not.toThrow()
    expect(loadPeriodData('year_runes:anon', '2027')).toBeNull()
  })
})
