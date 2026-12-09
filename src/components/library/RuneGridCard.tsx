import { motion, AnimatePresence } from 'framer-motion'
import type { Rune } from '../../types/database'
import { RuneStone } from '../common/RuneStone'

interface RuneGridCardProps {
  rune: Rune
  index: number
  isRevealed: boolean
  onReveal: () => void
  onSelect: () => void
}

/** Viena runų tinklelio kortelė – neatverstas akmuo arba akmuo su runa ir pavadinimu */
export function RuneGridCard({ rune, index, isRevealed, onReveal, onSelect }: RuneGridCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className="flex flex-col items-center"
    >
      <AnimatePresence mode="wait">
        {!isRevealed ? (
          <motion.button
            key="hidden"
            initial={{ rotateY: 0 }}
            exit={{ rotateY: 90 }}
            onClick={onReveal}
            className="w-24 h-36 sm:w-28 sm:h-44 bg-linear-to-br from-gray-800 via-purple-950/30 to-gray-900 border-2 border-amber-600/50 rounded-xl flex flex-col items-center justify-center hover:border-amber-500 transition-colors cursor-pointer shadow-lg"
            style={{ boxShadow: '0 0 25px rgba(217, 119, 6, 0.2)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RuneStone position={rune.position} width={80} className="w-16 sm:w-20" />
          </motion.button>
        ) : (
          <motion.button
            key="revealed"
            initial={{ rotateY: -90 }}
            animate={{ rotateY: 0 }}
            onClick={onSelect}
            className="w-24 h-36 sm:w-28 sm:h-44 bg-linear-to-br from-gray-800 via-purple-950/30 to-gray-900 border-2 border-amber-600/30 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-amber-500/50 transition-colors shadow-lg"
            style={{ boxShadow: '0 0 25px rgba(217, 119, 6, 0.2)' }}
            whileHover={{ scale: 1.05 }}
          >
            <RuneStone symbol={rune.symbol} position={rune.position} width={80} className="w-16 sm:w-20" />
            <span className="text-white font-cinzel text-sm sm:text-base mt-1.5">
              {rune.name}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
