import { motion } from 'framer-motion'
import { RuneStone } from '../common/RuneStone'

/** Centruotas pulsuojantis runų akmuo, rodomas kol tikrinamas Premium statusas. */
export function SpreadPremiumLoading() {
  return (
    <div className="min-h-[calc(100svh-4rem)] flex items-center justify-center" role="status" aria-label="Kraunama">
      <motion.div animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
        <RuneStone width={80} className="w-20" />
      </motion.div>
    </div>
  )
}
