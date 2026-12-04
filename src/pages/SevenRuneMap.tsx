import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'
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
import { SevenRuneMapHeader } from '../components/spread/SevenRuneMapHeader'
import { SevenRuneMapLayout } from '../components/spread/SevenRuneMapLayout'
import {
  SEVEN_RUNE_MAP_LABELS,
  SEVEN_RUNE_MAP_POSITIONS,
  type SevenRuneMapPosition,
} from '../components/spread/sevenRuneMapData'
import { getRuneText } from '../utils/runeText'

export function SevenRuneMap() {
  useSEO({
    title: 'Septynių Runų Žemėlapis',
    description: 'Septynių runų žemėlapio būrimas — išsamus gyvenimo situacijos žemėlapis per Elder Futhark runas. Premium būrimas su 7 pozicijomis.',
    keywords: '7 runų žemėlapis, septynių runų būrimas, gyvenimo žemėlapis, dvasinis kelias, premium runų būrimas, Elder Futhark žemėlapis',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Septynių Runų Žemėlapis',
      description: 'Išsamus gyvenimo situacijos žemėlapis per 7 Elder Futhark runas.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })
  const { isPremium, loading: premiumLoading } = usePremium()

  const spread = useSpread<SevenRuneMapPosition>({
    positions: SEVEN_RUNE_MAP_POSITIONS,
    divinationType: 'seven_rune_map',
    drawDelay: 2500,
  })

  if (premiumLoading) {
    return <SpreadPremiumLoading emoji="🗺️" colorClass="text-purple-400" />
  }

  // Šis būrimas – tik Premium nariams (ir neprisijungusiems rodomas tas pats langas)
  if (!isPremium) {
    return (
      <PremiumPaywall
        title="7 Runų Žemėlapis"
        description="7 Runų Gyvenimo Žemėlapis yra premium funkcija, skirta giliam dvasiniam augimui."
        features={[
          'Tu centre + 6 aspektai',
          'Pagrindas, praeitis, ateitis',
          'Kliūtys, pagalba, tikslas',
          'Gilus dvasinis kelias',
          'AI interpretacijos',
        ]}
      />
    )
  }

  if (spread.runesLoading) {
    return <RuneLoader symbol="ᛁ" color="text-purple-400" />
  }

  const handleRequestAI = () => spread.requestAIInterpretation(SEVEN_RUNE_MAP_LABELS, 'seven_rune')

  return (
    <div
      className="px-4 pb-24 w-full flex flex-col items-center"
      style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}
    >
      <div className="w-full flex flex-col items-center" style={{ maxWidth: '1152px' }}>
        <SevenRuneMapHeader />

        {/* Question Form */}
        {spread.drawnRunes.length === 0 && !spread.isDrawing && (
          <SpreadQuestionForm
            question={spread.question}
            onQuestionChange={spread.setQuestion}
            onDraw={spread.draw}
            title="Užduok Gyvenimo Klausimą"
            description="Suformuluok klausimą apie savo gyvenimo kelią, tikslą ar dvasinį augimą. 7 Runų Gyvenimo Žemėlapis atskleis gilias įžvalgas apie tavo kelionę."
            placeholder="Pvz.: Koks yra mano tikrasis kelias ir tikslas gyvenime?"
            buttonText="Traukti 7 Runas"
            buttonIcon={<Compass className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />}
            buttonVariant="gradient"
            borderColor="border-purple-500/30"
            glowColor="rgba(147, 51, 234, 0.3)"
          />
        )}

        {/* Drawing Animation */}
        {spread.isDrawing && (
          <SpreadDrawingAnimation
            count={7}
            cardColors="from-purple-800 via-purple-700 to-pink-600"
            emoji="ᛚ"
            emojiAnimation={{ rotate: 360, scale: [1, 1.4, 1] }}
            emojiClassName="absolute -top-12 text-5xl text-pink-400/40"
            text="Traukiamos runos..."
            textColor="text-purple-300"
          />
        )}

        {/* Drawn Runes */}
        {spread.drawnRunes.length > 0 && !spread.isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SevenRuneMapLayout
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
                    positionLabels={SEVEN_RUNE_MAP_LABELS}
                    accentColor="text-purple-400"
                    borderColor={drawn.position === 'self' ? 'border-purple-500/40' : 'border-purple-500/30'}
                    glowColor={drawn.position === 'self' ? 'rgba(147, 51, 234, 0.3)' : 'rgba(147, 51, 234, 0.2)'}
                  />
                ))}

                {/* Overall interpretation */}
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div
                  className="bg-linear-to-br from-purple-900/30 to-pink-900/20 border-2 border-purple-500/50 rounded-xl shadow-lg"
                  style={{ padding: 'clamp(1rem, 3vw, 1.5rem)', boxShadow: '0 0 30px rgba(147, 51, 234, 0.3)' }}
                >
                  <div className="flex items-center gap-2" style={{ marginBottom: '0.75rem' }}>
                    <Compass className="w-5 h-5 text-purple-400" />
                    <h3
                      className="font-cinzel font-bold text-purple-300"
                      style={{ fontSize: 'clamp(1rem, 3vw, 1.25rem)' }}
                    >
                      Tavo Gyvenimo Kelias
                    </h3>
                  </div>

                  {spread.question && (
                    <div className="bg-purple-900/40 border border-purple-500/40 rounded-lg" style={{ padding: '0.75rem', marginBottom: '0.75rem' }}>
                      <p className="text-purple-300 text-xs font-semibold mb-1">Tavo klausimas:</p>
                      <p className="text-white italic text-xs sm:text-sm">"{spread.question}"</p>
                    </div>
                  )}

                  <div
                    className="text-gray-200 text-xs sm:text-sm leading-relaxed"
                    style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
                  >
                    <p>
                      <strong className="text-purple-300">Tavo esmė</strong> šiuo metu yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'self').name}</strong> — {getRuneText(spread.drawnRunes, 'self').text} Tai yra tavo dabartinė vidinė būsena.
                    </p>
                    <p>
                      <strong className="text-amber-300">Pagrindas</strong>, ant kurio stovi, yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'foundation').name}</strong> — {getRuneText(spread.drawnRunes, 'foundation').text} Tai tave palaiko ir duoda jėgų.
                    </p>
                    <p>
                      <strong className="text-blue-300">Praeitis</strong> atskleidžia <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'past').name}</strong> — {getRuneText(spread.drawnRunes, 'past').text} Tai formavo tavo kelią iki šiol.
                    </p>
                    <p>
                      <strong className="text-red-300">Kliūtys</strong> pasirodo kaip <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'obstacles').name}</strong> — {getRuneText(spread.drawnRunes, 'obstacles').text} Tai yra tavo augimo galimybė.
                    </p>
                    <p>
                      <strong className="text-green-300">Pagalba</strong> ateina per <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'help').name}</strong> — {getRuneText(spread.drawnRunes, 'help').text} Tai yra tavo stiprybė ir resursai.
                    </p>
                    <p>
                      <strong className="text-pink-300">Ateitis</strong> rodo <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'future').name}</strong> energiją — {getRuneText(spread.drawnRunes, 'future').text} Tai yra tavo kelias į priekį.
                    </p>
                    <p style={{ paddingTop: '0.5rem', borderTop: '1px solid rgba(147, 51, 234, 0.3)' }}>
                      <strong className="text-amber-300">Tavo tikslas</strong> yra <strong className="text-amber-300">{getRuneText(spread.drawnRunes, 'outcome').name}</strong> — {getRuneText(spread.drawnRunes, 'outcome').text} Tai yra tavo aukščiausias potencialas ir siekis.
                    </p>
                  </div>

                  <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(147, 51, 234, 0.4)' }}>
                    <p className="text-purple-300 text-xs text-center italic font-medium">
                      Tavo kelias yra unikalus. Pasitikėk procesu ir leisk runoms tave vesti.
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
                    placeholder: 'Kaip šis būrimas atspindi mano gyvenimo kelią? Kokios įžvalgos kilo?',
                    borderColor: 'border-pink-600/30',
                    glowColor: 'rgba(219, 39, 119, 0.2)',
                    iconColor: 'text-pink-400',
                    focusColor: 'focus:border-purple-500 focus:ring-purple-500/50',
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
