import { motion, AnimatePresence } from 'framer-motion'
import type { RuneOrientation, RuneParticle } from './runeCardConfig'

interface RuneRevealEffectsProps {
  show: boolean
  orientation: RuneOrientation
  particles: RuneParticle[]
}

/** Runos atskleidimo efektai: energijos bangos, dalelių pliūpsnis, blyksnis ir runų ratas. */
export function RuneRevealEffects({ show, orientation, particles }: RuneRevealEffectsProps) {
  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Energy Wave Rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`wave-${i}`}
              className="absolute left-1/2 top-1/2 rounded-full pointer-events-none"
              style={{
                width: 20,
                height: 20,
                marginLeft: -10,
                marginTop: -10,
                border: `2px solid ${orientation === 'reversed' ? 'rgba(239, 68, 68, 0.8)' : 'rgba(251, 191, 36, 0.8)'}`,
                boxShadow: orientation === 'reversed'
                  ? '0 0 20px rgba(239, 68, 68, 0.5), inset 0 0 20px rgba(239, 68, 68, 0.3)'
                  : '0 0 20px rgba(251, 191, 36, 0.5), inset 0 0 20px rgba(251, 191, 36, 0.3)',
              }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 15, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1,
                delay: i * 0.15,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Particle Burst */}
          {particles.map((particle) => (
            <motion.div
              key={`particle-${particle.id}`}
              className="absolute left-1/2 top-1/2 rounded-full pointer-events-none"
              style={{
                width: particle.size,
                height: particle.size,
                marginLeft: -particle.size / 2,
                marginTop: -particle.size / 2,
                background: orientation === 'reversed'
                  ? `radial-gradient(circle, rgba(239, 68, 68, 1) 0%, rgba(239, 68, 68, 0) 70%)`
                  : `radial-gradient(circle, rgba(251, 191, 36, 1) 0%, rgba(251, 191, 36, 0) 70%)`,
                boxShadow: orientation === 'reversed'
                  ? '0 0 6px rgba(239, 68, 68, 0.8)'
                  : '0 0 6px rgba(251, 191, 36, 0.8)',
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
              animate={{
                x: Math.cos((particle.angle * Math.PI) / 180) * particle.distance,
                y: Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
                opacity: 0,
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: 'easeOut',
              }}
            />
          ))}

          {/* Central Flash */}
          <motion.div
            className="absolute left-1/2 top-1/2 rounded-full pointer-events-none"
            style={{
              width: 100,
              height: 100,
              marginLeft: -50,
              marginTop: -50,
              background: orientation === 'reversed'
                ? 'radial-gradient(circle, rgba(239, 68, 68, 0.8) 0%, rgba(239, 68, 68, 0) 70%)'
                : 'radial-gradient(circle, rgba(251, 191, 36, 0.8) 0%, rgba(251, 191, 36, 0) 70%)',
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />

          {/* Mystical Runes Circle */}
          <motion.div
            className="absolute left-1/2 top-1/2 pointer-events-none"
            style={{
              width: 200,
              height: 200,
              marginLeft: -100,
              marginTop: -100,
            }}
            initial={{ rotate: 0, scale: 0, opacity: 0 }}
            animate={{ rotate: 180, scale: 1, opacity: [0, 0.6, 0] }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke={orientation === 'reversed' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(251, 191, 36, 0.5)'}
                strokeWidth="1"
                strokeDasharray="10 5"
              />
              <text
                x="100"
                y="20"
                textAnchor="middle"
                fill={orientation === 'reversed' ? 'rgba(239, 68, 68, 0.6)' : 'rgba(251, 191, 36, 0.6)'}
                fontSize="14"
              >
                ᚠ
              </text>
              <text
                x="180"
                y="105"
                textAnchor="middle"
                fill={orientation === 'reversed' ? 'rgba(239, 68, 68, 0.6)' : 'rgba(251, 191, 36, 0.6)'}
                fontSize="14"
              >
                ᚢ
              </text>
              <text
                x="100"
                y="190"
                textAnchor="middle"
                fill={orientation === 'reversed' ? 'rgba(239, 68, 68, 0.6)' : 'rgba(251, 191, 36, 0.6)'}
                fontSize="14"
              >
                ᚦ
              </text>
              <text
                x="20"
                y="105"
                textAnchor="middle"
                fill={orientation === 'reversed' ? 'rgba(239, 68, 68, 0.6)' : 'rgba(251, 191, 36, 0.6)'}
                fontSize="14"
              >
                ᚨ
              </text>
            </svg>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
