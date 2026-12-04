import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Star, Moon, Sun, Sparkles, Crown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useRunes } from '../hooks/useRunes'
import { usePremium } from '../hooks/usePremium'
import { useSEO } from '../hooks/useSEO'
import { trackHoroscopeCalculation } from '../lib/analytics'
import { Button } from '../components/common/Button'
import { RuneLoader } from '../components/common/RuneLoader'
import { BirthRuneCard } from '../components/horoscope/BirthRuneCard'
import { ForecastCard } from '../components/horoscope/ForecastCard'
import {
  calculateBirthNumber,
  getWeeklyRunePosition,
  getMonthlyRunePosition,
  getYearlyRunePosition,
  getRuneByPosition,
  getWeeklyForecast,
  getMonthlyForecast,
  getYearlyForecast,
  getWeekLabel,
} from '../utils/horoscope'

export function RuneHoroscope() {
  const { runes, loading } = useRunes()
  const { isPremium } = usePremium()
  const [birthDate, setBirthDate] = useState<string>('')
  const [showResults, setShowResults] = useState(false)

  useSEO({
    title: 'Runų Horoskopas',
    description: 'Sužinokite savo gimimo runą pagal gimimo datą. Gaukite savaitines ir mėnesines runų prognozes su Elder Futhark runomis.',
    keywords: 'runų horoskopas, gimimo runa, asmeninė prognozė, savaitinis horoskopas, mėnesinis horoskopas, runų zodiakas, Elder Futhark horoskopas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Runų Horoskopas',
      description: 'Asmeninis runų horoskopas pagal gimimo datą su savaitinėmis ir mėnesinėmis prognozėmis.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })

  const results = useMemo(() => {
    if (!birthDate || runes.length === 0) return null

    const date = new Date(birthDate)
    const now = new Date()
    const birthPos = calculateBirthNumber(date)
    const weeklyPos = getWeeklyRunePosition(birthPos, now)
    const monthlyPos = getMonthlyRunePosition(birthPos, now)
    const yearlyPos = getYearlyRunePosition(birthPos, now)

    const birthRune = getRuneByPosition(runes, birthPos)
    const weeklyRune = getRuneByPosition(runes, weeklyPos)
    const monthlyRune = getRuneByPosition(runes, monthlyPos)
    const yearlyRune = getRuneByPosition(runes, yearlyPos)

    return { birthRune, weeklyRune, monthlyRune, yearlyRune, birthPos }
  }, [birthDate, runes])

  const handleCalculate = () => {
    if (birthDate) {
      setShowResults(true)
      if (results?.birthRune) trackHoroscopeCalculation(results.birthRune.name)
    }
  }

  if (loading) return <RuneLoader symbol="ᛊ" />

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
        >
          <div className="flex items-center justify-center gap-3">
            <Star className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 text-amber-400" aria-hidden="true" />
            <h1 className="min-w-0 text-3xl sm:text-4xl md:text-5xl font-cinzel font-bold text-white">
              Runų Horoskopas
            </h1>
            <Star className="w-6 h-6 sm:w-8 sm:h-8 shrink-0 text-amber-400" aria-hidden="true" />
          </div>
          <p className="text-gray-400 text-lg max-w-xl">
            Sužinokite savo gimimo runą ir gaukite asmenines prognozes pagal senovės Elder Futhark tradiciją
          </p>
        </motion.div>

        {/* Birth date input */}
        {!showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
            style={{ gap: '2rem' }}
          >
            <div
              className="w-full max-w-md bg-gray-800/50 border-2 border-purple-500/30 rounded-xl"
              style={{ padding: '2rem', boxShadow: '0 0 30px rgba(147, 51, 234, 0.2)' }}
            >
              <label className="block text-amber-200 font-cinzel font-semibold text-lg mb-4 text-center">
                <Calendar className="w-5 h-5 inline-block mr-2 mb-1" />
                Jūsų gimimo data
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                max={new Date().toISOString().split('T')[0]}
                className="w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg p-4 text-white text-lg text-center focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors"
                style={{ colorScheme: 'dark' }}
              />
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleCalculate}
                size="xl"
                disabled={!birthDate}
                className="rounded-xl"
                style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.3)' }}
              >
                <Sparkles className="w-6 h-6 md:w-7 md:h-7" />
                Apskaičiuoti Horoskopą
              </Button>
            </motion.div>

            {/* Info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl" style={{ marginTop: '1rem' }}>
              {[
                { icon: Sun, label: 'Gimimo Runa', desc: 'Jūsų asmeninė runa visam gyvenimui', border: 'border-amber-500/20', text: 'text-amber-400' },
                { icon: Star, label: 'Savaitinė', desc: 'Keičiasi kas savaitę', border: 'border-purple-500/20', text: 'text-purple-400' },
                { icon: Moon, label: 'Mėnesinė', desc: 'Keičiasi kas mėnesį', border: 'border-blue-500/20', text: 'text-blue-400' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`bg-gray-800/30 border ${item.border} rounded-xl p-4 text-center`}
                >
                  <item.icon className={`w-8 h-8 ${item.text} mx-auto mb-2`} />
                  <p className="text-white font-semibold text-sm">{item.label}</p>
                  <p className="text-gray-500 text-xs mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results */}
        {showResults && results && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '57px' }}
          >
            {/* Change date button */}
            <div className="text-center">
              <button
                onClick={() => setShowResults(false)}
                className="text-gray-400 hover:text-amber-300 text-sm transition-colors"
              >
                ← Pakeisti gimimo datą
              </button>
            </div>

            {/* Birth Rune — FREE */}
            {results.birthRune && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <BirthRuneCard rune={results.birthRune} />
              </motion.div>
            )}

            {/* Weekly Rune — PREMIUM */}
            {results.weeklyRune && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <ForecastCard
                  icon={Star}
                  label="Savaitinė Prognozė"
                  sublabel={`Savaitė: ${getWeekLabel()}`}
                  rune={results.weeklyRune}
                  forecast={getWeeklyForecast(results.weeklyRune)}
                  isPremium={isPremium}
                  color="purple"
                />
              </motion.div>
            )}

            {/* Monthly Rune — PREMIUM */}
            {results.monthlyRune && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <ForecastCard
                  icon={Moon}
                  label="Mėnesinė Prognozė"
                  sublabel={new Date().toLocaleDateString('lt-LT', { year: 'numeric', month: 'long' })}
                  rune={results.monthlyRune}
                  forecast={getMonthlyForecast(results.monthlyRune)}
                  isPremium={isPremium}
                  color="blue"
                />
              </motion.div>
            )}

            {/* Yearly Rune — PREMIUM */}
            {results.yearlyRune && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <ForecastCard
                  icon={Sun}
                  label="Metinė Runa"
                  sublabel={`${new Date().getFullYear()} metai`}
                  rune={results.yearlyRune}
                  forecast={getYearlyForecast(results.yearlyRune, new Date().getFullYear())}
                  isPremium={isPremium}
                  color="amber"
                />
              </motion.div>
            )}

            {/* Premium CTA if not premium */}
            {!isPremium && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                style={{
                  padding: '2rem',
                  background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.1), rgba(147, 51, 234, 0.1))',
                  borderRadius: '1rem',
                  border: '2px solid rgba(217, 119, 6, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                }}
              >
                <Crown className="w-12 h-12 text-amber-400 mx-auto mb-4" />
                <h3 className="text-2xl font-cinzel font-bold text-white mb-2 text-center">
                  Atrakinkite Pilną Horoskopą
                </h3>
                <p className="text-gray-400 mb-6 max-w-md mx-auto text-center">
                  Gaukite savaitines, mėnesines ir metines runų prognozes su Premium planu
                </p>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} className="inline-block">
                  <Link
                    to="/premium"
                    className="inline-flex items-center gap-4 bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold py-4 px-10 text-lg rounded-xl transition-all duration-300 shadow-lg"
                    style={{ boxShadow: '0 0 25px rgba(217, 119, 6, 0.4)' }}
                  >
                    <Crown className="w-6 h-6" />
                    Gauti Premium
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
