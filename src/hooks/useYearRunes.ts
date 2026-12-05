import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { usePremium } from './usePremium'
import { useRunes, useDivinations } from './useRunes'
import { useStoredReading } from './useStoredReading'
import { FREE_LIMITS } from '../config/access'
import { trackDivination } from '../lib/analytics'
import { pickRunes, resolveDraw, type ResolvedDraw, type StoredDraw } from '../utils/drawRunes'
import { MONTHS, YEAR_RUNES_TYPE, monthPosition } from '../components/year/yearRunesData'
import type { RuneSpread } from '../types/database'

const MONTH_COUNT = MONTHS.length
const ALL_MONTHS = MONTHS.map((_, index) => index)
const DRAW_DELAY = 2200

export interface YearMonth {
  index: number
  name: string
  theme: string
  /** Ištraukta runa (nėra, jei mėnuo užrakintas arba dar neištrauktas) */
  draw?: ResolvedDraw
  revealed: boolean
  /** Mėnuo prieinamas tik su Premium */
  locked: boolean
}

/** Paskyroje išsaugotos nurodytų metų runos (naujausias įrašas) */
async function fetchRemoteYear(userId: string, year: number): Promise<{ id: string; runes: StoredDraw[] } | null> {
  const { data, error } = await supabase
    .from('divinations')
    .select('id, runes')
    .eq('user_id', userId)
    .eq('divination_type', YEAR_RUNES_TYPE)
    .order('created_at', { ascending: false })
    .limit(5)
  if (error) throw error

  const rows = (data ?? []) as { id: string; runes: RuneSpread[] }[]
  const row = rows.find((r) => r.runes?.length === MONTH_COUNT && r.runes.every((rune) => rune.position.startsWith(`${year}-`)))
  if (!row) return null

  const sorted = [...row.runes].sort((a, b) => a.position.localeCompare(b.position))
  return { id: row.id, runes: sorted.map((r) => ({ runeId: r.rune_id, orientation: r.orientation })) }
}

/**
 * „12 runų metams": po vieną runą kiekvienam mėnesiui. Runos traukiamos vieną kartą ir lieka visiems metams.
 * Nemokamai ištraukiami tik pirmieji mėnesiai (`FREE_LIMITS.yearRuneMonths`), likę – įsigijus Premium.
 * Pilni metai išsaugomi paskyroje, todėl kitame įrenginyje rodomos tos pačios runos.
 */
export function useYearRunes(year: number) {
  const { isPremium, loading: premiumLoading } = usePremium()
  const { runes, loading: runesLoading } = useRunes()
  const { saveDivination } = useDivinations()
  const { saved, persist, userId } = useStoredReading(YEAR_RUNES_TYPE, String(year))
  const [isDrawing, setIsDrawing] = useState(false)
  const [syncedFor, setSyncedFor] = useState<string | null>(null)

  const syncKey = userId ? `${userId}:${year}` : null
  const drawnCount = saved?.runes.length ?? 0

  const saveToDb = async (draws: StoredDraw[]): Promise<string | null> => {
    if (!userId) return null
    const spread: RuneSpread[] = draws.map((d, index) => ({
      rune_id: d.runeId,
      position: monthPosition(year, index),
      orientation: d.orientation,
    }))
    const result = await saveDivination(userId, YEAR_RUNES_TYPE, spread, `${year} metų runos`)
    return result?.id ?? null
  }

  // Prisijungus: paskyroje jau išsaugoti metai turi pirmenybę; jei jų nėra, o naršyklėje yra pilni – išsaugomi
  useEffect(() => {
    if (!userId || !syncKey || saved?.dbId) return
    let cancelled = false

    const sync = async () => {
      try {
        const remote = await fetchRemoteYear(userId, year)
        if (cancelled) return
        if (remote) {
          persist((current) => ({
            runes: remote.runes,
            revealed: current?.revealed.length ? current.revealed : ALL_MONTHS,
            dbId: remote.id,
          }))
        } else if (saved && saved.runes.length === MONTH_COUNT) {
          const id = await saveToDb(saved.runes)
          if (id && !cancelled) persist((current) => (current ? { ...current, dbId: id } : current))
        }
      } catch {
        // Nepavykus pasiekti paskyros, rodomos naršyklėje išsaugotos runos
      } finally {
        if (!cancelled) setSyncedFor(syncKey)
      }
    }
    sync()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [syncKey])

  /** Ištraukia trūkstamas runas: Premium nariui – iki 12, nemokamai – tik pirmuosius mėnesius */
  const draw = async () => {
    const target = isPremium ? MONTH_COUNT : FREE_LIMITS.yearRuneMonths
    const existing = saved?.runes ?? []
    if (isDrawing || existing.length >= target || runes.length < MONTH_COUNT) return

    setIsDrawing(true)
    await new Promise((resolve) => setTimeout(resolve, DRAW_DELAY))

    const added = pickRunes(runes, target - existing.length, existing.map((d) => d.runeId))
    const next = { runes: [...existing, ...added], revealed: saved?.revealed ?? [] }
    persist(next)
    trackDivination(YEAR_RUNES_TYPE, isPremium)
    setIsDrawing(false)

    if (next.runes.length === MONTH_COUNT && userId) {
      try {
        const id = await saveToDb(next.runes)
        if (id) persist((current) => (current ? { ...current, dbId: id } : current))
      } catch {
        // Neišsaugojus paskyroje, runos lieka naršyklėje – bus bandoma dar kartą kito apsilankymo metu
      }
    }
  }

  const reveal = (index: number) => {
    persist((current) =>
      current && !current.revealed.includes(index) ? { ...current, revealed: [...current.revealed, index] } : current
    )
  }

  const revealAll = () => {
    persist((current) => (current ? { ...current, revealed: current.runes.map((_, index) => index) } : current))
  }

  const months: YearMonth[] = MONTHS.map((month, index) => {
    const locked = !isPremium && index >= FREE_LIMITS.yearRuneMonths
    return {
      index,
      ...month,
      draw: locked ? undefined : resolveDraw(runes, saved?.runes[index]),
      revealed: !locked && !!saved?.revealed.includes(index),
      locked,
    }
  })

  const available = months.filter((month) => month.draw)

  return {
    loading: runesLoading || premiumLoading || (!!syncKey && syncedFor !== syncKey && !saved?.dbId),
    isPremium,
    isDrawing,
    months,
    /** Ar jau ištraukta bent viena runa */
    hasDrawn: drawnCount > 0,
    /** Premium narys dar turi neištrauktų mėnesių (pvz. sausį traukė dar būdamas nemokamame plane) */
    canDrawRest: isPremium && drawnCount > 0 && drawnCount < MONTH_COUNT,
    /** Yra ištrauktų, bet dar neatverstų runų */
    hasHidden: available.some((month) => !month.revealed),
    /** Visi 12 mėnesių ištraukti ir atversti */
    yearRevealed: isPremium && available.length === MONTH_COUNT && available.every((month) => month.revealed),
    draw,
    reveal,
    revealAll,
  }
}
