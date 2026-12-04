import { motion } from 'framer-motion'
import { Bell, BellOff } from 'lucide-react'

interface NotificationSettingsProps {
  enabled: boolean
  permission: NotificationPermission
  onToggle: () => Promise<boolean>
}

/** Pranešimų nustatymai: kasdienės runos priminimo jungiklis */
export function NotificationSettings({ enabled, permission, onToggle }: NotificationSettingsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.27 }}
      className="bg-gray-800/50 border border-purple-500/30 rounded-xl"
      style={{ padding: '1.5rem', marginBottom: '57px' }}
    >
      <h3 className="text-lg font-cinzel font-semibold text-white flex items-center gap-2" style={{ marginBottom: '1rem' }}>
        <Bell className="w-5 h-5 text-amber-400" />
        Pranešimai
      </h3>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-300 text-sm">Kasdienės runos priminimas</p>
          <p className="text-gray-500 text-xs mt-1">
            {permission === 'denied'
              ? 'Pranešimai užblokuoti naršyklėje'
              : 'Kiekvieną dieną 9:00 priminsime traukti runą'}
          </p>
        </div>
        <button
          onClick={onToggle}
          disabled={permission === 'denied'}
          className={`relative w-14 h-8 rounded-full transition-all duration-300 ${
            enabled && permission !== 'denied'
              ? 'bg-amber-500'
              : 'bg-gray-700'
          } ${permission === 'denied' ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <div
            className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md transition-transform duration-300 flex items-center justify-center ${
              enabled && permission !== 'denied' ? 'translate-x-7' : 'translate-x-1'
            }`}
          >
            {enabled && permission !== 'denied' ? (
              <Bell className="w-3.5 h-3.5 text-amber-500" />
            ) : (
              <BellOff className="w-3.5 h-3.5 text-gray-400" />
            )}
          </div>
        </button>
      </div>
    </motion.div>
  )
}
