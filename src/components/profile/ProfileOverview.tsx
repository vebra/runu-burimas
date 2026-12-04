import { motion } from 'framer-motion'
import { User, Calendar, Sparkles, Heart } from 'lucide-react'
import type { ProfileStats } from './profileData'

interface ProfileHeaderProps {
  email: string | undefined
}

/** Profilio antraštė: avataras, pavadinimas ir el. paštas */
export function ProfileHeader({ email }: ProfileHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
      style={{ marginBottom: '57px', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
    >
      <div className="w-20 h-20 bg-linear-to-r from-purple-800 via-purple-700 to-violet-600 rounded-full flex items-center justify-center shadow-lg shadow-purple-900/40 border border-amber-600/30">
        <User className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-4xl font-cinzel font-bold text-white">
        Jūsų Profilis
      </h1>
      <p className="text-gray-400">{email}</p>
    </motion.div>
  )
}

interface ProfileStatsGridProps {
  stats: ProfileStats
  favoritesCount: number
}

/** Trys statistikos kortelės: kasdienės runos, būrimai ir mėgstamos runos */
export function ProfileStatsGrid({ stats, favoritesCount }: ProfileStatsGridProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-3 gap-2 sm:gap-4"
      style={{ marginBottom: '57px' }}
    >
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        className="bg-gray-800/50 border border-gray-700 rounded-xl px-2 py-4 sm:p-4 text-center hover:border-amber-500/50 transition-colors"
      >
        <Calendar className="w-6 h-6 text-amber-400 mx-auto mb-2" />
        <div className="text-2xl font-bold text-white">{stats.totalDailyRunes}</div>
        <div className="text-xs text-gray-500">Kasdienės runos</div>
      </motion.div>
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        className="bg-gray-800/50 border border-gray-700 rounded-xl px-2 py-4 sm:p-4 text-center hover:border-purple-500/50 transition-colors"
      >
        <Sparkles className="w-6 h-6 text-purple-400 mx-auto mb-2" />
        <div className="text-2xl font-bold text-white">{stats.totalDivinations}</div>
        <div className="text-xs text-gray-500">Būrimai</div>
      </motion.div>
      <motion.div
        whileHover={{ scale: 1.05, y: -5 }}
        className="bg-gray-800/50 border border-gray-700 rounded-xl px-2 py-4 sm:p-4 text-center hover:border-pink-500/50 transition-colors"
      >
        <Heart className="w-6 h-6 text-pink-400 mx-auto mb-2" />
        <div className="text-2xl font-bold text-white">{favoritesCount}</div>
        <div className="text-xs text-gray-500">Mėgstamos</div>
      </motion.div>
    </motion.div>
  )
}

interface StreakBannerProps {
  currentStreak: number
}

/** Kasdienių runų serijos (dienų iš eilės) kortelė */
export function StreakBanner({ currentStreak }: StreakBannerProps) {
  return (
    <div className="flex justify-center" style={{ marginBottom: '57px' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        transition={{ delay: 0.2 }}
        className="bg-linear-to-r from-amber-900/30 to-orange-900/30 border-2 border-amber-500/40 rounded-xl text-center shadow-lg cursor-pointer"
        style={{ padding: '1.5rem 1.25rem', maxWidth: '360px', boxShadow: '0 0 30px rgba(217, 119, 6, 0.3)' }}
      >
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-5xl mb-3 block"
        >
          🔥
        </motion.span>
        <div className="text-4xl font-bold text-amber-400 mb-2">{currentStreak} dienų</div>
        <div className="text-amber-300/70 text-lg">Kasdienių runų serija!</div>
      </motion.div>
    </div>
  )
}
