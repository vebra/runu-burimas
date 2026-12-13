import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useRunes } from '../hooks/useRunes'
import { usePremium } from '../hooks/usePremium'
import { trackYesNo } from '../lib/analytics'
import { useSEO } from '../hooks/useSEO'
import type { Rune } from '../types/database'
import { Button } from '../components/common/Button'
import { ReadingBanner } from '../components/common/ReadingBanner'
import { ReadingDisclaimer } from '../components/common/ReadingDisclaimer'
import { RuneCard } from '../components/common/RuneCard'
import { RuneLoader } from '../components/common/RuneLoader'
import { PremiumPaywall } from '../components/premium/PremiumPaywall'
import { YesNoResult } from '../components/reading/YesNoResult'
import { FREE_LIMITS } from '../config/access'
import { FREE_PLAN_TEXT } from '../config/freePlanText'
import { getAnswer, type Answer } from '../utils/yesNo'
import { addUsage, getUsage, localWeekKey } from '../utils/freeQuota'
import { drawDistinct } from '../utils/drawRunes'

const USAGE_KEY = 'yes_no'

interface DrawnResult {
  rune: Rune
  orientation: 'upright' | 'reversed'
  answer: Answer
}

export function YesNoRune() {
  useSEO({
    title: 'Taip arba Ne Būrimas',
    description: 'Užduokite klausimą ir gaukite atsakymą Taip arba Ne per Elder Futhark runą. Paprastas ir greitas runų būrimas.',
    keywords: 'taip ar ne būrimas, greitas būrimas, atsakymas į klausimą, runų orakulas, taip ne runa, būrimas online',
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-taip-ne.jpg',
    imageAlt: 'Taip arba Ne būrimas – vienas runų akmuo su švytinčia runa',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Taip/Ne Runų Būrimas',
      description: 'Užduokite klausimą ir gaukite atsakymą per Elder Futhark runą.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })
  const { runes, loading: runesLoading } = useRunes()

  const [question, setQuestion] = useState('')
  const [isDrawing, setIsDrawing] = useState(false)
  const [result, setResult] = useState<DrawnResult | null>(null)
  const [isRevealed, setIsRevealed] = useState(false)

  // Nemokamas planas: ribotas klausimų skaičius per kalendorinę savaitę
  const { isPremium, loading: premiumLoading } = usePremium()
  const [usedThisWeek, setUsedThisWeek] = useState(() => getUsage(USAGE_KEY, localWeekKey()))
  const limitReached = !isPremium && usedThisWeek >= FREE_LIMITS.yesNoPerWeek
  const limitText = FREE_PLAN_TEXT.yesNo

  const handleDrawRune = async () => {
    if (runes.length === 0 || !question.trim() || limitReached) return

    setIsDrawing(true)
    setIsRevealed(false)
    setResult(null)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const [draw] = drawDistinct(runes, 1)

    if (draw) {
      const { rune, orientation } = draw
      const answer = getAnswer(rune, orientation)
      setResult({ rune, orientation, answer })
      trackYesNo(answer)
      if (!isPremium) setUsedThisWeek(addUsage(USAGE_KEY, localWeekKey()))
    }

    setIsDrawing(false)
  }

  const reset = () => {
    setQuestion('')
    setResult(null)
    setIsRevealed(false)
  }

  if (runesLoading || premiumLoading) {
    return <RuneLoader symbol="ᛏ" />
  }

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '600px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
        >
          {!result && !isDrawing && <ReadingBanner name="taip-ne" className="mb-2" />}
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">
            Taip ar Ne?
          </h1>
          <p className="text-gray-400 text-lg">
            Užduok klausimą ir gauk runų atsakymą
          </p>
        </motion.div>

        {/* Savaitės riba pasiekta */}
        {!result && !isDrawing && limitReached && (
          <PremiumPaywall
            inline
            reason="limit_reached"
            title="Šios savaitės klausimas jau užduotas"
            description={`Nemokamai – ${limitText}. Grįžkite pirmadienį arba gaukite Premium ir klauskite runų neribotai.`}
          />
        )}

        {/* Klausimo forma */}
        {!result && !isDrawing && !limitReached && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-gray-800/50 border-2 border-purple-500/30 rounded-xl shadow-lg" style={{ padding: '2rem', marginBottom: '2rem', boxShadow: '0 0 30px rgba(147, 51, 234, 0.2)' }}>
              <label className="block text-lg font-medium text-amber-200 mb-4">
                Tavo klausimas
              </label>
              <p className="text-gray-400 text-sm mb-4">
                Suformuluok klausimą, į kurį galima atsakyti "taip" arba "ne"
              </p>
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Pvz.: Ar turėčiau priimti šį pasiūlymą?"
                className="w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors resize-none text-lg"
                rows={3}
                style={{ padding: '1rem' }}
              />

              <motion.div
                whileHover={{ scale: question.trim() ? 1.03 : 1 }}
                whileTap={{ scale: question.trim() ? 0.97 : 1 }}
                className="mt-6"
              >
                <Button onClick={handleDrawRune} disabled={!question.trim()} size="lg" className="w-full rounded-xl">
                  <Sparkles className="w-5 h-5" />
                  Traukti Runą
                </Button>
              </motion.div>
              {!isPremium && (
                <p className="mt-4 text-center text-sm text-gray-400">
                  Nemokamai – {limitText}.{' '}
                  <Link to="/premium" className="font-semibold text-amber-400 hover:text-amber-300">
                    Neribotai su Premium
                  </Link>
                </p>
              )}
              <ReadingDisclaimer />
            </div>
          </motion.div>
        )}

        {/* Traukimo animacija */}
        {isDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <motion.div
                animate={{
                  rotateY: [0, 180, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                }}
                className="w-32 h-48 bg-linear-to-br from-purple-800 via-purple-700 to-violet-600 rounded-xl shadow-lg shadow-purple-900/50 border-2 border-amber-500/30"
                style={{ boxShadow: '0 0 40px rgba(147, 51, 234, 0.4)' }}
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="absolute -top-6 -right-6 text-4xl text-amber-400/60"
              >
                ✨
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-6 -left-6 text-4xl text-purple-400/60"
              >
                ✨
              </motion.div>
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-purple-300 mt-8 text-xl font-medium"
            >
              Runos atsako...
            </motion.p>
          </motion.div>
        )}

        {/* Rezultatas */}
        {result && !isDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Klausimas */}
            <div className="bg-purple-900/30 border border-purple-500/30 rounded-xl mb-6" style={{ padding: '1rem' }}>
              <p className="text-purple-300 text-sm font-medium mb-1">Tavo klausimas:</p>
              <p className="text-white text-lg italic">"{question}"</p>
            </div>

            {/* Runa */}
            <div className="flex justify-center" style={{ marginBottom: '5rem' }}>
              <RuneCard
                rune={result.rune}
                orientation={result.orientation}
                revealed={isRevealed}
                onReveal={() => setIsRevealed(true)}
                size="md"
              />
            </div>

            {/* Atsakymas - tik kai atversta */}
            {isRevealed && (
              <YesNoResult
                rune={result.rune}
                orientation={result.orientation}
                answer={result.answer}
                question={question}
                onReset={reset}
              />
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
