import { createContext, createElement, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'
import type { Subscription } from '../types/database'

interface PremiumContextValue {
  isPremium: boolean
  subscription: Subscription | null
  /** true, kol nežinoma, ar vartotojas turi Premium (kraunama sesija arba prenumerata) */
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  createCheckout: (priceId: string) => Promise<string | null>
  openCustomerPortal: () => Promise<string | null>
  activateWithCode: (code: string) => Promise<boolean>
  verifySession: (sessionId: string) => Promise<boolean>
}

const PremiumContext = createContext<PremiumContextValue | null>(null)

/** Kodu suteikta narystė (be Stripe) galioja iki nurodytos datos; Stripe prenumeratos būseną valdo serveris */
function isSubscriptionActive(sub: Subscription | null): boolean {
  if (!sub || sub.status !== 'active') return false
  const grantedByCode = sub.plan_type === 'admin' || sub.plan_type === 'promo'
  if (grantedByCode && sub.current_period_end) {
    return new Date(sub.current_period_end).getTime() > Date.now()
  }
  return true
}

/** Kviečia Supabase Edge funkciją su vartotojo sesija */
async function callFunction(name: string, accessToken: string, body: unknown) {
  const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/${name}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
  return data
}

/** Prenumeratos būsena užkraunama vieną kartą ir dalijamasi tarp visų puslapių */
export function PremiumProvider({ children }: { children: ReactNode }) {
  const { user, session, loading: authLoading } = useAuth()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [checkedFor, setCheckedFor] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const userId = user?.id ?? null
  const accessToken = session?.access_token

  const fetchSubscription = useCallback(async () => {
    if (!userId) {
      setSubscription(null)
      setCheckedFor(null)
      return
    }

    try {
      setError(null)
      const { data, error: fetchError } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle()

      if (fetchError) throw fetchError
      setSubscription(data as Subscription | null)
    } catch (err) {
      setSubscription(null)
      setError(err instanceof Error ? err.message : 'Nepavyko gauti prenumeratos')
    } finally {
      setCheckedFor(userId)
    }
  }, [userId])

  useEffect(() => {
    fetchSubscription()
  }, [fetchSubscription])

  const createCheckout = useCallback(async (priceId: string): Promise<string | null> => {
    if (!accessToken) {
      setError('Neprisijungta')
      return null
    }
    try {
      const data = await callFunction('create-checkout', accessToken, { priceId })
      return data?.url || null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepavyko sukurti užsakymo')
      return null
    }
  }, [accessToken])

  const openCustomerPortal = useCallback(async (): Promise<string | null> => {
    if (!accessToken) {
      setError('Neprisijungta')
      return null
    }
    try {
      const response = await supabase.functions.invoke('create-portal', {})
      if (response.error) throw new Error(response.error.message)
      return response.data?.url || null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepavyko atidaryti prenumeratos valdymo')
      return null
    }
  }, [accessToken])

  /**
   * Aktyvavimo kodas tikrinamas ir narystė suteikiama TIK serveryje
   * (Postgres funkcija redeem_activation_code – žr. supabase/premium_security.sql).
   * Naršyklė pati prenumeratos lentelės nekeičia.
   */
  const activateWithCode = useCallback(async (code: string): Promise<boolean> => {
    if (!userId) {
      setError('Neprisijungta')
      return false
    }
    try {
      const { data, error: rpcError } = await supabase.rpc('redeem_activation_code', { p_code: code })
      if (rpcError) throw rpcError
      if (data !== true) {
        setError('Neteisingas kodas')
        return false
      }
      await fetchSubscription()
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepavyko aktyvuoti')
      return false
    }
  }, [userId, fetchSubscription])

  const verifySession = useCallback(async (sessionId: string): Promise<boolean> => {
    if (!accessToken) {
      setError('Neprisijungta')
      return false
    }
    try {
      const data = await callFunction('verify-session', accessToken, { session_id: sessionId })
      await fetchSubscription()
      return data.success === true
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Nepavyko patvirtinti mokėjimo')
      return false
    }
  }, [accessToken, fetchSubscription])

  const value: PremiumContextValue = {
    isPremium: isSubscriptionActive(subscription),
    subscription,
    loading: authLoading || (userId !== null && checkedFor !== userId),
    error,
    refetch: fetchSubscription,
    createCheckout,
    openCustomerPortal,
    activateWithCode,
    verifySession,
  }

  return createElement(PremiumContext.Provider, { value }, children)
}

export function usePremium(): PremiumContextValue {
  const context = useContext(PremiumContext)
  if (!context) {
    throw new Error('usePremium turi būti naudojamas PremiumProvider viduje')
  }
  return context
}
