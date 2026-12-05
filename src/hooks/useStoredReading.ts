import { useCallback, useMemo, useReducer } from 'react'
import { useAuth } from './useAuth'
import { loadPeriodData, savePeriodData } from '../utils/freeQuota'
import type { StoredDraw } from '../utils/drawRunes'

/** Vieną kartą per periodą atliekamas būrimas, saugomas naršyklėje */
export interface StoredReading {
  runes: StoredDraw[]
  /** Jau atverstų runų eilės numeriai */
  revealed: number[]
  /** Įrašo ID duomenų bazėje, kai būrimas išsaugotas paskyroje */
  dbId?: string
}

type Updater = (current: StoredReading | null) => StoredReading | null

/**
 * Būrimas, kuris per periodą (pvz. metus) traukiamas tik kartą ir grįžus rodomas tas pats.
 * Saugomas naršyklėje atskirai kiekvienam vartotojui. Prisijungus perimamas dar neprisijungus
 * ištrauktas būrimas – kad po registracijos ar Premium įsigijimo runos nepasikeistų.
 */
export function useStoredReading(name: string, period: string) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [version, bump] = useReducer((n: number) => n + 1, 0)

  const read = useCallback(
    () =>
      loadPeriodData<StoredReading>(`${name}:${userId ?? 'anon'}`, period) ??
      (userId ? loadPeriodData<StoredReading>(`${name}:anon`, period) : null),
    [name, userId, period]
  )

  const saved = useMemo(() => {
    void version // po kiekvieno įrašymo duomenys perskaitomi iš naujo
    return read()
  }, [read, version])

  /** Įrašo naują būseną. Funkcija gauna naujausią išsaugotą būseną – taip vėluojantis įrašymas nenutrina naujesnio. */
  const persist = useCallback(
    (next: StoredReading | Updater) => {
      const value = typeof next === 'function' ? next(read()) : next
      if (!value) return
      savePeriodData(`${name}:${userId ?? 'anon'}`, period, value)
      bump()
    },
    [name, userId, period, read]
  )

  return { saved, persist, userId }
}
