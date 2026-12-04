import type { DrawnRune, PositionLabel } from '../../hooks/useSpread'

interface InterpretationCardProps {
  drawn: DrawnRune
  positionLabels: Record<string, PositionLabel>
  accentColor?: string
  borderColor?: string
  glowColor?: string
}

/** Vienos ištrauktos runos interpretacijos kortelė su pozicijos pavadinimu ir aprašymu. */
export function SpreadInterpretationCard({
  drawn,
  positionLabels,
  accentColor = 'text-purple-400',
  borderColor = 'border-purple-500/30',
  glowColor = 'rgba(147, 51, 234, 0.2)',
}: InterpretationCardProps) {
  const label = positionLabels[drawn.position]
  return (
    <div
      className={`bg-gray-800/50 border-2 ${borderColor} rounded-xl shadow-lg`}
      style={{ padding: 'clamp(1rem, 3vw, 1.5rem)', boxShadow: `0 0 25px ${glowColor}` }}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        <span
          className="text-3xl sm:text-4xl text-amber-400"
          style={{
            transform: drawn.orientation === 'reversed' ? 'rotate(180deg)' : 'none',
          }}
        >
          {drawn.rune.symbol}
        </span>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" style={{ marginBottom: '0.5rem' }}>
            <span className={`${accentColor} text-xs sm:text-sm font-semibold`}>
              {label.emoji && `${label.emoji} `}{label.label}
            </span>
            <span className="text-gray-600">&bull;</span>
            <span className="text-white font-cinzel font-bold text-sm sm:text-base">
              {drawn.rune.name}
            </span>
            {drawn.orientation === 'reversed' && (
              <span className="text-xs text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">
                Apversta
              </span>
            )}
          </div>
          <p className="text-gray-500 text-xs" style={{ marginBottom: '0.5rem' }}>
            {label.description}
          </p>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            {drawn.orientation === 'reversed' && drawn.rune.reversed_interpretation
              ? drawn.rune.reversed_interpretation
              : drawn.rune.interpretation}
          </p>
        </div>
      </div>
    </div>
  )
}
