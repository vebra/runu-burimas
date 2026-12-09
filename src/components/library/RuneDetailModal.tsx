import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Rune } from '../../types/database'
import { RuneStone } from '../common/RuneStone'
import { RuneShareCard } from '../common/RuneShareCard'

interface RuneDetailModalProps {
  rune: Rune
  canFavorite: boolean
  isFavorite: boolean
  onToggleFavorite: () => void
  onClose: () => void
}

/** Modalinis langas su detalia pasirinktos runos informacija */
export function RuneDetailModal({ rune, canFavorite, isFavorite, onToggleFavorite, onClose }: RuneDetailModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={rune?.name ? `Runa: ${rune.name}` : 'Runos informacija'}
        className="relative bg-gray-900 border border-amber-600/30 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800" style={{ padding: '2rem' }}>
          <div className="flex items-center gap-4">
            <RuneStone symbol={rune.symbol} position={rune.position} width={72} className="w-16 sm:w-18" />
            <h2 className="text-2xl font-cinzel font-bold text-white">
              {rune.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Uždaryti"
            className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Reikšmė */}
          <div>
            <p className="text-gray-400 text-base" style={{ marginBottom: '0.75rem' }}>Reikšmė</p>
            <p className="text-white text-lg">{rune.meaning}</p>
          </div>

          {/* Interpretacija */}
          <div className="bg-gray-800/50 border-2 border-amber-600/30 rounded-xl shadow-lg" style={{ padding: '1.5rem', boxShadow: '0 0 25px rgba(217, 119, 6, 0.2)' }}>
            <p className="text-amber-400 text-base font-medium" style={{ marginBottom: '1rem' }}>Interpretacija</p>
            <p className="text-gray-300 text-base leading-relaxed">{rune.interpretation}</p>
          </div>

          {/* Apversta interpretacija */}
          {rune.reversed_interpretation && (
            <div className="bg-gray-800/50 border-2 border-red-600/30 rounded-xl shadow-lg" style={{ padding: '1.5rem', boxShadow: '0 0 25px rgba(220, 38, 38, 0.2)' }}>
              <p className="text-red-400 text-base font-medium" style={{ marginBottom: '1rem' }}>Apversta interpretacija</p>
              <p className="text-gray-300 text-base leading-relaxed">{rune.reversed_interpretation}</p>
            </div>
          )}

          {/* Raktažodžiai */}
          <div>
            <p className="text-gray-400 text-base" style={{ marginBottom: '1rem' }}>Raktažodžiai</p>
            <div className="flex flex-wrap gap-3">
              {rune.keywords.map((keyword, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-purple-800/30 text-amber-300 text-base rounded-full border-2 border-amber-600/30 shadow-lg"
                  style={{ boxShadow: '0 0 15px rgba(217, 119, 6, 0.15)' }}
                >
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          {/* Elementas ir Aett */}
          <div className="grid grid-cols-2 gap-4">
            {rune.element && (
              <div className="bg-gray-800/30 rounded-lg" style={{ padding: '1rem' }}>
                <p className="text-gray-500 text-sm" style={{ marginBottom: '0.5rem' }}>Elementas</p>
                <p className="text-white text-base">{rune.element}</p>
              </div>
            )}
            {rune.aett && (
              <div className="bg-gray-800/30 rounded-lg" style={{ padding: '1rem' }}>
                <p className="text-gray-500 text-sm" style={{ marginBottom: '0.5rem' }}>Aett</p>
                <p className="text-white text-base">{rune.aett}</p>
              </div>
            )}
          </div>

          <RuneShareCard rune={rune} source="library" compact />

          {/* Mėgstamų mygtukas */}
          {canFavorite && (
            <button
              onClick={onToggleFavorite}
              className={`w-full py-4 rounded-lg font-medium text-base transition-colors shadow-lg ${
                isFavorite
                  ? 'bg-amber-500/20 text-amber-300 border-2 border-amber-500/50'
                  : 'bg-gray-800 text-gray-300 border-2 border-gray-700 hover:border-amber-600/30'
              }`}
              style={{ boxShadow: isFavorite ? '0 0 20px rgba(217, 119, 6, 0.3)' : 'none' }}
            >
              {isFavorite ? '❤️ Pašalinti iš mėgstamų' : '🤍 Pridėti į mėgstamas'}
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
