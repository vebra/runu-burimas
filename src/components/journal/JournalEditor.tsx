import { motion, AnimatePresence } from 'framer-motion'
import { Save, Trash2, Calendar, Lock, Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../common/Button'
import type { Rune, JournalEntry } from '../../types/database'
import { MOODS } from './journalData'

interface JournalEditorProps {
  selectedDate: string
  currentEntry: JournalEntry | null
  runes: Rune[]
  mood: string | null
  onMoodChange: (mood: string | null) => void
  selectedRune: Rune | null
  onSelectedRuneChange: (rune: Rune | null) => void
  showRunePicker: boolean
  onShowRunePickerChange: (show: boolean) => void
  content: string
  onContentChange: (content: string) => void
  /** Naujas įrašas nemokamame plane – vietoj redaktoriaus rodomas kvietimas į Premium */
  locked: boolean
  saving: boolean
  onSave: () => void
  onDelete: () => void
}

/** Dienoraščio įrašo redaktorius: data, nuotaika, dienos runa, tekstas ir išsaugojimas */
export function JournalEditor({
  selectedDate,
  currentEntry,
  runes,
  mood,
  onMoodChange,
  selectedRune,
  onSelectedRuneChange,
  showRunePicker,
  onShowRunePickerChange,
  content,
  onContentChange,
  locked,
  saving,
  onSave,
  onDelete,
}: JournalEditorProps) {
  return (
    <div
      className="bg-gray-800/50 border border-purple-500/30 rounded-xl"
      style={{ padding: '1.5rem' }}
    >
      {/* Datos antraštė */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-amber-400" />
          <span className="text-white font-semibold capitalize">
            {new Date(selectedDate + 'T00:00:00').toLocaleDateString('lt-LT', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
        {currentEntry && (
          <button
            onClick={onDelete}
            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
            title="Ištrinti įrašą"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Nuotaikos pasirinkimas */}
      {!locked && <div className="mb-4">
        <label className="text-gray-400 text-sm mb-2 block">Nuotaika</label>
        <div className="flex flex-wrap gap-2">
          {MOODS.map(m => (
            <button
              key={m.emoji}
              onClick={() => onMoodChange(mood === m.emoji ? null : m.emoji)}
              title={m.label}
              className={`w-10 h-10 rounded-lg text-xl flex items-center justify-center transition-all ${
                mood === m.emoji
                  ? 'bg-purple-600/50 ring-2 ring-purple-400 scale-110'
                  : 'bg-gray-700/50 hover:bg-gray-700 hover:scale-105'
              }`}
            >
              {m.emoji}
            </button>
          ))}
        </div>
      </div>}

      {/* Runos pasirinkimas */}
      {!locked && <div className="mb-4">
        <label className="text-gray-400 text-sm mb-2 block">Dienos runa</label>
        {selectedRune ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">
              <span className="text-2xl text-amber-400">{selectedRune.symbol}</span>
              <span className="text-white font-medium text-sm">{selectedRune.name}</span>
            </div>
            <button
              onClick={() => onSelectedRuneChange(null)}
              className="text-gray-500 hover:text-red-400 text-sm transition-colors"
            >
              Pašalinti
            </button>
          </div>
        ) : (
          <button
            onClick={() => onShowRunePickerChange(!showRunePicker)}
            className="text-purple-400 hover:text-purple-300 text-sm bg-purple-500/10 hover:bg-purple-500/20 px-4 py-2 rounded-lg transition-colors"
          >
            + Priskirti runą
          </button>
        )}

        <AnimatePresence>
          {showRunePicker && !selectedRune && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2 overflow-hidden"
            >
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-1.5 p-3 bg-gray-900/50 rounded-lg border border-gray-700/50">
                {runes.map(rune => (
                  <button
                    key={rune.id}
                    onClick={() => {
                      onSelectedRuneChange(rune)
                      onShowRunePickerChange(false)
                    }}
                    title={rune.name}
                    className="w-full aspect-square rounded-lg bg-gray-800/50 hover:bg-purple-600/30 border border-gray-700/50 hover:border-purple-500/30 flex items-center justify-center text-xl text-amber-400 hover:text-amber-300 transition-all hover:scale-110"
                  >
                    {rune.symbol}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>}

      {/* Teksto redaktorius arba kvietimas į Premium */}
      <div className="mb-4">
        {!locked && <label className="text-gray-400 text-sm mb-2 block">Jūsų mintys</label>}
        {locked ? (
          <div
            className="rounded-xl text-center"
            style={{
              padding: '2rem',
              background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.08), rgba(147, 51, 234, 0.08))',
              border: '2px solid rgba(217, 119, 6, 0.3)',
            }}
          >
            <Lock className="w-10 h-10 text-amber-400 mx-auto mb-3" />
            <h3 className="text-white font-cinzel font-bold text-lg mb-2">
              Dienoraštis – Premium funkcija
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Šiai dienai įrašo dar nėra. Gaukite Premium ir rašykite kasdien be apribojimų.
            </p>
            <Link
              to="/premium"
              className="inline-flex items-center gap-3 bg-linear-to-r from-amber-600 to-amber-500 text-white font-semibold py-2.5 px-8 rounded-lg text-sm"
            >
              <Crown className="w-4 h-4" />
              Gauti Premium
            </Link>
          </div>
        ) : (
          <textarea
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder="Ką šiandien patyriau? Kokios mintys kilo? Kaip runos atsiliepia mano gyvenime?..."
            className="w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg p-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors resize-none text-base leading-relaxed"
            style={{ minHeight: '200px' }}
          />
        )}
      </div>

      {/* Išsaugojimo mygtukas */}
      {!locked && (
        <div className="flex items-center justify-between">
          <Button
            onClick={onSave}
            loading={saving}
            disabled={!content.trim()}
            size="lg"
          >
            <Save className="w-5 h-5" />
            {currentEntry ? 'Atnaujinti' : 'Išsaugoti'}
          </Button>
          {currentEntry && (
            <span className="text-gray-500 text-xs">
              Atnaujinta: {new Date(currentEntry.updated_at).toLocaleTimeString('lt-LT', { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
