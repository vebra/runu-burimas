import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { usePremium } from '../hooks/usePremium'
import { useRunes, useDivinations } from '../hooks/useRunes'
import { useSEO } from '../hooks/useSEO'
import { useStoredReading } from '../hooks/useStoredReading'
import { KUCIOS_ACCESS } from '../config/access'
import { KUCIOS_DAYS, kuciosWindow, readingYear } from '../config/seasonal'
import { trackDivination } from '../lib/analytics'
import { resolveDraw } from '../utils/drawRunes'
import { Button } from '../components/common/Button'
import { RuneCard } from '../components/common/RuneCard'
import { RuneLoader } from '../components/common/RuneLoader'
import { ReadingDisclaimer } from '../components/common/ReadingDisclaimer'
import { InstagramFollow } from '../components/common/InstagramFollow'
import { PremiumPaywall } from '../components/premium/PremiumPaywall'
import { SpreadDrawingAnimation } from '../components/spread/SpreadDrawingAnimation'
import { KuciosAbout } from '../components/kucios/KuciosAbout'
import { KuciosCountdown } from '../components/kucios/KuciosCountdown'
import { KuciosPicture } from '../components/kucios/KuciosPicture'
import { KuciosResult, type KuciosDraw } from '../components/kucios/KuciosResult'
import { YearRunesCta } from '../components/year/YearRunesCta'
import { KUCIOS_LABELS, KUCIOS_POSITIONS, KUCIOS_TYPE, drawKuciosRunes } from '../components/kucios/kuciosData'

const RUNE_COUNT = KUCIOS_POSITIONS.length

export function KuciosReading() {
  useSEO({
    title: 'Kūčių Būrimas Runomis',
    description: `Kūčių būrimas runomis — trys Elder Futhark runos atskleis, ką palikti senuosiuose metuose, ką pasiimti ir ko laukti naujaisiais. Atviras tik gruodžio ${KUCIOS_DAYS.first}–${KUCIOS_DAYS.last} d.`,
    keywords: 'Kūčių burtai, Kūčių būrimas, Kūčių nakties burtai, būrimas runomis, Kalėdų burtai, naujų metų būrimas, Elder Futhark',
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-kuciu-burimas.jpg',
    imageAlt: 'Kūčių būrimas runomis – trys švytinčios runos ant šventinio stalo',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Kūčių Būrimas Runomis',
      description: 'Trijų Elder Futhark runų būrimas Kūčių vakarui: ką palikti, ką pasiimti ir ko laukti.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })

  const kucios = kuciosWindow()
  const year = readingYear()
  const { user } = useAuth()
  const { isPremium, loading: premiumLoading } = usePremium()
  const { runes, loading: runesLoading } = useRunes()
  const { saveDivination } = useDivinations()
  // Vienas būrimas per metus – grįžus rodomos tos pačios runos
  const { saved, persist, userId } = useStoredReading(KUCIOS_TYPE, String(kucios.seasonYear))
  const [isDrawing, setIsDrawing] = useState(false)

  if (runesLoading || premiumLoading) {
    return <RuneLoader symbol="ᛇ" />
  }

  const draws: KuciosDraw[] = KUCIOS_POSITIONS.flatMap((position, index) => {
    const draw = resolveDraw(runes, saved?.runes[index])
    return draw ? [{ ...draw, position }] : []
  })
  const hasDrawn = draws.length === RUNE_COUNT
  const revealed = saved?.revealed ?? []
  const complete = hasDrawn && revealed.length === RUNE_COUNT

  const draw = async () => {
    if (isDrawing || hasDrawn || runes.length < RUNE_COUNT) return
    setIsDrawing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    persist({ runes: drawKuciosRunes(runes), revealed: [] })
    setIsDrawing(false)
  }

  const saveToDb = async () => {
    if (!userId || !saved || saved.dbId) return
    try {
      const result = await saveDivination(
        userId,
        KUCIOS_TYPE,
        saved.runes.map((d, index) => ({ rune_id: d.runeId, position: KUCIOS_POSITIONS[index], orientation: d.orientation })),
        `${kucios.seasonYear} m. Kūčių būrimas`
      )
      if (result?.id) persist((current) => (current ? { ...current, dbId: result.id } : current))
    } catch {
      // Neišsaugojus paskyroje, būrimas lieka naršyklėje
    }
  }

  const reveal = (index: number) => {
    // Ar būrimas baigtas, sprendžiama pagal naujausią išsaugotą būseną – greitai atvertus dvi korteles ji tiksli
    let justCompleted = false
    persist((current) => {
      if (!current || current.revealed.includes(index)) return current
      const next = [...current.revealed, index]
      justCompleted = next.length === RUNE_COUNT
      return { ...current, revealed: next }
    })
    if (justCompleted) {
      trackDivination(KUCIOS_TYPE, isPremium)
      saveToDb()
    }
  }

  const needsPremium = KUCIOS_ACCESS === 'premium' && !isPremium
  const needsAccount = KUCIOS_ACCESS === 'registered' && !user
  const canStart = kucios.state === 'open' && !hasDrawn && !isDrawing

  return (
    <div className="px-4 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full" style={{ maxWidth: '896px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 mt-6 flex flex-col items-center gap-4 text-center sm:mb-12"
        >
          <span className="overline">Tik gruodžio {KUCIOS_DAYS.first}–{KUCIOS_DAYS.last} d.</span>
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">Kūčių Būrimas Runomis</h1>
          <p className="text-gray-400 text-lg">Palik • Pasiimk • Lauk</p>
        </motion.div>

        {/* Būrimas uždarytas ir šiemet dar netrauktas – rodoma, kada atsivers */}
        {kucios.state !== 'open' && !hasDrawn && (
          <div className="flex flex-col gap-8">
            <KuciosPicture />
            <KuciosCountdown kucios={kucios} />
            <YearRunesCta year={year} />
          </div>
        )}

        {canStart && needsPremium && (
          <PremiumPaywall
            inline
            title="Kūčių būrimas – Premium nariams"
            description="Kūčių būrimas runomis atviras tik tris dienas per metus ir prieinamas Premium nariams."
          />
        )}

        {canStart && needsAccount && (
          <PremiumPaywall
            inline
            reason="signup_required"
            title="Kūčių būrimas registruotiems nariams"
            description="Sukurkite nemokamą paskyrą ir ištraukite savo Kūčių runas – būrimas bus išsaugotas jūsų istorijoje."
            secondary={{ to: '/prisijungti', label: 'Sukurti nemokamą paskyrą' }}
          />
        )}

        {canStart && !needsPremium && !needsAccount && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto flex max-w-xl flex-col items-center text-center">
            <p className="mb-8 text-base leading-relaxed text-gray-300 sm:text-lg">
              Nurimk, pagalvok apie besibaigiančius metus ir ištrauk tris runas. Kūčių runos traukiamos{' '}
              <strong className="text-amber-300">vieną kartą per metus</strong>.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={draw} size="xl" className="rounded-xl" style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.3)' }}>
                <Sparkles className="w-6 h-6 md:w-7 md:h-7" aria-hidden="true" />
                Traukti Kūčių runas
              </Button>
            </motion.div>
            <div className="w-full">
              <ReadingDisclaimer />
            </div>
          </motion.div>
        )}

        {isDrawing && (
          <SpreadDrawingAnimation
            count={RUNE_COUNT}
            cardColors="from-amber-800 via-purple-800 to-purple-700"
            emoji="ᛇ"
            text="Traukiamos Kūčių runos..."
          />
        )}

        {hasDrawn && !isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="mb-12 grid grid-cols-3 justify-items-center gap-4 md:gap-12">
              {draws.map((drawn, index) => (
                <RuneCard
                  key={drawn.position}
                  rune={drawn.rune}
                  orientation={drawn.orientation}
                  revealed={revealed.includes(index)}
                  onReveal={() => reveal(index)}
                  label={KUCIOS_LABELS[drawn.position].label}
                  size="md"
                />
              ))}
            </div>
            {!complete && <p className="text-center text-sm text-gray-400">Paspausk kortelę, kad atverstum runą</p>}
            {complete && <KuciosResult draws={draws} year={year} />}
          </motion.div>
        )}

        {/* Kai būrimas atviras ar jau atliktas, nuotrauka rodoma žemiau – kad mygtukas ir runos liktų ekrano viršuje */}
        {(kucios.state === 'open' || hasDrawn) && <KuciosPicture className="mt-16" />}

        <KuciosAbout />

        <InstagramFollow
          emoji="🎄"
          placement="kucios"
          className="mt-10"
          after={`, kad nepraleistum gruodžio ${KUCIOS_DAYS.first}–${KUCIOS_DAYS.last} d.`}
        >
          Apie Kūčių būrimą priminsime ir Instagram
        </InstagramFollow>
      </div>
    </div>
  )
}
