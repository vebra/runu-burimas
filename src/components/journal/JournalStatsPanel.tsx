import { motion, AnimatePresence } from 'framer-motion'
import { Flame, Star } from 'lucide-react'
import type { JournalStats } from '../../hooks/useJournal'

interface JournalStatsPanelProps {
  stats: JournalStats | null
  showStats: boolean
  isPremium: boolean
}

/** Išskleidžiama dienoraščio statistikos panelė (tik Premium) */
export function JournalStatsPanel({ stats, showStats, isPremium }: JournalStatsPanelProps) {
  return (
    <AnimatePresence>
      {showStats && stats && isPremium && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-gray-800/50 border border-amber-500/20 rounded-xl mt-4 overflow-hidden"
          style={{ padding: '1.25rem' }}
        >
          <h3 className="text-amber-300 font-semibold text-sm mb-3 flex items-center gap-2">
            <Star className="w-4 h-4" />
            Statistika
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Viso įrašų</span>
              <span className="text-white font-semibold">{stats.totalEntries}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Dabartinė serija</span>
              <span className="text-amber-300 font-semibold flex items-center gap-1">
                <Flame className="w-3.5 h-3.5" />
                {stats.currentStreak} d.
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Ilgiausia serija</span>
              <span className="text-white font-semibold">{stats.longestStreak} d.</span>
            </div>
            {stats.topMoods.length > 0 && (
              <div>
                <span className="text-gray-500 text-xs">Dažniausios nuotaikos</span>
                <div className="flex gap-2 mt-1">
                  {stats.topMoods.map(m => (
                    <span key={m.mood} className="text-lg" title={`${m.count}x`}>{m.mood}</span>
                  ))}
                </div>
              </div>
            )}
            {stats.topRunes.length > 0 && (
              <div>
                <span className="text-gray-500 text-xs">Dažniausios runos</span>
                <div className="flex gap-2 mt-1">
                  {stats.topRunes.map(r => (
                    <span key={r.name} className="text-lg text-amber-400" title={`${r.name} (${r.count}x)`}>{r.symbol}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
