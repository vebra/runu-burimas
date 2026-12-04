import { motion } from 'framer-motion'

interface DrawingAnimationProps {
  count: number
  cardColors: string
  emoji: string
  emojiAnimation?: { rotate?: number | number[]; scale?: number[] }
  emojiClassName?: string
  text: string
  textColor?: string
}

/** Runų traukimo animacija: besisukančios kortos, simbolis virš jų ir pulsuojantis tekstas. */
export function SpreadDrawingAnimation({
  count,
  cardColors,
  emoji,
  emojiAnimation = { rotate: 360, scale: [1, 1.3, 1] },
  emojiClassName = 'absolute -top-12 text-5xl text-amber-400/40',
  text,
  textColor = 'text-amber-300',
}: DrawingAnimationProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col items-center"
    >
      <div className="flex justify-center relative">
        {Array.from({ length: count }, (_, i) => (
          <motion.div
            key={i}
            animate={{
              rotateY: [0, 180, 360],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.1,
            }}
            className={`w-16 h-24 sm:w-24 sm:h-36 bg-linear-to-br ${cardColors} rounded-xl shadow-lg border border-amber-500/30 -ml-3 sm:-ml-4 first:ml-0`}
          />
        ))}
        <motion.div
          animate={emojiAnimation}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className={emojiClassName}
        >
          {emoji}
        </motion.div>
      </div>
      <p className={`${textColor} animate-pulse mt-6 sm:mt-8 text-lg sm:text-2xl font-semibold`}>{text}</p>
    </motion.div>
  )
}
