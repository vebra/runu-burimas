import { motion } from 'framer-motion'
import { Eye, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'
import { useYearRunes } from '../hooks/useYearRunes'
import { readingYear, seasonalNow } from '../config/seasonal'
import { FREE_LIMITS } from '../config/access'
import { Button } from '../components/common/Button'
import { ReadingBanner } from '../components/common/ReadingBanner'
import { RuneLoader } from '../components/common/RuneLoader'
import { ReadingDisclaimer } from '../components/common/ReadingDisclaimer'
import { AISection } from '../components/common/AISection'
import { PremiumPaywall } from '../components/premium/PremiumPaywall'
import { SpreadDrawingAnimation } from '../components/spread/SpreadDrawingAnimation'
import { SpreadInterpretationCard } from '../components/spread/SpreadInterpretationCard'
import { YearRuneGrid } from '../components/year/YearRuneGrid'
import { YearSheetActions } from '../components/year/YearSheetActions'
import { YearRunesAbout } from '../components/year/YearRunesAbout'
import { MONTHS, monthPosition, yearLabels } from '../components/year/yearRunesData'

const PAYWALL_ID = 'metu-premium'
const FREE_MONTHS = FREE_LIMITS.yearRuneMonths
const LOCKED_MONTHS = MONTHS.length - FREE_MONTHS

export function YearRunes() {
  const year = readingYear()
  const title = `12 Runų ${year} Metams`
  useSEO({
    title,
    description: `12 runų metams — po vieną Elder Futhark runą kiekvienam ${year} metų mėnesiui. Sausio runa nemokamai, visų metų prognozė ir metų lapas su Premium.`,
    keywords: `metų būrimas, ${year} metų prognozė, runos metams, 12 runų, metų runa, būrimas naujiems metams, mėnesio runa, Elder Futhark`,
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-metu-runos.jpg',
    imageAlt: '12 runų metams – dvylika runų akmenų ratu aplink žvakę',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: title,
      description: `Po vieną Elder Futhark runą kiekvienam ${year} metų mėnesiui.`,
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })

  const reading = useYearRunes(year)
  const { isPremium, months } = reading

  if (reading.loading) {
    return <RuneLoader symbol="ᛃ" />
  }

  const now = seasonalNow()
  const currentMonth = now.getFullYear() === year ? now.getMonth() : null
  const labels = yearLabels(year)
  const revealedMonths = months.filter((month) => month.draw && month.revealed)
  const showStart = !reading.hasDrawn && !reading.isDrawing

  return (
    <div className="px-4 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full" style={{ maxWidth: '960px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 mt-6 flex flex-col items-center gap-4 text-center sm:mb-12"
        >
          {showStart && <ReadingBanner name="metu-runos" className="mb-2" />}
          <span className="overline">Metų būrimas</span>
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">{title}</h1>
          <p className="text-gray-400 text-lg">Po vieną runą kiekvienam mėnesiui – nuo sausio iki gruodžio</p>
        </motion.div>

        {showStart && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto flex max-w-xl flex-col items-center text-center">
            <p className="mb-8 text-base leading-relaxed text-gray-300 sm:text-lg">
              Metų runos traukiamos <strong className="text-amber-300">vieną kartą</strong> ir lieka tavo visiems {year} metams –
              sugrįžęs bet kurį mėnesį rasi tas pačias.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={reading.draw} size="xl" className="rounded-xl" style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.3)' }}>
                <Sparkles className="w-6 h-6 md:w-7 md:h-7" aria-hidden="true" />
                {isPremium ? 'Traukti 12 runų' : 'Traukti sausio runą'}
              </Button>
            </motion.div>
            {!isPremium && (
              <p className="mt-4 text-sm text-gray-400">
                Nemokamai – sausio runa. Visi 12 mėnesių, AI metų prognozė ir metų lapas –{' '}
                <Link to="/premium" className="font-semibold text-amber-400 hover:text-amber-300">
                  su Premium
                </Link>
              </p>
            )}
            <div className="w-full">
              <ReadingDisclaimer />
            </div>
          </motion.div>
        )}

        {reading.isDrawing && (
          <SpreadDrawingAnimation
            count={isPremium ? 6 : 1}
            cardColors="from-amber-800 via-purple-800 to-purple-700"
            emoji="ᛃ"
            text={isPremium ? 'Traukiamos metų runos...' : 'Traukiama sausio runa...'}
          />
        )}

        {reading.hasDrawn && !reading.isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8 sm:gap-10">
            {reading.canDrawRest && (
              <div className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border-2 border-amber-500/40 bg-amber-900/10 p-6 text-center">
                <p className="text-base text-gray-200 sm:text-lg">
                  Tavo Premium narystė atrakino visus metus. Ištrauk likusių mėnesių runas – jau turimos nepasikeis.
                </p>
                <Button onClick={reading.draw} variant="gold" size="lg">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                  Traukti likusias runas
                </Button>
              </div>
            )}

            <YearRuneGrid months={months} currentMonth={currentMonth} onReveal={reading.reveal} lockedHref={`#${PAYWALL_ID}`} />

            {reading.hasHidden && (
              <div className="flex flex-col items-center gap-3">
                <p className="text-center text-sm text-gray-400">Paspausk kortelę, kad atverstum mėnesio runą</p>
                {isPremium && !reading.canDrawRest && (
                  <Button onClick={reading.revealAll} variant="ghost" size="md">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                    Atversti visas
                  </Button>
                )}
              </div>
            )}

            {revealedMonths.length > 0 && (
              <div className="flex flex-col gap-3">
                {revealedMonths.map((month) => (
                  <SpreadInterpretationCard
                    key={month.index}
                    drawn={{ ...month.draw!, position: monthPosition(year, month.index) }}
                    positionLabels={labels}
                    accentColor="text-amber-400"
                    borderColor={month.index === currentMonth ? 'border-amber-500/60' : 'border-purple-500/30'}
                    glowColor={month.index === currentMonth ? 'rgba(217, 119, 6, 0.3)' : 'rgba(147, 51, 234, 0.2)'}
                  />
                ))}
              </div>
            )}

            {!isPremium && (
              <div id={PAYWALL_ID} className="scroll-mt-24">
                <PremiumPaywall
                  inline
                  title={`Visi ${year} metai – su Premium`}
                  description={`Sausio runą jau turi. Atrakink likusius ${LOCKED_MONTHS} mėnesių ir pamatyk, ką runos sako apie visus tavo metus.`}
                  features={[
                    'Runa kiekvienam mėnesiui – nuo vasario iki gruodžio',
                    'AI metų prognozė pagal tavo 12 runų',
                    'Metų lapas – atsisiunčiamas paveikslėlis su visomis runomis',
                    'Visi kiti Premium būrimai ir AI interpretacijos',
                  ]}
                />
              </div>
            )}

            {reading.yearRevealed && (
              <>
                <AISection
                  runes={months.map((month) => ({ ...month.draw!, position: month.name }))}
                  spreadType="year_runes"
                  question={`Metų būrimas: po vieną runą kiekvienam ${year} metų mėnesiui nuo sausio iki gruodžio. Kokie bus mano ${year} metai? Pradėk nuo bendros metų nuotaikos, tada kiekvienam mėnesiui skirk po vieną trumpą sakinį ir užbaik vienu patarimu visiems metams.`}
                />
                <YearSheetActions
                  year={year}
                  months={months.map((month) => ({
                    name: month.name,
                    symbol: month.draw!.rune.symbol,
                    runeName: month.draw!.rune.name,
                    reversed: month.draw!.orientation === 'reversed',
                  }))}
                />
              </>
            )}
          </motion.div>
        )}

        <YearRunesAbout year={year} />
      </div>
    </div>
  )
}
