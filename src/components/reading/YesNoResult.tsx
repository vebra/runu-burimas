import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Button } from '../common/Button'
import { AISection } from '../common/AISection'
import { ANSWER_CONFIG, type Answer } from '../../utils/yesNo'
import type { Rune } from '../../types/database'
import { RuneStone } from '../common/RuneStone'

interface YesNoResultProps {
  rune: Rune
  orientation: 'upright' | 'reversed'
  answer: Answer
  question: string
  onReset: () => void
}

/** Taip/Ne būrimo atsakymas: verdiktas, runos reikšmė ir AI interpretacija */
export function YesNoResult({ rune, orientation, answer, question, onReset }: YesNoResultProps) {
  const config = ANSWER_CONFIG[answer]
  const isReversed = orientation === 'reversed'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
    >
      {/* Atsakymas */}
      <div
        className={`bg-linear-to-br ${config.bgColor} border-2 ${config.borderColor} rounded-xl text-center`}
        style={{ padding: '2rem', boxShadow: '0 0 40px rgba(147, 51, 234, 0.2)' }}
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <config.icon className={`w-10 h-10 ${config.color}`} aria-hidden="true" />
          <span className={`text-5xl font-cinzel font-bold ${config.color}`}>{config.text}</span>
          <config.icon className={`w-10 h-10 ${config.color}`} aria-hidden="true" />
        </div>
        <p className="text-gray-300 text-lg">{config.description}</p>
      </div>

      {/* Runos interpretacija */}
      <div className="bg-gray-800/50 border-2 border-amber-600/30 rounded-xl" style={{ padding: '1.5rem', boxShadow: '0 0 25px rgba(217, 119, 6, 0.2)' }}>
        <div className="flex items-start gap-4">
          <RuneStone symbol={rune.symbol} position={rune.position} reversed={isReversed} width={56} className="w-12 sm:w-14" />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-white font-cinzel font-semibold text-lg">{rune.name}</span>
              {isReversed && (
                <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded">Apversta</span>
              )}
            </div>
            <p className="text-gray-400 text-sm mb-3">{rune.meaning}</p>
            <p className="text-gray-300 text-base leading-relaxed">
              {isReversed && rune.reversed_interpretation ? rune.reversed_interpretation : rune.interpretation}
            </p>
          </div>
        </div>
      </div>

      <AISection runes={[{ rune, orientation, position: 'Atsakymas' }]} spreadType="yes_no" question={question} />

      {/* Patarimas */}
      <div className="bg-purple-900/20 border border-purple-500/30 rounded-xl" style={{ padding: '1rem' }}>
        <p className="text-purple-300 text-sm text-center">
          💡 <strong>Atmink:</strong> Runos rodo tendencijas ir energijas, ne absoliutų likimą.
          Galutinis sprendimas visada priklauso nuo tavęs.
        </p>
      </div>

      <div className="flex justify-center pt-4">
        <Button onClick={onReset} variant="ghost" size="md">
          <RotateCcw className="w-5 h-5" />
          Naujas klausimas
        </Button>
      </div>
    </motion.div>
  )
}
