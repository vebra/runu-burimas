import { motion } from 'framer-motion'
import type { RuneCardSizeClasses } from './runeCardConfig'

interface RuneCardBackProps {
  sizeClasses: RuneCardSizeClasses
  isHovered: boolean
}

/** Neatskleistos runos kortelės nugarėlė su klaustuku ir mistiniu raštu. */
export function RuneCardBack({ sizeClasses, isHovered }: RuneCardBackProps) {
  return (
    <motion.div
      className={`
        absolute inset-0 ${sizeClasses.width} ${sizeClasses.height}
        bg-linear-to-br from-gray-800 via-gray-900 to-gray-800
        border-2 rounded-xl
        flex items-center justify-center
        overflow-hidden
      `}
      style={{
        borderColor: isHovered ? 'rgba(147, 51, 234, 0.7)' : 'rgba(147, 51, 234, 0.4)',
        boxShadow: isHovered
          ? '0 0 40px rgba(147, 51, 234, 0.5), inset 0 0 30px rgba(147, 51, 234, 0.1)'
          : '0 0 25px rgba(147, 51, 234, 0.3)',
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Mystical pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 50%)`,
        }} />
        {/* Rune circle decoration */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="35" fill="none" stroke="rgba(147, 51, 234, 0.3)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="rgba(217, 119, 6, 0.2)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Animated shimmer */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(105deg, transparent 40%, rgba(147, 51, 234, 0.1) 45%, rgba(147, 51, 234, 0.2) 50%, rgba(147, 51, 234, 0.1) 55%, transparent 60%)',
        }}
        animate={{
          x: ['-100%', '200%'],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          repeatDelay: 2,
          ease: 'easeInOut',
        }}
      />

      {/* Question mark */}
      <motion.span
        className="text-5xl text-purple-500/60 font-bold relative z-10"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.6, 0.8, 0.6],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        ?
      </motion.span>

      {/* Corner runes decoration */}
      <span className="absolute top-2 left-2 text-xs text-purple-500/30" aria-hidden="true">ᚠ</span>
      <span className="absolute top-2 right-2 text-xs text-purple-500/30" aria-hidden="true">ᚢ</span>
      <span className="absolute bottom-2 left-2 text-xs text-purple-500/30" aria-hidden="true">ᚦ</span>
      <span className="absolute bottom-2 right-2 text-xs text-purple-500/30" aria-hidden="true">ᚨ</span>
    </motion.div>
  )
}
