import { describe, expect, it } from 'vitest'
import type { Rune } from '../types/database'
import { getAnswer } from './yesNo'
import { makeTestRunes } from './testRunes'

const rune = (name: string): Rune => ({ ...makeTestRunes(1)[0], name })

describe('getAnswer', () => {
  it('teigiama runa: tiesi – TAIP, apversta – GALBŪT', () => {
    expect(getAnswer(rune('Fehu'), 'upright')).toBe('yes')
    expect(getAnswer(rune('Fehu'), 'reversed')).toBe('maybe')
  })

  it('neigiama runa: tiesi – NE, apversta – GALBŪT', () => {
    expect(getAnswer(rune('Thurisaz'), 'upright')).toBe('no')
    expect(getAnswer(rune('Thurisaz'), 'reversed')).toBe('maybe')
  })

  it('neutrali runa: tiesi – GALBŪT, apversta – NE', () => {
    expect(getAnswer(rune('Ansuz'), 'upright')).toBe('maybe')
    expect(getAnswer(rune('Ansuz'), 'reversed')).toBe('no')
  })
})
