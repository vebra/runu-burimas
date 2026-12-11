import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { usePremium } from '../hooks/usePremium'
import { useSEO } from '../hooks/useSEO'
import { useSpread } from '../hooks/useSpread'
import { RuneLoader } from '../components/common/RuneLoader'
import { PremiumPaywall } from '../components/premium/PremiumPaywall'
import { SpreadQuestionForm } from '../components/spread/SpreadQuestionForm'
import { SpreadDrawingAnimation } from '../components/spread/SpreadDrawingAnimation'
import { SpreadInterpretationCard } from '../components/spread/SpreadInterpretationCard'
import { SpreadBottomSection } from '../components/spread/SpreadBottomSection'
import { SpreadPremiumLoading } from '../components/spread/SpreadPremiumLoading'
import { CelticCrossHeader } from '../components/spread/CelticCrossHeader'
import { CelticCrossLayout } from '../components/spread/CelticCrossLayout'
import {
  CELTIC_CROSS_LABELS,
  CELTIC_CROSS_POSITIONS,
  type CelticCrossPosition,
} from '../components/spread/celticCrossData'
import { getRuneText } from '../utils/runeText'

export function CelticCross() {
  useSEO({
    title: 'Keltų Kryžius',
    description: 'Keltų kryžiaus runų būrimas — vienas išsamiausių būrimo metodų su 10 pozicijų. Premium Elder Futhark runų būrimas.',
    keywords: 'keltų kryžius, 10 runų būrimas, celtic cross, išsamus būrimas, premium runų būrimas, keltų runos, pilnas būrimas',
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-keltu-kryzius.jpg',
    imageAlt: 'Keltų kryžius – dešimt runų akmenų, išdėliotų kryžiumi ir stulpeliu',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Keltų Kryžius',
      description: 'Išsamiausias runų būrimo metodas su 10 pozicijų per Elder Futhark runas.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })
  const { isPremium, loading: premiumLoading } = usePremium()

  const spread = useSpread<CelticCrossPosition>({
    positions: CELTIC_CROSS_POSITIONS,
    divinationType: 'celtic_cross',
    drawDelay: 3000,
  })

  if (premiumLoading) {
    return <SpreadPremiumLoading />
  }

  // Šis būrimas – tik Premium nariams (ir neprisijungusiems rodomas tas pats langas)
  if (!isPremium) {
    return (
      <PremiumPaywall
        banner="keltu-kryzius"
        title="Keltų Kryžius"
        description="10 runų Keltų Kryžius yra Premium funkcija, suteikianti išsamią situacijos analizę."
        features={[
          'Išsamus 10 runų būrimas',
          'Dabartis, praeitis ir ateitis',
          'Vidiniai ir išoriniai veiksniai',
          'Viltys, baimės ir galutinis rezultatas',
          'AI interpretacijos',
        ]}
      />
    )
  }

  if (spread.runesLoading) {
    return <RuneLoader symbol="ᛟ" />
  }

  const handleRequestAI = () => spread.requestAIInterpretation(CELTIC_CROSS_LABELS, 'celtic_cross')

  return (
    <div className="px-4 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full flex flex-col items-center" style={{ maxWidth: '1200px' }}>
        <CelticCrossHeader showBanner={spread.drawnRunes.length === 0 && !spread.isDrawing} />

        {/* Question Form */}
        {spread.drawnRunes.length === 0 && !spread.isDrawing && (
          <SpreadQuestionForm
            question={spread.question}
            onQuestionChange={spread.setQuestion}
            onDraw={spread.draw}
            title="Užduok Savo Klausimą"
            description="Keltų Kryžius atskleidžia visą situacijos paveikslą - nuo gilių pasąmonės veiksnių iki galutinio rezultato. Suformuluok klausimą, kuris tau svarbus."
            placeholder="Pvz.: Kokia yra mano karjeros ateitis ir ko turėčiau siekti?"
            buttonText="Traukti 10 Runų"
            buttonIcon={<Sparkles className="w-6 h-6 md:w-7 md:h-7" />}
            buttonVariant="gold"
            borderColor="border-amber-500/30"
            glowColor="rgba(217, 119, 6, 0.3)"
          />
        )}

        {/* Drawing Animation */}
        {spread.isDrawing && (
          <SpreadDrawingAnimation
            count={10}
            cardColors="from-amber-800 via-amber-700 to-orange-600"
            emoji="ᛟ"
            text="Traukiamos 10 runų..."
          />
        )}

        {/* Drawn Runes */}
        {spread.drawnRunes.length > 0 && !spread.isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <CelticCrossLayout
              drawnRunes={spread.drawnRunes}
              revealedPositions={spread.revealedPositions}
              onReveal={spread.revealRune}
            />

            {spread.spreadComplete && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                {/* Individual interpretations */}
                {spread.drawnRunes.map((drawn) => (
                  <SpreadInterpretationCard
                    key={drawn.position}
                    drawn={drawn}
                    positionLabels={CELTIC_CROSS_LABELS}
                    accentColor="text-amber-400"
                    borderColor="border-amber-500/30"
                    glowColor="rgba(217, 119, 6, 0.2)"
                  />
                ))}

                {/* Overall interpretation - Keltų Kryžiaus Sintezė */}
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="bg-linear-to-br from-amber-900/20 to-purple-900/20 border-2 border-amber-500/40 rounded-xl shadow-lg" style={{ padding: 'clamp(1.25rem, 3vw, 2.5rem)', boxShadow: '0 0 30px rgba(217, 119, 6, 0.4)' }}>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400" />
                    <h3 className="font-cinzel font-bold text-amber-300" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.75rem)' }}>
                      Keltų Kryžiaus Sintezė
                    </h3>
                  </div>

                  {spread.question && (
                    <div className="bg-purple-900/30 border border-purple-500/30 rounded-lg mb-4 sm:mb-6" style={{ padding: 'clamp(0.75rem, 2vw, 1.25rem)' }}>
                      <p className="text-purple-300 text-sm sm:text-base font-semibold mb-2">Tavo klausimas:</p>
                      <p className="text-white italic text-sm sm:text-lg">"{spread.question}"</p>
                    </div>
                  )}

                  <div className="space-y-3 sm:space-y-4 text-gray-200 text-sm sm:text-base leading-relaxed">
                    <p>
                      <strong className="text-amber-300">Dabartinė situacija</strong> atskleidžia <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'present').name}</strong> energiją,
                      o <strong className="text-red-300">iššūkis</strong>, kurį reikia įveikti, yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'challenge').name}</strong>.
                    </p>

                    <p>
                      <strong className="text-purple-300">Pasąmonėje</strong> slypi <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'below').name}</strong>,
                      o <strong className="text-yellow-300">geriausias įmanomas rezultatas</strong> yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'above').name}</strong>.
                    </p>

                    <p>
                      <strong className="text-blue-300">Praeitis</strong> suformavo pagrindą per <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'past').name}</strong>,
                      o <strong className="text-green-300">artimiausia ateitis</strong> veda link <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'future').name}</strong>.
                    </p>

                    <p>
                      <strong className="text-cyan-300">Patarimas</strong> - <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'advice').name}</strong>.
                      <strong className="text-orange-300"> Išoriniai veiksniai</strong> pasirodo kaip <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'external').name}</strong>.
                    </p>

                    <p>
                      Tavo <strong className="text-pink-300">viltys ir baimės</strong> atspindi <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'hopes').name}</strong>,
                      o <strong className="text-amber-300">galutinis rezultatas</strong> yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'outcome').name}</strong>.
                    </p>
                  </div>
                </div>
                </div>

                <SpreadBottomSection
                  interpretation={spread.interpretation}
                  aiLoading={spread.aiLoading}
                  aiError={spread.aiError}
                  onRequestAI={handleRequestAI}
                  notes={spread.notes}
                  onNotesChange={spread.setNotes}
                  onSaveNotes={spread.saveNotes}
                  notesDisabled={!spread.divinationId}
                  savingNotes={spread.savingNotes}
                  saving={spread.saving}
                  onReset={spread.reset}
                  notesProps={{
                    description: 'Užrašykite savo mintis, įžvalgas ar pastebėjimus apie šį išsamų būrimą.',
                    placeholder: 'Kokias įžvalgas gavau iš šio Keltų Kryžiaus būrimo? Kaip tai atsiliepia mano situacijai?',
                  }}
                />
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
