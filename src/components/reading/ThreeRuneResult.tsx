import { motion } from 'framer-motion'
import { Sparkles, RotateCcw, BookOpen, Save, Loader2 } from 'lucide-react'
import { Button } from '../common/Button'
import { AISection } from '../common/AISection'
import { THREE_RUNE_LABELS, interpretationOf, type ThreeRuneDraw } from '../../utils/threeRune'

interface ThreeRuneResultProps {
  drawnRunes: ThreeRuneDraw[]
  question: string
  canWriteNotes: boolean
  notes: string
  onNotesChange: (value: string) => void
  onSaveNotes: () => void
  notesDisabled: boolean
  savingNotes: boolean
  saving: boolean
  onReset: () => void
}

/** Trijų runų būrimo rezultatas: kiekvienos runos reikšmė, bendras pasakojimas, AI ir dienoraštis */
export function ThreeRuneResult({
  drawnRunes,
  question,
  canWriteNotes,
  notes,
  onNotesChange,
  onSaveNotes,
  notesDisabled,
  savingNotes,
  saving,
  onReset,
}: ThreeRuneResultProps) {
  const [past, present, future] = drawnRunes

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {drawnRunes.map((drawn) => (
        <div
          key={drawn.position}
          className="bg-gray-800/50 border-2 border-purple-500/30 rounded-xl shadow-lg"
          style={{ padding: '1.5rem', boxShadow: '0 0 25px rgba(147, 51, 234, 0.2)' }}
        >
          <div className="flex items-start gap-4">
            <span
              className="text-4xl text-amber-400"
              style={{ transform: drawn.orientation === 'reversed' ? 'rotate(180deg)' : 'none' }}
            >
              {drawn.rune.symbol}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2" style={{ marginBottom: '0.75rem' }}>
                <span className="text-purple-400 text-sm font-medium">{THREE_RUNE_LABELS[drawn.position].label}</span>
                <span className="text-gray-600" aria-hidden="true">•</span>
                <span className="text-white font-cinzel font-semibold text-base">{drawn.rune.name}</span>
                {drawn.orientation === 'reversed' && (
                  <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded">Apversta</span>
                )}
              </div>
              <p className="text-gray-500 text-xs" style={{ marginBottom: '0.75rem' }}>
                {THREE_RUNE_LABELS[drawn.position].description}
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">{interpretationOf(drawn)}</p>
            </div>
          </div>
        </div>
      ))}

      {/* Bendra interpretacija */}
      <div
        className="bg-linear-to-br from-amber-900/20 to-purple-900/20 border-2 border-amber-500/40 rounded-xl shadow-lg"
        style={{ padding: 'clamp(1.25rem, 4vw, 2rem)', boxShadow: '0 0 40px rgba(217, 119, 6, 0.3)' }}
      >
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-amber-400" aria-hidden="true" />
          <h3 className="text-2xl font-cinzel font-bold text-amber-300">Tavo Runų Pasakojimas</h3>
        </div>

        {question && (
          <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg mb-6" style={{ padding: '1rem' }}>
            <p className="text-purple-300 text-sm font-semibold mb-1">Tavo klausimas:</p>
            <p className="text-white italic text-base">„{question}"</p>
          </div>
        )}

        <div className="space-y-4 text-gray-200 text-base leading-relaxed">
          <p>
            <strong className="text-purple-300">Praeityje</strong> dominavo{' '}
            <strong className="text-amber-300">{past.rune.name}</strong> energija - {interpretationOf(past).toLowerCase()}{' '}
            Tai suformavo pagrindą tam, kas vyksta dabar.
          </p>
          <p>
            <strong className="text-pink-300">Šiuo metu</strong> tu esi{' '}
            <strong className="text-amber-300">{present.rune.name}</strong> fazėje, kuri reiškia{' '}
            {interpretationOf(present).toLowerCase()} Tai yra natūrali evoliucija iš to, kas buvo praeityje.
          </p>
          <p>
            <strong className="text-amber-300">Žvelgiant į ateitį</strong>, runos rodo{' '}
            <strong className="text-amber-300">{future.rune.name}</strong> energiją - {interpretationOf(future).toLowerCase()}{' '}
            Tai yra tavo kelias, jei tęsi dabartinį kursą ir išmoksti pamokas, kurias gyvenimas tau teikia dabar.
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-amber-500/30">
          <p className="text-purple-300 text-sm text-center italic">
            ✨ Atmink: runos rodo galimybes, ne lemtį. Tu kuri savo ateitį savo pasirinkimais. ✨
          </p>
        </div>
      </div>

      <AISection
        runes={drawnRunes.map((d) => ({ rune: d.rune, orientation: d.orientation, position: THREE_RUNE_LABELS[d.position].label }))}
        spreadType="three_rune"
        question={question}
      />

      {/* Dienoraštis - tik prisijungusiems */}
      {canWriteNotes && (
        <div
          className="bg-gray-800/50 border-2 border-amber-600/30 rounded-xl shadow-lg"
          style={{ padding: 'clamp(1.25rem, 4vw, 2rem)', boxShadow: '0 0 30px rgba(217, 119, 6, 0.2)' }}
        >
          <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
            <BookOpen className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <h3 className="text-xl font-cinzel font-semibold text-amber-200">Dienoraštis</h3>
          </div>
          <p className="text-gray-400 text-sm" style={{ marginBottom: '1rem' }}>
            Užrašykite savo mintis, įžvalgas ar pastebėjimus apie šį būrimą.
          </p>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Kaip šis būrimas atspindi mano situaciją? Kokios mintys kilo? Ką turiu daryti?"
            aria-label="Dienoraščio įrašas apie šį būrimą"
            className="w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg p-4 sm:p-6 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors resize-none text-lg sm:text-xl shadow-lg"
            style={{ height: '200px', boxShadow: '0 0 20px rgba(107, 114, 128, 0.2)' }}
          />
          <Button onClick={onSaveNotes} disabled={notesDisabled} loading={savingNotes} variant="secondary" size="lg" className="mt-6">
            <Save className="w-5 h-5 md:w-6 md:h-6" />
            Išsaugoti Dienoraštį
          </Button>
        </div>
      )}

      <div className="flex justify-center pt-6">
        <Button onClick={onReset} variant="ghost" size="lg">
          <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
          Naujas būrimas
        </Button>
      </div>

      {saving && (
        <p className="text-center text-gray-500 text-sm">
          <Loader2 className="w-4 h-4 animate-spin inline mr-2" aria-hidden="true" />
          Išsaugoma...
        </p>
      )}
    </motion.div>
  )
}
