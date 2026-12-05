import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { FREE_PLAN_TEXT } from '../../config/freePlanText'
import { KUCIOS_ACCESS } from '../../config/access'

interface Row {
  name: string
  /** true – įtraukta, false – neįtraukta, tekstas – ribota */
  free: boolean | string
  premium?: string
}

const ROWS: Row[] = [
  { name: 'Kasdienė Runa', free: true },
  { name: 'Runų Biblioteka ir Konverteris', free: true },
  { name: 'Gimimo runa (horoskopas)', free: true },
  { name: 'Taip/Ne Būrimas', free: FREE_PLAN_TEXT.yesNoShort, premium: 'Neribotai' },
  { name: 'Trijų Runų Būrimas', free: FREE_PLAN_TEXT.threeRuneShort, premium: 'Neribotai' },
  { name: 'Būrimų istorija', free: FREE_PLAN_TEXT.historyShort, premium: 'Visa' },
  { name: '12 Runų Metams', free: FREE_PLAN_TEXT.yearRunesShort, premium: 'Visi 12 mėn.' },
  {
    name: 'Kūčių Būrimas (gruodžio 24–26 d.)',
    free: KUCIOS_ACCESS === 'everyone' ? true : KUCIOS_ACCESS === 'registered' ? 'registruotiems' : false,
  },
  { name: 'Runų Dienoraštis', free: false },
  { name: '5 Runų Kryžius', free: false },
  { name: '7 Runų Gyvenimo Žemėlapis', free: false },
  { name: 'Meilės Būrimas', free: false },
  { name: 'Keltų Kryžius', free: false },
  { name: 'Horoskopo prognozės (savaitės, mėnesio, metų)', free: false },
  { name: 'AI interpretacijos', free: false },
]

const COLUMN = 'w-[4.5rem] sm:w-28 flex justify-center text-center text-xs sm:text-sm leading-tight'

/** Nemokamo ir Premium planų palyginimo lentelė */
export function FeatureComparison() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="bg-gray-800/30 border border-gray-700/50 rounded-2xl p-3 sm:p-6 lg:p-10 mb-8 sm:mb-12 md:mb-16"
    >
      <h2 className="font-cinzel font-semibold text-white text-center mb-5 sm:mb-8" style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.875rem)' }}>
        Funkcijų palyginimas
      </h2>

      <div className="flex items-center justify-end gap-2 sm:gap-6 mb-3 px-3 sm:px-6" aria-hidden="true">
        <span className={`${COLUMN} font-semibold uppercase tracking-wider text-gray-400`}>Nemokamai</span>
        <span className={`${COLUMN} font-semibold uppercase tracking-wider text-amber-400`}>Premium</span>
      </div>

      <ul className="grid gap-1.5 sm:gap-3">
        {ROWS.map((row) => (
          <li key={row.name} className="flex items-center justify-between py-2.5 sm:py-3.5 px-3 sm:px-6 rounded-lg bg-gray-800/30">
            <span className="text-gray-200 font-medium flex-1 min-w-0 wrap-break-word pr-2" style={{ fontSize: 'clamp(0.8rem, 2.5vw, 1.125rem)' }}>
              {row.name}
            </span>
            <div className="flex gap-2 sm:gap-6 shrink-0">
              <span className={`${COLUMN} text-gray-400`}>
                {row.free === true && <Check className="w-4 h-4 sm:w-6 sm:h-6 text-green-400" aria-label="Įtraukta" />}
                {row.free === false && <X className="w-4 h-4 sm:w-6 sm:h-6 text-gray-600" aria-label="Neįtraukta" />}
                {typeof row.free === 'string' && row.free}
              </span>
              <span className={`${COLUMN} font-semibold text-amber-300`}>
                {row.premium ?? <Check className="w-4 h-4 sm:w-6 sm:h-6 text-amber-400" aria-label="Įtraukta" />}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
