import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

async function fetchMonthlyCount(userId: string, divinationType: string): Promise<number> {
  const now = new Date()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  const { count, error } = await supabase
    .from('divinations')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .eq('divination_type', divinationType)
    .gte('created_at', monthStart)

  // Nepavykus patikrinti – laikome, kad riba nepasiekta (geriau leisti nei klaidingai užrakinti)
  return error ? 0 : count ?? 0
}

/**
 * Kiek nurodyto tipo būrimų prisijungęs vartotojas atliko šį kalendorinį mėnesį.
 * Naudojama nemokamo plano riboms (pvz. Trijų runų būrimas).
 */
export function useMonthlyDivinationCount(divinationType: string, enabled = true) {
  const { user } = useAuth()
  const userId = user?.id ?? null
  const [result, setResult] = useState<{ userId: string; count: number } | null>(null)

  useEffect(() => {
    if (!userId || !enabled) return
    let cancelled = false
    fetchMonthlyCount(userId, divinationType).then((count) => {
      if (!cancelled) setResult({ userId, count })
    })
    return () => {
      cancelled = true
    }
  }, [userId, divinationType, enabled])

  const current = result && result.userId === userId ? result : null

  return {
    count: current?.count ?? 0,
    loading: enabled && userId !== null && current === null,
  }
}
