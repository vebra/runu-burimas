import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp, MessageCircle, Trash2 } from 'lucide-react'
import type { Rune } from '../../types/database'
import { DivinationDetails } from './DivinationDetails'
import { DailyRuneDetails } from './DailyRuneDetails'
import {
  DIVINATION_LABELS,
  formatDate,
  type DailyRuneRecord,
  type DivinationRecord,
  type HistoryItem,
} from './historyData'

interface HistoryItemCardProps {
  item: HistoryItem
  index: number
  isExpanded: boolean
  isDeleting: boolean
  runes: Rune[]
  onToggle: () => void
  /** Nepaduodama nemokamam planui – duomenų bazė trinti leidžia tik Premium nariams */
  onDelete?: () => void
}

/** Viena išskleidžiama istorijos eilutė su runomis, pastabomis ir trynimo mygtuku */
export function HistoryItemCard({
  item,
  index,
  isExpanded,
  isDeleting,
  runes,
  onToggle,
  onDelete,
}: HistoryItemCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: Math.min(index * 0.03, 0.3) }}
      className={`bg-gray-800/50 border rounded-xl overflow-hidden transition-colors ${
        isExpanded ? 'border-purple-500/40' : 'border-gray-700 hover:border-gray-600'
      }`}
    >
      {/* Header row */}
      <button
        onClick={onToggle}
        className="w-full p-4 md:p-5 flex items-center gap-3 text-left"
      >
        <div className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center text-lg ${
          item.type === 'divination'
            ? 'bg-purple-900/50 border border-purple-500/30'
            : 'bg-amber-900/50 border border-amber-500/30'
        }`}>
          {item.type === 'divination'
            ? (DIVINATION_LABELS[(item.data as DivinationRecord).divination_type]?.emoji || '✨')
            : '📅'
          }
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-medium truncate">
            {item.type === 'divination'
              ? (DIVINATION_LABELS[(item.data as DivinationRecord).divination_type]?.name || (item.data as DivinationRecord).divination_type)
              : 'Kasdienė Runa'
            }
          </div>
          <div className="text-gray-500 text-sm">
            {formatDate(item.date)}
          </div>
          {item.type === 'divination' && (item.data as DivinationRecord).question && (
            <p className="text-gray-400 text-sm truncate mt-1">
              „{(item.data as DivinationRecord).question}"
            </p>
          )}
        </div>
        <div className="shrink-0 text-gray-500">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 md:px-5 pb-4 md:pb-5 border-t border-gray-700/50 pt-4">
              {/* Runes display */}
              {item.type === 'divination' ? (
                <DivinationDetails
                  data={item.data as DivinationRecord}
                  allRunes={runes}
                />
              ) : (
                <DailyRuneDetails
                  data={item.data as DailyRuneRecord}
                  allRunes={runes}
                />
              )}

              {/* Notes */}
              {((item.type === 'divination' && (item.data as DivinationRecord).notes) ||
                (item.type === 'daily' && ((item.data as DailyRuneRecord).notes || (item.data as DailyRuneRecord).reflection))) && (
                <div className="mt-4 p-3 bg-gray-900/50 border border-gray-700/50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                    <MessageCircle className="w-4 h-4" />
                    Pastabos
                  </div>
                  <p className="text-gray-300 text-sm whitespace-pre-line">
                    {item.type === 'divination'
                      ? (item.data as DivinationRecord).notes
                      : (item.data as DailyRuneRecord).reflection || (item.data as DailyRuneRecord).notes
                    }
                  </p>
                </div>
              )}

              {/* Delete button */}
              {onDelete && (
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onDelete()
                    }}
                    disabled={isDeleting}
                    className="flex items-center gap-2 text-red-400/70 hover:text-red-400 text-sm transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-4 h-4" />
                    {isDeleting ? 'Trinama...' : 'Ištrinti'}
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
