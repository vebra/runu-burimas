import { RuneCard } from '../common/RuneCard'
import type { DrawnRune } from '../../hooks/useSpread'
import { CELTIC_CROSS_LABELS, CELTIC_CROSS_STAFF_POSITIONS, type CelticCrossPosition } from './celticCrossData'

interface CelticCrossLayoutProps {
  drawnRunes: DrawnRune<CelticCrossPosition>[]
  revealedPositions: Set<CelticCrossPosition>
  onReveal: (position: CelticCrossPosition) => void
}

/** Keltų Kryžiaus runų išdėstymas: kryžius (6 runos) ir šalia esanti „lazda“ (4 runos). */
export function CelticCrossLayout({ drawnRunes, revealedPositions, onReveal }: CelticCrossLayoutProps) {
  return (
    <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start gap-8 lg:gap-16" style={{ marginBottom: '5rem' }}>

      {/* Cross section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'auto auto auto',
        gridTemplateRows: 'auto auto auto auto auto',
        justifyItems: 'center',
        alignItems: 'center',
        gap: '8px',
      }}>
        {/* Row 1: Above */}
        <div style={{ gridColumn: '2', gridRow: '1' }}>
          {drawnRunes.find(r => r.position === 'above') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'above')!.rune}
              orientation={drawnRunes.find(r => r.position === 'above')!.orientation}
              revealed={revealedPositions.has('above')}
              onReveal={() => onReveal('above')}
              label={`${CELTIC_CROSS_LABELS.above.emoji} ${CELTIC_CROSS_LABELS.above.label}`}
              size="sm"
            />
          )}
        </div>

        {/* Row 2: Past */}
        <div style={{ gridColumn: '1', gridRow: '2' }}>
          {drawnRunes.find(r => r.position === 'past') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'past')!.rune}
              orientation={drawnRunes.find(r => r.position === 'past')!.orientation}
              revealed={revealedPositions.has('past')}
              onReveal={() => onReveal('past')}
              label={`${CELTIC_CROSS_LABELS.past.emoji} ${CELTIC_CROSS_LABELS.past.label}`}
              size="sm"
            />
          )}
        </div>

        {/* Row 2: Present (center) */}
        <div style={{ gridColumn: '2', gridRow: '2' }}>
          {drawnRunes.find(r => r.position === 'present') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'present')!.rune}
              orientation={drawnRunes.find(r => r.position === 'present')!.orientation}
              revealed={revealedPositions.has('present')}
              onReveal={() => onReveal('present')}
              label={`${CELTIC_CROSS_LABELS.present.emoji} ${CELTIC_CROSS_LABELS.present.label}`}
              size="sm"
            />
          )}
        </div>

        {/* Row 2: Future */}
        <div style={{ gridColumn: '3', gridRow: '2' }}>
          {drawnRunes.find(r => r.position === 'future') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'future')!.rune}
              orientation={drawnRunes.find(r => r.position === 'future')!.orientation}
              revealed={revealedPositions.has('future')}
              onReveal={() => onReveal('future')}
              label={`${CELTIC_CROSS_LABELS.future.emoji} ${CELTIC_CROSS_LABELS.future.label}`}
              size="sm"
            />
          )}
        </div>

        {/* Row 3: Below */}
        <div style={{ gridColumn: '2', gridRow: '3' }}>
          {drawnRunes.find(r => r.position === 'below') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'below')!.rune}
              orientation={drawnRunes.find(r => r.position === 'below')!.orientation}
              revealed={revealedPositions.has('below')}
              onReveal={() => onReveal('below')}
              label={`${CELTIC_CROSS_LABELS.below.emoji} ${CELTIC_CROSS_LABELS.below.label}`}
              size="sm"
            />
          )}
        </div>

        {/* Row 4: Challenge (below the cross, centered) */}
        <div style={{ gridColumn: '2', gridRow: '4', paddingTop: '4px' }}>
          {drawnRunes.find(r => r.position === 'challenge') && (
            <RuneCard
              rune={drawnRunes.find(r => r.position === 'challenge')!.rune}
              orientation={drawnRunes.find(r => r.position === 'challenge')!.orientation}
              revealed={revealedPositions.has('challenge')}
              onReveal={() => onReveal('challenge')}
              label={`${CELTIC_CROSS_LABELS.challenge.emoji} ${CELTIC_CROSS_LABELS.challenge.label}`}
              size="sm"
            />
          )}
        </div>
      </div>

      {/* Staff section — vertical on desktop, 2x2 grid on mobile */}
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-4">
        {CELTIC_CROSS_STAFF_POSITIONS.map((pos) => {
          const drawn = drawnRunes.find(r => r.position === pos)
          if (!drawn) return null
          return (
            <RuneCard
              key={pos}
              rune={drawn.rune}
              orientation={drawn.orientation}
              revealed={revealedPositions.has(pos)}
              onReveal={() => onReveal(pos)}
              label={`${CELTIC_CROSS_LABELS[pos].emoji} ${CELTIC_CROSS_LABELS[pos].label}`}
              size="sm"
            />
          )
        })}
      </div>
    </div>
  )
}
