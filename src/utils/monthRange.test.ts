import { describe, expect, it } from 'vitest'
import { monthRange } from './monthRange'

describe('monthRange', () => {
  it('grąžina tikrą paskutinę kiekvieno mėnesio dieną', () => {
    const lastDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    lastDays.forEach((lastDay, i) => {
      const month = String(i + 1).padStart(2, '0')
      expect(monthRange(2026, i + 1)).toEqual({ start: `2026-${month}-01`, end: `2026-${month}-${lastDay}` })
    })
  })

  it('atsižvelgia į keliamuosius metus', () => {
    expect(monthRange(2028, 2).end).toBe('2028-02-29')
    expect(monthRange(2027, 2).end).toBe('2027-02-28')
    // Šimtmečio metai keliamieji tik dalūs iš 400
    expect(monthRange(2100, 2).end).toBe('2100-02-28')
    expect(monthRange(2000, 2).end).toBe('2000-02-29')
  })

  it('pabaigos data visada egzistuoja kalendoriuje', () => {
    // Būtent tokią datą („2026-02-31") duomenų bazė atmesdavo, ir dienoraščio kalendorius likdavo tuščias
    for (let year = 2024; year <= 2030; year++) {
      for (let month = 1; month <= 12; month++) {
        const { end } = monthRange(year, month)
        const [y, m, d] = end.split('-').map(Number)
        const date = new Date(y, m - 1, d)
        expect(date.getMonth(), end).toBe(month - 1)
        expect(date.getDate(), end).toBe(d)
      }
    }
  })
})
