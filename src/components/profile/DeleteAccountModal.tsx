import { motion } from 'framer-motion'
import { AlertTriangle, Trash2 } from 'lucide-react'
import { DELETE_CONFIRM_WORD, type ProfileStats } from './profileData'

interface DeleteAccountModalProps {
  stats: ProfileStats
  favoritesCount: number
  confirmText: string
  deleting: boolean
  onConfirmTextChange: (text: string) => void
  /** Uždaro langą paspaudus foną (įvestas tekstas paliekamas) */
  onClose: () => void
  /** Uždaro langą mygtuku „Atšaukti“ (įvestas tekstas išvalomas) */
  onCancel: () => void
  onConfirm: () => void
}

/** Paskyros ištrynimo patvirtinimo langas */
export function DeleteAccountModal({
  stats,
  favoritesCount,
  confirmText,
  deleting,
  onConfirmTextChange,
  onClose,
  onCancel,
  onConfirm,
}: DeleteAccountModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border border-red-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-2xl font-cinzel font-bold text-white mb-2">
            Ištrinti paskyrą?
          </h2>
          <p className="text-gray-400">
            Šis veiksmas yra <strong className="text-red-400">negrįžtamas</strong>.
            Bus ištrinta:
          </p>
        </div>

        <ul className="text-gray-400 text-sm space-y-2 mb-6">
          <li className="flex items-center gap-2">
            <span className="text-red-400">•</span>
            Visos kasdienės runos ({stats.totalDailyRunes})
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-400">•</span>
            Visi būrimai ({stats.totalDivinations})
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-400">•</span>
            Mėgstamos runos ({favoritesCount})
          </li>
          <li className="flex items-center gap-2">
            <span className="text-red-400">•</span>
            Jūsų paskyra ir el. paštas
          </li>
        </ul>

        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-2">
            Įveskite <strong className="text-red-400">IŠTRINTI</strong> kad patvirtintumėte:
          </label>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => onConfirmTextChange(e.target.value)}
            className="w-full bg-gray-800/50 border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500"
            placeholder="IŠTRINTI"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-xl text-white font-medium transition-colors"
          >
            Atšaukti
          </button>
          <button
            onClick={onConfirm}
            disabled={confirmText !== DELETE_CONFIRM_WORD || deleting}
            className="flex-1 py-3 px-4 bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 disabled:cursor-not-allowed border border-red-500 rounded-xl text-white font-medium transition-colors flex items-center justify-center gap-2"
          >
            {deleting ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Trash2 className="w-5 h-5" />
                </motion.div>
                Trinama...
              </>
            ) : (
              <>
                <Trash2 className="w-5 h-5" />
                Ištrinti viską
              </>
            )}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
