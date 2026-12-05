import { useState } from 'react'
import { supabase } from '../lib/supabase'

interface RuneData {
  name: string
  symbol: string
  meaning: string
  reversed_meaning?: string
  orientation: 'upright' | 'reversed'
  position: string
}

/**
 * Būrimo tipas, siunčiamas `interpret-runes` funkcijai. Tipams, kurių aprašymo serveryje nėra
 * (pvz. `year_runes`, `kucios`), būrimo esmė nusakoma klausimo tekste.
 */
export type SpreadType = 'daily' | 'three_rune' | 'five_rune' | 'seven_rune' | 'yes_no' | 'celtic_cross' | 'love_reading' | 'year_runes' | 'kucios'

interface UseAIInterpretationReturn {
  interpretation: string | null
  loading: boolean
  error: string | null
  getInterpretation: (runes: RuneData[], spreadType: SpreadType, question?: string) => Promise<void>
  clearInterpretation: () => void
}

export function useAIInterpretation(): UseAIInterpretationReturn {
  const [interpretation, setInterpretation] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getInterpretation = async (
    runes: RuneData[],
    spreadType: SpreadType,
    question?: string
  ) => {
    setLoading(true)
    setError(null)
    setInterpretation(null)

    try {
      const { data: { session } } = await supabase.auth.getSession()

      if (!session) {
        throw new Error('Turite būti prisijungę')
      }

      const response = await supabase.functions.invoke('interpret-runes', {
        body: {
          runes,
          spread_type: spreadType,
          question
        }
      })

      if (response.error) {
        // Techninės serverio klaidos lankytojui nerodomos – tik suprantamas paaiškinimas
        const status = (response.error as { context?: { status?: number } }).context?.status
        throw new Error(
          status === 429
            ? 'Per daug užklausų. Pabandykite po kelių minučių.'
            : 'AI interpretacija šiuo metu nepasiekiama. Pabandykite vėliau.'
        )
      }

      setInterpretation(response.data.interpretation)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Klaida gaunant interpretaciją')
    } finally {
      setLoading(false)
    }
  }

  const clearInterpretation = () => {
    setInterpretation(null)
    setError(null)
  }

  return {
    interpretation,
    loading,
    error,
    getInterpretation,
    clearInterpretation
  }
}
