import { type CSSProperties } from 'react'
import { RuneCard } from '../common/RuneCard'
import type { DrawnRune } from '../../hooks/useSpread'
import {
  SEVEN_RUNE_MAP_LABELS,
  SEVEN_RUNE_MAP_OUTER_POSITIONS,
  type SevenRuneMapPosition,
} from './sevenRuneMapData'

interface SevenRuneMapLayoutProps {
  drawnRunes: DrawnRune<SevenRuneMapPosition>[]
  revealedPositions: Set<SevenRuneMapPosition>
  onReveal: (position: SevenRuneMapPosition) => void
}

/** 7 Runų Žemėlapio runų išdėstymas: ratas aplink centrą (desktop) ir stulpelis su tinkleliu (mobile). */
export function SevenRuneMapLayout({ drawnRunes, revealedPositions, onReveal }: SevenRuneMapLayoutProps) {
  return (
    <>
      {/* Circular layout - Desktop */}
      <div className="hidden md:flex justify-center px-4" style={{ marginBottom: '5rem' }}>
        <div className="relative w-175 h-175">
          {drawnRunes.map((drawn) => {
            const position = drawn.position

            let positionStyle: CSSProperties = {}

            if (position === 'self') {
              positionStyle = { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }
            } else {
              const index = SEVEN_RUNE_MAP_OUTER_POSITIONS.indexOf(position)
              const angle = (index * 60) - 90
              const radiusPercent = 34
              const x = Math.cos(angle * Math.PI / 180) * radiusPercent
              const y = Math.sin(angle * Math.PI / 180) * radiusPercent

              positionStyle = {
                top: `calc(50% + ${y}%)`,
                left: `calc(50% + ${x}%)`,
                transform: 'translate(-50%, -50%)',
              }
            }

            const isCenterRune = position === 'self'

            return (
              <div
                key={position}
                className="absolute"
                style={positionStyle}
              >
                <RuneCard
                  rune={drawn.rune}
                  orientation={drawn.orientation}
                  revealed={revealedPositions.has(drawn.position)}
                  onReveal={() => onReveal(drawn.position)}
                  label={`${SEVEN_RUNE_MAP_LABELS[position].emoji} ${SEVEN_RUNE_MAP_LABELS[position].label}`}
                  size={isCenterRune ? 'md' : 'sm'}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Stacked layout - Mobile */}
      <div className="md:hidden flex flex-col items-center gap-3 sm:gap-4 px-2" style={{ marginBottom: '2rem' }}>
        {/* Centras - Tu */}
        {drawnRunes.find(r => r.position === 'self') && (
          <RuneCard
            rune={drawnRunes.find(r => r.position === 'self')!.rune}
            orientation={drawnRunes.find(r => r.position === 'self')!.orientation}
            revealed={revealedPositions.has('self')}
            onReveal={() => onReveal('self')}
            label={`${SEVEN_RUNE_MAP_LABELS.self.emoji} ${SEVEN_RUNE_MAP_LABELS.self.label}`}
            size="md"
          />
        )}
        {/* 6 aplinkinės runos - po 2 eilutėje */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {SEVEN_RUNE_MAP_OUTER_POSITIONS.map((pos) => {
            const drawn = drawnRunes.find(r => r.position === pos)
            if (!drawn) return null
            return (
              <div key={pos} className="flex justify-center">
                <RuneCard
                  rune={drawn.rune}
                  orientation={drawn.orientation}
                  revealed={revealedPositions.has(pos)}
                  onReveal={() => onReveal(pos)}
                  label={`${SEVEN_RUNE_MAP_LABELS[pos].emoji} ${SEVEN_RUNE_MAP_LABELS[pos].label}`}
                  size="sm"
                />
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
