import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useRunes, useDailyRune } from '../hooks/useRunes'
import { trackDailyRune } from '../lib/analytics'
import type { Rune } from '../types/database'
import { Button } from '../components/common/Button'
import { ReadingDisclaimer } from '../components/common/ReadingDisclaimer'
import { AISection } from '../components/common/AISection'
import { InstagramFollow } from '../components/common/InstagramFollow'
import { DailyRuneNotes } from '../components/reading/DailyRuneNotes'
import { loadDailyData, saveDailyData } from '../utils/freeQuota'
import { drawDistinct } from '../utils/drawRunes'
import { RuneCard } from '../components/common/RuneCard'
import { RuneLoader } from '../components/common/RuneLoader'
import { useSEO } from '../hooks/useSEO'
import { RuneStone } from '../components/common/RuneStone'
import { RuneShareCard } from '../components/common/RuneShareCard'
import { IS_PRERENDER } from '../lib/prerender'

const ANON_KEY = 'daily_rune'

interface SavedDailyRune {
  runeId: string
  orientation: 'upright' | 'reversed'
}

export function DailyRune() {
  const { user } = useAuth()
  const { runes, loading: runesLoading } = useRunes()
  const { todayRune, loading: dailyLoading, fetchTodayRune, saveDailyRune, updateReflection, updateNotes } = useDailyRune()

  const [isDrawing, setIsDrawing] = useState(false)
  const [drawnRune, setDrawnRune] = useState<Rune | null>(null)
  const [orientation, setOrientation] = useState<'upright' | 'reversed'>('upright')
  const [isRevealed, setIsRevealed] = useState(false)

  useSEO({
    title: 'Kasdienė Runa',
    description: 'Traukite savo kasdienę Elder Futhark runą ir gaukite asmeninę dvasinę žinutę dienai. Atraskite runų išmintį kiekvieną dieną.',
    keywords: 'kasdienė runa, dienos runa, vienos runos būrimas, runa šiandien, dienos pranašavimas, Elder Futhark runa, dvasinė žinutė dienai',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Kasdienė Runa',
      description: 'Traukite savo kasdienę Elder Futhark runą ir gaukite asmeninę dvasinę žinutę dienai.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })

  useEffect(() => {
    if (user) {
      fetchTodayRune(user.id).then(() => {
        // Will be set below in todayRune effect
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  // Neprisijungusio lankytojo šiandienos runa saugoma naršyklėje – viena runa per dieną galioja visiems
  const savedAnon = useMemo(() => (user ? null : loadDailyData<SavedDailyRune>(ANON_KEY)), [user])
  const anonRune = savedAnon ? runes.find(r => r.id === savedAnon.runeId) : undefined

  const displayedRune = (todayRune?.rune as Rune | undefined) || drawnRune || anonRune
  const displayedOrientation: 'upright' | 'reversed' =
    (todayRune?.orientation as 'upright' | 'reversed' | undefined) || (drawnRune ? orientation : savedAnon?.orientation) || orientation
  // Anksčiau šiandien ištraukta runa rodoma iškart atversta
  const revealed = isRevealed || !!todayRune || (!drawnRune && !!anonRune)

  const handleDrawRune = async () => {
    if (runes.length === 0) return

    setIsDrawing(true)
    setIsRevealed(false)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const [draw] = drawDistinct(runes, 1)

    if (draw) {
      const { rune, orientation: orient } = draw
      setDrawnRune(rune)
      setOrientation(orient)
      trackDailyRune(rune.name)
      if (user) {
        try {
          await saveDailyRune(user.id, rune.id, orient)
        } catch {
          // Nepavykus išsaugoti, runa vis tiek parodoma
        }
      } else {
        saveDailyData<SavedDailyRune>(ANON_KEY, { runeId: rune.id, orientation: orient })
      }
    }

    setIsDrawing(false)
  }

  if (runesLoading || (user && dailyLoading)) {
    return <RuneLoader symbol="ᚠ" />
  }

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
        >
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">
            Kasdienė Runa
          </h1>
          {/* Statiniame HTML data būtų build'o diena, todėl ten ji nerodoma */}
          {!IS_PRERENDER && (
            <p className="text-gray-400 text-lg">
              {new Date().toLocaleDateString('lt-LT', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          )}
        </motion.div>

        {/* Traukimo mygtukas - kai nėra runos */}
        {!displayedRune && !isDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={handleDrawRune}
                size="xl"
                className="rounded-xl"
                style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.3)' }}
              >
                <Sparkles className="w-6 h-6 md:w-7 md:h-7" />
                Traukti Runą
              </Button>
            </motion.div>
            <div className="w-full max-w-lg mt-4">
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
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
                className="w-36 h-52 bg-linear-to-br from-purple-800 via-purple-700 to-violet-600 rounded-xl shadow-lg shadow-purple-900/40 border border-amber-500/30"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute -top-8 -right-8 text-4xl text-amber-400/50"
              >
                ᚱ
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-8 -left-8 text-4xl text-purple-400/50"
              >
                ᛗ
              </motion.div>
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-amber-300 mt-8 text-lg font-medium"
            >
              Traukiama runa...
            </motion.p>
          </motion.div>
        )}

        {/* Ištraukta runa */}
        {displayedRune && !isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-center" style={{ marginBottom: '5rem' }}>
              <RuneCard
                rune={displayedRune}
                orientation={displayedOrientation}
                revealed={revealed}
                onReveal={() => setIsRevealed(true)}
                label="Šios dienos runa"
                size="lg"
              />
            </div>

            {/* Interpretacija - tik kai atversta */}
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
              >
                {/* Runos interpretacija */}
                <div className="bg-gray-800/50 border-2 border-amber-600/30 rounded-xl shadow-lg" style={{ padding: '2rem', boxShadow: '0 0 30px rgba(217, 119, 6, 0.2)' }}>
                  <div className="flex items-start gap-4 sm:gap-6">
                    <RuneStone symbol={displayedRune.symbol} position={displayedRune.position} reversed={displayedOrientation === 'reversed'} width={64} className="w-14 sm:w-16" />
                    <div className="flex-1">
                      <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                        <span className="text-white font-cinzel font-semibold text-lg">
                          {displayedRune.name}
                        </span>
                        {displayedOrientation === 'reversed' && (
                          <span className="text-sm text-red-400 bg-red-500/10 px-3 py-1 rounded">
                            Apversta
                          </span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm" style={{ marginBottom: '1rem' }}>
                        {displayedRune.meaning}
                      </p>
                      <p className="text-gray-300 text-base leading-relaxed">
                        {displayedOrientation === 'reversed' && displayedRune.reversed_interpretation
                          ? displayedRune.reversed_interpretation
                          : displayedRune.interpretation}
                      </p>

                      {/* Raktažodžiai */}
                      <div className="flex flex-wrap gap-3" style={{ marginTop: '1.5rem' }}>
                        {displayedRune.keywords.map((keyword, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 bg-purple-800/30 text-amber-300 text-base rounded-full border-2 border-amber-600/30 shadow-lg"
                            style={{ boxShadow: '0 0 15px rgba(217, 119, 6, 0.15)' }}
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <AISection
                  runes={[{ rune: displayedRune, orientation: displayedOrientation, position: 'Šios dienos runa' }]}
                  spreadType="daily"
                />

                {user ? (
                  <DailyRuneNotes
                    key={todayRune?.id ?? 'new'}
                    dailyRuneId={todayRune?.id ?? null}
                    initialReflection={todayRune?.reflection ?? ''}
                    initialNotes={todayRune?.notes ?? ''}
                    onSaveReflection={updateReflection}
                    onSaveNotes={updateNotes}
                  />
                ) : (
                  <div className="rounded-xl border border-purple-500/30 bg-purple-900/20 p-5 text-center sm:p-6">
                    <p className="text-gray-300">
                      Sukurkite nemokamą paskyrą – išsaugosite savo runas, refleksijas ir matysite jų istoriją.
                    </p>
                    <Link
                      to="/prisijungti"
                      className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-6 py-3 font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
                    >
                      <UserPlus className="h-5 w-5" aria-hidden="true" />
                      Sukurti nemokamą paskyrą
                    </Link>
                  </div>
                )}

                <RuneShareCard rune={displayedRune} source="daily" />

                <InstagramFollow emoji="✨" placement="daily_rune">
                  Kasdienę runą ir būrimus rasi ir Instagram
                </InstagramFollow>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
