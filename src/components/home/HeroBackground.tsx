import { motion, useTransform, type MotionValue } from 'framer-motion'
import { Moon, Star } from 'lucide-react'

// Iš anksto apskaičiuotos dalelių pozicijos (be Math.random() renderinimo metu)
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  xOffset: ((i * 31 + 11) % 50) - 25,
  duration: 4 + ((i * 43 + 17) % 40) / 10,
  delay: ((i * 29 + 3) % 50) / 10,
}))

const OUTER_RING = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ']
const INNER_RING = ['ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ']

const FLOATING_RUNES = [
  { rune: 'ᚠ', className: 'top-20 left-10 text-6xl text-amber-500/25', y: -20, rotate: 5, duration: 6, delay: 0 },
  { rune: 'ᛟ', className: 'top-40 right-20 text-5xl text-purple-400/25', y: 20, rotate: -5, duration: 7, delay: 1 },
  { rune: 'ᚱ', className: 'bottom-40 left-20 text-4xl text-amber-400/20', y: -15, rotate: 10, duration: 8, delay: 2 },
  { rune: 'ᛗ', className: 'bottom-20 right-10 text-5xl text-purple-300/20', y: 15, rotate: -8, duration: 5, delay: 0.5 },
]

/** Dekoratyvus „hero" fonas kompiuteriams: aurora, dalelės, runų ratas ir plaukiojančios runos */
export function HeroBackground({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const bgLayer1Y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const bgLayer2Y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const bgLayer3Y = useTransform(scrollYProgress, [0, 1], [0, 50])
  const runeCircleRotate = useTransform(scrollYProgress, [0, 1], [0, 180])
  const runeCircleScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])
  const runeCircleOpacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 0])
  const innerRingRotate = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {/* Aurora */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% 20%, rgba(120, 0, 255, 0.3) 0%, transparent 50%),
              radial-gradient(ellipse 60% 40% at 70% 50%, rgba(0, 255, 200, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse 70% 50% at 30% 70%, rgba(255, 0, 150, 0.2) 0%, transparent 50%)
            `,
          }}
          animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
          transition={{
            rotate: { duration: 120, repeat: Infinity, ease: 'linear' },
            scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
          }}
        />

        <motion.div
          className="absolute w-[150%] h-[150%] top-0 left-0"
          style={{
            background: `
              radial-gradient(ellipse 100% 60% at 20% 30%, rgba(147, 51, 234, 0.25) 0%, transparent 60%),
              radial-gradient(ellipse 80% 50% at 80% 60%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)
            `,
          }}
          animate={{ x: [0, 100, 0, -100, 0], y: [0, -50, 0, 50, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        />

        <motion.div
          className="absolute top-0 left-0 right-0 h-1/2"
          style={{
            background: `
              radial-gradient(ellipse 100% 80% at 50% 0%, rgba(147, 51, 234, 0.3) 0%, transparent 70%),
              radial-gradient(ellipse 80% 60% at 30% 10%, rgba(59, 130, 246, 0.2) 0%, transparent 60%),
              radial-gradient(ellipse 80% 60% at 70% 10%, rgba(16, 185, 129, 0.15) 0%, transparent 60%)
            `,
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Paralakso sluoksniai */}
      <motion.div
        style={{ y: bgLayer1Y }}
        className="absolute inset-0 bg-linear-to-b from-purple-900/40 via-purple-800/20 to-transparent"
      />
      <motion.div style={{ y: bgLayer2Y }} className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl" />
      </motion.div>

      {/* Plaukiojančios dalelės */}
      <div className="absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: p.left,
              top: p.top,
              background: i % 2 === 0 ? 'rgba(251, 191, 36, 0.6)' : 'rgba(167, 139, 250, 0.6)',
              boxShadow: i % 2 === 0 ? '0 0 6px rgba(251, 191, 36, 0.8)' : '0 0 6px rgba(167, 139, 250, 0.8)',
            }}
            animate={{ y: [0, -100, 0], x: [0, p.xOffset, 0], opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Runų ratas – sukasi slenkant */}
      <motion.div
        style={{ rotate: runeCircleRotate, scale: runeCircleScale, opacity: runeCircleOpacity }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="relative w-150 h-150 md:w-200 md:h-200">
          {OUTER_RING.map((rune, i) => (
            <span
              key={rune}
              className="absolute left-1/2 top-1/2 text-3xl md:text-4xl text-amber-500/20"
              style={{ transform: `rotate(${i * 30}deg) translateY(-280px) translateX(-50%)` }}
            >
              {rune}
            </span>
          ))}
          <motion.div style={{ rotate: innerRingRotate }} className="absolute inset-0">
            {INNER_RING.map((rune, i) => (
              <span
                key={rune}
                className="absolute left-1/2 top-1/2 text-2xl md:text-3xl text-purple-400/15"
                style={{ transform: `rotate(${i * 45}deg) translateY(-180px) translateX(-50%)` }}
              >
                {rune}
              </span>
            ))}
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
          </div>
        </div>
      </motion.div>

      {/* Plaukiojančios runos, mėnulis ir žvaigždės */}
      <motion.div style={{ y: bgLayer3Y }} className="absolute inset-0">
        {FLOATING_RUNES.map((f) => (
          <motion.div
            key={f.rune}
            className={`absolute ${f.className}`}
            animate={{ y: [0, f.y, 0], rotate: [0, f.rotate, 0] }}
            transition={{ duration: f.duration, repeat: Infinity, ease: 'easeInOut', delay: f.delay }}
          >
            {f.rune}
          </motion.div>
        ))}

        <motion.div
          className="absolute top-32 right-1/4 hidden lg:block"
          animate={{ scale: [1, 1.05, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Moon className="w-16 h-16 text-amber-200/40" />
        </motion.div>
        <motion.div
          className="absolute top-1/4 left-1/4 hidden lg:block"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Star className="w-8 h-8 text-amber-300/50 fill-amber-300/30" />
        </motion.div>
        <motion.div
          className="absolute top-1/3 right-1/3 hidden lg:block"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <Star className="w-6 h-6 text-purple-300/40 fill-purple-300/20" />
        </motion.div>
      </motion.div>
    </div>
  )
}
