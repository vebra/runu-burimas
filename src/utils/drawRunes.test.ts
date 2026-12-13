import { afterEach, describe, expect, it, vi } from 'vitest'
import { drawDistinct, drawText, pickRunes, randomOrientation, resolveDraw, shuffle } from './drawRunes'
import { makeTestRunes, seededRandom } from './testRunes'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('shuffle', () => {
  it('grąžina tuos pačius elementus ir nekeičia pradinio masyvo', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8]
    const copy = [...items]
    const shuffled = shuffle(items)

    expect(items).toEqual(copy)
    expect([...shuffled].sort((a, b) => a - b)).toEqual(copy)
  })

  it('veikia su tuščiu ir vieno elemento masyvu', () => {
    expect(shuffle([])).toEqual([])
    expect(shuffle(['a'])).toEqual(['a'])
  })

  it('maišo tolygiai: kiekviena iš 24 runų pirmoje vietoje atsiduria vienodai dažnai', () => {
    // Ankstesnis maišymas per sort(() => Math.random() - 0.5) vienas runas pirmoje vietoje
    // rodydavo ~10 % kartų, kitas ~2,5 % (turi būti 4,17 %) – šis testas tokį algoritmą atmestų
    vi.spyOn(Math, 'random').mockImplementation(seededRandom(20261213))
    const runes = makeTestRunes()
    const rounds = 48_000
    const firstPlace = new Map<string, number>()

    for (let i = 0; i < rounds; i++) {
      const id = shuffle(runes)[0].id
      firstPlace.set(id, (firstPlace.get(id) ?? 0) + 1)
    }

    const expected = rounds / runes.length
    expect(firstPlace.size).toBe(runes.length)
    for (const count of firstPlace.values()) {
      expect(count).toBeGreaterThan(expected * 0.85)
      expect(count).toBeLessThan(expected * 1.15)
    }
  })
})

describe('randomOrientation', () => {
  const [reversible, , symmetric] = makeTestRunes()

  it('runa be apverstos reikšmės visada lieka tiesi', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    expect(randomOrientation(symmetric)).toBe('upright')
  })

  it('runa su apversta reikšme gali iškristi abiem padėtimis', () => {
    const random = vi.spyOn(Math, 'random')
    random.mockReturnValue(0.99)
    expect(randomOrientation(reversible)).toBe('reversed')
    random.mockReturnValue(0.01)
    expect(randomOrientation(reversible)).toBe('upright')
  })
})

describe('drawDistinct', () => {
  it('ištraukia prašomą skaičių skirtingų runų', () => {
    const runes = makeTestRunes()
    for (const count of [1, 3, 5, 7, 10, 12]) {
      const drawn = drawDistinct(runes, count)
      expect(drawn).toHaveLength(count)
      expect(new Set(drawn.map((d) => d.rune.id)).size).toBe(count)
    }
  })

  it('niekada neapverčia runos be apverstos reikšmės', () => {
    const runes = makeTestRunes()
    for (let i = 0; i < 500; i++) {
      for (const { rune, orientation } of drawDistinct(runes, 10)) {
        if (!rune.reversed_interpretation) expect(orientation).toBe('upright')
      }
    }
  })

  it('kai runų mažiau nei prašoma, grąžina tiek, kiek yra (neužstringa)', () => {
    expect(drawDistinct(makeTestRunes(2), 10)).toHaveLength(2)
    expect(drawDistinct([], 3)).toEqual([])
  })
})

describe('pickRunes', () => {
  it('praleidžia jau panaudotas runas', () => {
    const runes = makeTestRunes(12)
    const used = runes.slice(0, 9).map((r) => r.id)
    const picked = pickRunes(runes, 3, used)

    expect(picked.map((p) => p.runeId).sort()).toEqual(['rune-10', 'rune-11', 'rune-12'])
  })

  it('grąžina tik runos ID ir padėtį – tiek saugoma naršyklėje', () => {
    const [draw] = pickRunes(makeTestRunes(), 1)
    expect(Object.keys(draw).sort()).toEqual(['orientation', 'runeId'])
  })
})

describe('resolveDraw ir drawText', () => {
  const runes = makeTestRunes()

  it('susieja išsaugotą runą su jos duomenimis', () => {
    expect(resolveDraw(runes, { runeId: 'rune-2', orientation: 'reversed' })).toEqual({
      rune: runes[1],
      orientation: 'reversed',
    })
  })

  it('grąžina undefined, kai runos nebėra arba traukimo nėra', () => {
    expect(resolveDraw(runes, { runeId: 'nėra', orientation: 'upright' })).toBeUndefined()
    expect(resolveDraw(runes, undefined)).toBeUndefined()
  })

  it('parenka tekstą pagal padėtį', () => {
    expect(drawText({ rune: runes[0], orientation: 'upright' })).toBe('Tiesi 1')
    expect(drawText({ rune: runes[0], orientation: 'reversed' })).toBe('Apversta 1')
    // Senesni įrašai galėjo būti išsaugoti „apversti", nors runa apverstos reikšmės neturi
    expect(drawText({ rune: runes[2], orientation: 'reversed' })).toBe('Tiesi 3')
  })
})
