import { motion } from 'framer-motion'
import { Flame } from 'lucide-react'
import { AISection } from '../common/AISection'
import { SpreadInterpretationCard } from '../spread/SpreadInterpretationCard'
import { YearRunesCta } from '../year/YearRunesCta'
import { drawText, type ResolvedDraw } from '../../utils/drawRunes'
import { KUCIOS_LABELS, type KuciosPosition } from './kuciosData'

export interface KuciosDraw extends ResolvedDraw {
  position: KuciosPosition
}

interface KuciosResultProps {
  draws: KuciosDraw[]
  /** Metai, apie kuriuos buriama (ateinantys) */
  year: number
}

/** Mažosiomis raidėmis – kad runos tekstą būtų galima įterpti į sakinį */
function sentence(draw: KuciosDraw | undefined): string {
  if (!draw) return ''
  const text = drawText(draw)
  return text.charAt(0).toLowerCase() + text.slice(1)
}

/** Kūčių būrimo rezultatas: trijų runų reikšmės, bendra žinia, AI interpretacija ir kvietimas į metų runas */
export function KuciosResult({ draws, year }: KuciosResultProps) {
  const byPosition = (position: KuciosPosition) => draws.find((draw) => draw.position === position)
  const leave = byPosition('leave')
  const carry = byPosition('carry')
  const ahead = byPosition('await')

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-3">
      {draws.map((draw) => (
        <SpreadInterpretationCard
          key={draw.position}
          drawn={draw}
          positionLabels={KUCIOS_LABELS}
          accentColor="text-amber-400"
          borderColor="border-amber-500/30"
          glowColor="rgba(217, 119, 6, 0.18)"
        />
      ))}

      <div
        className="rounded-xl border-2 border-amber-500/50 bg-linear-to-br from-amber-900/25 to-purple-900/25"
        style={{ padding: 'clamp(1rem, 3vw, 1.5rem)', boxShadow: '0 0 30px rgba(217, 119, 6, 0.2)' }}
      >
        <div className="mb-3 flex items-center gap-2">
          <Flame className="h-5 w-5 text-amber-400" aria-hidden="true" />
          <h3 className="font-cinzel font-bold text-amber-300" style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)' }}>
            Tavo Kūčių žinia
          </h3>
        </div>
        <div className="flex flex-col gap-2 text-sm leading-relaxed text-gray-200 sm:text-base">
          <p>
            <strong className="text-amber-300">Palik senuosiuose metuose:</strong>{' '}
            <strong className="text-white">{leave?.rune.name}</strong> — {sentence(leave)}
          </p>
          <p>
            <strong className="text-amber-300">Pasiimk su savimi:</strong>{' '}
            <strong className="text-white">{carry?.rune.name}</strong> — {sentence(carry)}
          </p>
          <p>
            <strong className="text-amber-300">{year} metais lauk:</strong>{' '}
            <strong className="text-white">{ahead?.rune.name}</strong> — {sentence(ahead)}
          </p>
        </div>
        <p className="mt-4 border-t border-amber-500/30 pt-3 text-center text-xs italic text-amber-200/80 sm:text-sm">
          Kūčių runos traukiamos kartą per metus – ši žinia lydės tave iki kitų Kūčių.
        </p>
      </div>

      <AISection
        runes={draws.map((draw) => ({
          rune: draw.rune,
          orientation: draw.orientation,
          position: `${KUCIOS_LABELS[draw.position].label}: ${KUCIOS_LABELS[draw.position].description.toLowerCase()}`,
        }))}
        spreadType="kucios"
        question={`Kūčių būrimas metų sandūroje trimis runomis: ką palikti senuosiuose metuose, ką pasiimti su savimi ir ko laukti ${year} metais?`}
      />

      <div className="mt-6">
        <YearRunesCta year={year} />
      </div>
    </motion.div>
  )
}
