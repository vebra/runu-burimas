import { motion } from 'framer-motion'
import type { Rune } from '../../../types/database'
import type { RuneCardSizeClasses, RuneOrientation, RuneSparkle } from './runeCardConfig'

interface RuneCardFrontProps {
  rune: Rune
  orientation: RuneOrientation
  sizeClasses: RuneCardSizeClasses
  sparkles: RuneSparkle[]
  isHovered: boolean
  showName: boolean
}

/** Atskleistos runos kortelės priekis: simbolis, pavadinimas, kibirkštys ir kampų dekoracijos. */
export function RuneCardFront({ rune, orientation, sizeClasses, sparkles, isHovered, showName }: RuneCardFrontProps) {
  return (
    <motion.div
      initial={{ rotateY: -90 }}
      animate={{ rotateY: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`
        absolute inset-0 ${sizeClasses.width} ${sizeClasses.height}
        bg-linear-to-br from-gray-800 via-gray-900 to-gray-800
        border-2 rounded-xl
        flex flex-col items-center justify-center
        overflow-hidden
      `}
      style={{
        borderColor: orientation === 'reversed'
          ? 'rgba(239, 68, 68, 0.4)'
          : 'rgba(217, 119, 6, 0.4)',
        boxShadow: orientation === 'reversed'
          ? '0 0 30px rgba(239, 68, 68, 0.3), inset 0 0 20px rgba(239, 68, 68, 0.05)'
          : '0 0 30px rgba(217, 119, 6, 0.3), inset 0 0 20px rgba(217, 119, 6, 0.05)',
      }}
    >
      {/* Inner glow - intensified on reveal */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          background: orientation === 'reversed'
            ? 'radial-gradient(circle at 50% 30%, rgba(239, 68, 68, 0.2) 0%, transparent 60%)'
            : 'radial-gradient(circle at 50% 30%, rgba(217, 119, 6, 0.2) 0%, transparent 60%)',
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Ambient sparkles on revealed card */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={`sparkle-${sparkle.id}`}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: sparkle.size,
            height: sparkle.size,
            background: orientation === 'reversed'
              ? 'rgba(239, 68, 68, 0.8)'
              : 'rgba(251, 191, 36, 0.8)',
            boxShadow: orientation === 'reversed'
              ? '0 0 4px rgba(239, 68, 68, 0.6)'
              : '0 0 4px rgba(251, 191, 36, 0.6)',
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: sparkle.duration,
            delay: sparkle.delay,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      ))}

      {/* Energy aura behind rune */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '70%',
          height: '50%',
          background: orientation === 'reversed'
            ? 'radial-gradient(ellipse, rgba(239, 68, 68, 0.2) 0%, transparent 70%)'
            : 'radial-gradient(ellipse, rgba(251, 191, 36, 0.2) 0%, transparent 70%)',
          filter: 'blur(10px)',
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Rune symbol with dramatic entrance */}
      <motion.span
        className={`${sizeClasses.symbol} relative z-10`}
        style={{
          color: orientation === 'reversed' ? '#f87171' : '#fbbf24',
          transform: orientation === 'reversed' ? 'rotate(180deg)' : 'none',
        }}
        initial={{ scale: 0, opacity: 0, filter: 'blur(10px)' }}
        animate={{
          scale: 1,
          opacity: 1,
          filter: 'blur(0px)',
          textShadow: isHovered
            ? (orientation === 'reversed'
              ? '0 0 30px rgba(239, 68, 68, 0.9), 0 0 60px rgba(239, 68, 68, 0.5)'
              : '0 0 30px rgba(251, 191, 36, 0.9), 0 0 60px rgba(251, 191, 36, 0.5)')
            : (orientation === 'reversed'
              ? '0 0 20px rgba(239, 68, 68, 0.6), 0 0 40px rgba(239, 68, 68, 0.3)'
              : '0 0 20px rgba(251, 191, 36, 0.6), 0 0 40px rgba(251, 191, 36, 0.3)'),
        }}
        transition={{
          scale: { duration: 0.5, ease: 'backOut' },
          opacity: { duration: 0.3 },
          filter: { duration: 0.4 },
          textShadow: { duration: 0.3 },
        }}
      >
        {rune.symbol}
      </motion.span>

      {/* Rune name with slide up animation */}
      {showName && (
        <motion.span
          className={`${sizeClasses.name} font-cinzel text-white mt-2 relative z-10`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          {rune.name}
        </motion.span>
      )}

      {/* Reversed indicator with special effect */}
      {orientation === 'reversed' && (
        <motion.span
          className="text-xs text-red-400 mt-1 relative z-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
        >
          (Apversta)
        </motion.span>
      )}

      {/* Corner decorations with staggered animation */}
      <motion.div
        className="absolute top-2 left-2 w-3 h-3 border-t border-l rounded-tl"
        style={{ borderColor: orientation === 'reversed' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(217, 119, 6, 0.4)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      />
      <motion.div
        className="absolute top-2 right-2 w-3 h-3 border-t border-r rounded-tr"
        style={{ borderColor: orientation === 'reversed' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(217, 119, 6, 0.4)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25 }}
      />
      <motion.div
        className="absolute bottom-2 left-2 w-3 h-3 border-b border-l rounded-bl"
        style={{ borderColor: orientation === 'reversed' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(217, 119, 6, 0.4)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      />
      <motion.div
        className="absolute bottom-2 right-2 w-3 h-3 border-b border-r rounded-br"
        style={{ borderColor: orientation === 'reversed' ? 'rgba(239, 68, 68, 0.4)' : 'rgba(217, 119, 6, 0.4)' }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 }}
      />
    </motion.div>
  )
}
