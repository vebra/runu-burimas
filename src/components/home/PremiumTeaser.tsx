import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Crown, Check, ArrowRight } from 'lucide-react'
import { usePremium } from '../../hooks/usePremium'
import { BEST_VALUE_PLAN, formatEur, pricePerMonth } from '../../config/access'

const HIGHLIGHTS = [
  'Neriboti Taip/Ne ir Trijų runų būrimai',
  'Keltų Kryžius, Meilės Būrimas, 5 ir 7 runų išdėstymai',
  'AI interpretacijos kiekvienam būrimui',
  'Savaitinės, mėnesinės ir metinės horoskopo prognozės',
]

/** Premium pasiūlymas pradžios puslapyje (Premium nariams nerodomas) */
export function PremiumTeaser() {
  const { isPremium, loading } = usePremium()
  if (isPremium || loading || !BEST_VALUE_PLAN) return null

  return (
    <section className="px-5 py-12 sm:px-6 md:py-16" aria-labelledby="premium-teaser-title">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 rounded-3xl border-2 border-amber-500/40 px-5 py-10 sm:px-10 md:grid-cols-[1.2fr_1fr] md:py-12"
        style={{
          background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.25) 0%, rgba(88, 28, 135, 0.3) 100%)',
          boxShadow: '0 0 60px rgba(217, 119, 6, 0.15)',
        }}
      >
        <div className="min-w-0">
          <span className="overline mb-3 flex items-center gap-2">
            <Crown className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Premium narystė
          </span>
          <h2 id="premium-teaser-title" className="display-lg text-white">Burkite be apribojimų</h2>
          <ul className="mt-6 space-y-3 text-base text-gray-200 md:text-lg">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-1 h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-col items-center text-center">
          <p className="text-gray-300">nuo</p>
          <p className="number-display text-5xl text-amber-300 sm:text-6xl">{formatEur(pricePerMonth(BEST_VALUE_PLAN))}</p>
          <p className="mt-1 text-gray-300">per mėnesį, mokant už {BEST_VALUE_PLAN.periodAcc}</p>
          <Link
            to="/premium"
            className="group mt-6 flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-linear-to-r from-amber-500 via-amber-400 to-yellow-500 px-4 py-4 text-base font-bold sm:gap-3 sm:px-8 sm:text-lg text-gray-900 transition-colors duration-300 hover:from-amber-400 hover:via-yellow-400 hover:to-amber-400 sm:w-auto"
            style={{ boxShadow: '0 10px 40px -10px rgba(245, 158, 11, 0.5)' }}
          >
            <Crown className="h-6 w-6" aria-hidden="true" />
            Peržiūrėti Premium
            <ArrowRight className="hidden h-5 w-5 transition-transform group-hover:translate-x-1 sm:block" aria-hidden="true" />
          </Link>
          <p className="mt-3 text-sm text-gray-400">Atšaukite bet kada</p>
        </div>
      </motion.div>
    </section>
  )
}
