import { createContext, useContext, useEffect, useState, useCallback, createElement } from 'react'
import { supabase } from '../lib/supabase'
import type { User, Session } from '@supabase/supabase-js'
import { IS_PRERENDER } from '../lib/prerender'

interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
}

interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<{ user: User | null; session: Session | null }>
  /** `metadata` – papildomi paskyros duomenys, pvz. prieš registraciją pasirinktas Premium planas */
  signUp: (email: string, password: string, metadata?: Record<string, string>) => Promise<{ user: User | null; session: Session | null }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<void>
  resendConfirmation: (email: string) => Promise<void>
  /** true, kai lankytojas atėjo slaptažodžio atkūrimo nuoroda ir dar turi įvesti naują slaptažodį */
  passwordRecovery: boolean
  /** Išsaugo naują prisijungusio vartotojo slaptažodį */
  updatePassword: (password: string) => Promise<void>
  dismissPasswordRecovery: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

/**
 * Ar puslapis atidarytas slaptažodžio atkūrimo nuoroda (adrese yra `type=recovery`). Nustatoma iškart
 * įkėlus modulį – Supabase prisijungimo duomenis iš adreso netrukus pašalina.
 */
const OPENED_FROM_RECOVERY_LINK =
  !IS_PRERENDER &&
  typeof window !== 'undefined' &&
  [window.location.hash, window.location.search].some((part) => /[#?&]type=recovery(&|$)/.test(part))

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [passwordRecovery, setPasswordRecovery] = useState(OPENED_FROM_RECOVERY_LINK)
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    // Statiniame HTML rodomas neprisijungusio lankytojo vaizdas, o ne krovimosi ženklas
    loading: !IS_PRERENDER,
  })

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthState({
        user: session?.user ?? null,
        session,
        loading: false,
      })
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      // Atkūrimo nuoroda vartotoją prijungia – apie tai, kad dar reikia naujo slaptažodžio, praneša šis įvykis
      if (event === 'PASSWORD_RECOVERY') setPasswordRecovery(true)
      setAuthState({
        user: session?.user ?? null,
        session,
        loading: false,
      })
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    if (error) throw error
    return data
  }, [])

  const signUp = useCallback(async (email: string, password: string, metadata?: Record<string, string>) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      ...(metadata ? { options: { data: metadata } } : {}),
    })
    if (error) throw error
    return data
  }, [])

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  }, [])

  const resetPassword = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) throw error
  }, [])

  const resendConfirmation = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    if (error) throw error
  }, [])

  const updatePassword = useCallback(async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password })
    if (error) throw error
    setPasswordRecovery(false)
  }, [])

  const dismissPasswordRecovery = useCallback(() => setPasswordRecovery(false), [])

  const value: AuthContextValue = {
    ...authState,
    signIn,
    signUp,
    signOut,
    resetPassword,
    resendConfirmation,
    passwordRecovery,
    updatePassword,
    dismissPasswordRecovery,
  }

  return createElement(AuthContext.Provider, { value }, children)
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
