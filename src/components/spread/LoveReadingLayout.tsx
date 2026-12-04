import { type CSSProperties } from 'react'
import { RuneCard } from '../common/RuneCard'
import type { DrawnRune } from '../../hooks/useSpread'
import { LOVE_READING_LABELS, type LoveReadingPosition } from './loveReadingData'

interface LoveReadingLayoutProps {
  drawnRunes: DrawnRune<LoveReadingPosition>[]
  revealedPositions: Set<LoveReadingPosition>
  onReveal: (position: LoveReadingPosition) => void
}

/** Meilės Būrimo runų išdėstymas: širdies forma (desktop) ir stulpelis (mobile). */
export function LoveReadingLayout({ drawnRunes, revealedPositions, onReveal }: LoveReadingLayoutProps) {
  return (
    <>
      {/* Heart-shaped layout - Desktop */}
      <div className="hidden md:flex justify-center px-4" style={{ marginBottom: '5rem' }}>
        <div className="relative w-150 h-150">
          {drawnRunes.map((drawn) => {
            const positionStyles: Record<LoveReadingPosition, CSSProperties> = {
              you: { top: '25%', left: '15%', transform: 'translate(-50%, -50%)' },
              partner: { top: '25%', right: '15%', transform: 'translate(50%, -50%)' },
              foundation: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' },
              challenges: { top: '75%', left: '25%', transform: 'translate(-50%, -50%)' },
              potential: { top: '75%', right: '25%', transform: 'translate(50%, -50%)' },
            }
            return (
              <div key={drawn.position} className="absolute" style={positionStyles[drawn.position]}>
                <RuneCard
                  rune={drawn.rune}
                  orientation={drawn.orientation}
                  revealed={revealedPositions.has(drawn.position)}
                  onReveal={() => onReveal(drawn.position)}
                  label={`${LOVE_READING_LABELS[drawn.position].emoji} ${LOVE_READING_LABELS[drawn.position].label}`}
                  size="sm"
                />
              </div>
            )
          })}

          {/* Decorative heart connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
            <path
              d="M 150 150 Q 300 50 450 150 Q 550 250 300 450 Q 50 250 150 150"
              fill="none"
              stroke="rgba(236, 72, 153, 0.4)"
              strokeWidth="2"
              strokeDasharray="10 5"
            />
          </svg>
        </div>
      </div>

      {/* Heart layout - Mobile (stacked) */}
      <div className="md:hidden flex flex-col items-center gap-3 px-4" style={{ marginBottom: '3rem' }}>
        {drawnRunes.map((drawn) => (
          <RuneCard
            key={drawn.position}
            rune={drawn.rune}
            orientation={drawn.orientation}
            revealed={revealedPositions.has(drawn.position)}
            onReveal={() => onReveal(drawn.position)}
            label={`${LOVE_READING_LABELS[drawn.position].emoji} ${LOVE_READING_LABELS[drawn.position].label}`}
            size="sm"
          />
        ))}
      </div>
    </>
  )
}
