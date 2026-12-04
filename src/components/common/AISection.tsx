import { usePremium } from '../../hooks/usePremium'
import { useAIInterpretation, type SpreadType } from '../../hooks/useAIInterpretation'
import { trackAIInterpretation } from '../../lib/analytics'
import { AIInterpretation } from './AIInterpretation'
import { AIPremiumBanner } from './AIPremiumBanner'
import type { Rune } from '../../types/database'

interface AISectionProps {
  runes: { rune: Rune; orientation: 'upright' | 'reversed'; position: string }[]
  spreadType: SpreadType
  question?: string
}

/** AI interpretacija: Premium nariams – mygtukas ir atsakymas, kitiems – kvietimas įsigyti Premium */
export function AISection({ runes, spreadType, question }: AISectionProps) {
  const { isPremium } = usePremium()
  const { interpretation, loading, error, getInterpretation } = useAIInterpretation()

  if (!isPremium) return <AIPremiumBanner />

  const request = () => {
    trackAIInterpretation(spreadType)
    getInterpretation(
      runes.map(({ rune, orientation, position }) => ({
        name: rune.name,
        symbol: rune.symbol,
        meaning: rune.interpretation,
        reversed_meaning: rune.reversed_interpretation || undefined,
        orientation,
        position,
      })),
      spreadType,
      question || undefined
    )
  }

  return (
    <AIInterpretation
      interpretation={interpretation}
      loading={loading}
      error={error}
      onRequestInterpretation={request}
      onRetry={request}
    />
  )
}
