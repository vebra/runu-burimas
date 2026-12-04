import { motion } from 'framer-motion'
import { Trophy } from 'lucide-react'
import type { ProfileStats } from './profileData'

interface AchievementsSectionProps {
  stats: ProfileStats
  favoritesCount: number
}

/** Pasiekimų blokas: keturi ženkleliai, atrakinami pagal vartotojo statistiką */
export function AchievementsSection({ stats, favoritesCount }: AchievementsSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.25 }}
      className="bg-gray-800/50 border border-purple-500/30 rounded-xl"
      style={{ padding: '1.5rem', marginBottom: '57px' }}
    >
      <h3 className="text-lg font-cinzel font-semibold text-white flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <Trophy className="w-5 h-5 text-amber-400" />
        Pasiekimai
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`${
            stats.totalDailyRunes >= 1
              ? 'bg-amber-900/30 border-amber-500/40'
              : 'bg-gray-900/30 border-gray-700'
          } border-2 rounded-lg p-3 text-center transition-all`}
        >
          <div className="text-3xl mb-1">{stats.totalDailyRunes >= 1 ? '🌟' : '🔒'}</div>
          <div className="text-sm font-semibold text-white">Pirmoji Runa</div>
          <div className="text-xs text-gray-400">Traukti 1 kasdienę runą</div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`${
            stats.currentStreak >= 7
              ? 'bg-amber-900/30 border-amber-500/40'
              : 'bg-gray-900/30 border-gray-700'
          } border-2 rounded-lg p-3 text-center transition-all`}
        >
          <div className="text-3xl mb-1">{stats.currentStreak >= 7 ? '🔥' : '🔒'}</div>
          <div className="text-sm font-semibold text-white">Savaitės Serija</div>
          <div className="text-xs text-gray-400">7 dienų iš eilės</div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`${
            stats.totalDivinations >= 5
              ? 'bg-purple-900/30 border-purple-500/40'
              : 'bg-gray-900/30 border-gray-700'
          } border-2 rounded-lg p-3 text-center transition-all`}
        >
          <div className="text-3xl mb-1">{stats.totalDivinations >= 5 ? '✨' : '🔒'}</div>
          <div className="text-sm font-semibold text-white">Būrėjas</div>
          <div className="text-xs text-gray-400">Atlikti 5 būrimus</div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className={`${
            favoritesCount >= 3
              ? 'bg-pink-900/30 border-pink-500/40'
              : 'bg-gray-900/30 border-gray-700'
          } border-2 rounded-lg p-3 text-center transition-all`}
        >
          <div className="text-3xl mb-1">{favoritesCount >= 3 ? '💖' : '🔒'}</div>
          <div className="text-sm font-semibold text-white">Kolekcionierius</div>
          <div className="text-xs text-gray-400">3 mėgstamos runos</div>
        </motion.div>
      </div>
    </motion.div>
  )
}
