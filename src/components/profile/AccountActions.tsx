import { motion } from 'framer-motion'
import { LogOut, AlertTriangle, Trash2 } from 'lucide-react'
import { Button } from '../common/Button'

interface AccountActionsProps {
  onSignOut: () => void
  onRequestDelete: () => void
}

/** Paskyros veiksmai: atsijungimas ir pavojinga zona su paskyros trynimo mygtuku */
export function AccountActions({ onSignOut, onRequestDelete }: AccountActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="space-y-4"
    >
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button onClick={onSignOut} variant="secondary" size="lg" className="w-full rounded-xl">
          <LogOut className="w-5 h-5" />
          Atsijungti
        </Button>
      </motion.div>

      {/* Pavojinga zona */}
      <div className="pt-8 border-t border-gray-800">
        <h3 className="text-red-400 font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Pavojinga zona
        </h3>
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <button
            onClick={onRequestDelete}
            className="w-full py-3 px-4 bg-red-900/20 hover:bg-red-900/40 border border-red-500/30 hover:border-red-500/50 rounded-xl text-red-400 font-medium transition-all flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" />
            Ištrinti paskyrą
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
