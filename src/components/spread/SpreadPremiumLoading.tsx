import { motion } from 'framer-motion'

interface SpreadPremiumLoadingProps {
  emoji: string
  colorClass: string
}

/** Centruotas pulsuojantis simbolis, rodomas kol tikrinamas Premium statusas. */
export function SpreadPremiumLoading({ emoji, colorClass }: SpreadPremiumLoadingProps) {
  return (
    <div className="min-h-[calc(100svh-4rem)] flex items-center justify-center">
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className={`text-6xl ${colorClass}`}
      >
        {emoji}
      </motion.div>
    </div>
  )
}
