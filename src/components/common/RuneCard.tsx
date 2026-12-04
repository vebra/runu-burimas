import { useState, useRef, useEffect, memo } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { Rune } from '../../types/database'
import { generateParticles, generateSparkles, runeCardSizes } from './runeCard/runeCardConfig'
import { RuneRevealEffects } from './runeCard/RuneRevealEffects'
import { RuneCardBack } from './runeCard/RuneCardBack'
import { RuneCardFront } from './runeCard/RuneCardFront'

interface RuneCardProps {
  rune?: Rune
  orientation?: 'upright' | 'reversed'
  revealed: boolean
  onReveal?: () => void
  size?: 'sm' | 'md' | 'lg'
  label?: string
  showName?: boolean
  disabled?: boolean
}

export const RuneCard = memo(function RuneCard({
  rune,
  orientation = 'upright',
  revealed,
  onReveal,
  size = 'md',
  label,
  showName = true,
  disabled = false,
}: RuneCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [showRevealEffects, setShowRevealEffects] = useState(false)
  const [particles] = useState(() => generateParticles(16))
  const [sparkles] = useState(() => generateSparkles(8))
  const wasRevealedRef = useRef(revealed)

  // Track when card gets revealed to trigger effects
  useEffect(() => {
    if (revealed && !wasRevealedRef.current) {
      wasRevealedRef.current = true
      const showTimer = setTimeout(() => setShowRevealEffects(true), 0)
      const hideTimer = setTimeout(() => setShowRevealEffects(false), 1500)
      return () => {
        clearTimeout(showTimer)
        clearTimeout(hideTimer)
      }
    }
    wasRevealedRef.current = revealed
  }, [revealed])

  // Mouse position for 3D tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  // Smooth spring animation for tilt
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipping) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  const handleClick = () => {
    if (revealed || disabled || !onReveal) return
    setIsFlipping(true)
    setTimeout(() => {
      onReveal()
      setIsFlipping(false)
    }, 300)
  }

  const sizeClasses = runeCardSizes[size]

  return (
    <div className="flex flex-col items-center gap-2">
      {label && (
        <motion.span
          className="text-sm text-amber-400 font-medium tracking-wide"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {label}
        </motion.span>
      )}

      <div style={{ perspective: 1000 }} className="relative">
        {/* Reveal Effects Container */}
        <RuneRevealEffects show={showRevealEffects} orientation={orientation} particles={particles} />

        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          role={!revealed && !disabled ? 'button' : undefined}
          aria-label={!revealed ? 'Atskleisti runą' : `${rune?.name} runa${orientation === 'reversed' ? ' (apversta)' : ''}`}
          tabIndex={!revealed && !disabled ? 0 : undefined}
          onKeyDown={(e) => {
            if (!revealed && !disabled && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault()
              handleClick()
            }
          }}
          style={{
            rotateX: revealed ? rotateX : 0,
            rotateY: revealed ? rotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          animate={{
            rotateY: isFlipping ? 90 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`
            relative ${sizeClasses.width} ${sizeClasses.height}
            ${!revealed && !disabled ? 'cursor-pointer' : ''}
          `}
        >
          {/* Card glow effect */}
          <motion.div
            className="absolute -inset-1 rounded-2xl blur-md"
            style={{
              background: revealed
                ? 'linear-gradient(135deg, rgba(217, 119, 6, 0.4), rgba(147, 51, 234, 0.4))'
                : 'linear-gradient(135deg, rgba(147, 51, 234, 0.3), rgba(88, 28, 135, 0.3))',
            }}
            animate={{
              opacity: showRevealEffects ? 1 : (isHovered ? 1 : 0.6),
              scale: showRevealEffects ? 1.1 : (isHovered ? 1.02 : 1),
            }}
            transition={{ duration: 0.3 }}
          />

          {/* Hidden card (back) */}
          {!revealed && <RuneCardBack sizeClasses={sizeClasses} isHovered={isHovered} />}

          {/* Revealed card (front) */}
          {revealed && rune && (
            <RuneCardFront
              rune={rune}
              orientation={orientation}
              sizeClasses={sizeClasses}
              sparkles={sparkles}
              isHovered={isHovered}
              showName={showName}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
})

// Mini rune card for summaries
export function MiniRuneCard({
  rune,
  orientation = 'upright',
}: {
  rune: Rune
  orientation?: 'upright' | 'reversed'
}) {
  return (
    <div
      className="inline-flex items-center gap-2 bg-gray-800/50 border border-amber-500/30 rounded-lg px-3 py-2"
      style={{
        boxShadow: '0 0 15px rgba(217, 119, 6, 0.15)',
      }}
    >
      <span
        className="text-2xl"
        style={{
          color: orientation === 'reversed' ? '#f87171' : '#fbbf24',
          transform: orientation === 'reversed' ? 'rotate(180deg)' : 'none',
        }}
      >
        {rune.symbol}
      </span>
      <div className="flex flex-col">
        <span className="text-white text-sm font-cinzel">{rune.name}</span>
        {orientation === 'reversed' && (
          <span className="text-xs text-red-400">Apversta</span>
        )}
      </div>
    </div>
  )
}
