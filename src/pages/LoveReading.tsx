import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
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
import { LoveReadingHeader } from '../components/spread/LoveReadingHeader'
import { LoveReadingLayout } from '../components/spread/LoveReadingLayout'
import {
  LOVE_READING_LABELS,
  LOVE_READING_POSITIONS,
  type LoveReadingPosition,
} from '../components/spread/loveReadingData'
import { getRuneText } from '../utils/runeText'

export function LoveReading() {
  useSEO({
    title: 'Meilės Būrimas',
    description: 'Meilės runų būrimas — sužinokite apie savo santykius, partnerio energiją ir meilės potencialą per Elder Futhark runas.',
    keywords: 'meilės būrimas, santykių būrimas, meilės runos, partnerio energija, meilės prognozė, romantinis būrimas, runų meilės testas',
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-meiles-burimas.jpg',
    imageAlt: 'Meilės būrimas – du runų akmenys, apjuosti raudonu siūlu, ir rožių žiedlapiai',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Meilės Būrimas',
      description: 'Sužinokite apie savo santykius ir meilės potencialą per Elder Futhark runas.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })
  const { isPremium, loading: premiumLoading } = usePremium()

  const spread = useSpread<LoveReadingPosition>({
    positions: LOVE_READING_POSITIONS,
    divinationType: 'love_reading',
    drawDelay: 2000,
  })

  if (premiumLoading) {
    return <SpreadPremiumLoading />
  }

  // Šis būrimas – tik Premium nariams (ir neprisijungusiems rodomas tas pats langas)
  if (!isPremium) {
    return (
      <PremiumPaywall
        banner="meiles-burimas"
        title="Meilės Būrimas"
        description="5 runų Meilės Būrimas yra Premium funkcija, suteikianti įžvalgas apie santykius."
        features={[
          'Tavo ir partnerio energijos',
          'Santykių pagrindas ir ryšys',
          'Iššūkiai ir kliūtys',
          'Santykių potencialas ir ateitis',
          'AI interpretacijos',
        ]}
      />
    )
  }

  if (spread.runesLoading) {
    return <RuneLoader symbol="ᚹ" color="text-pink-400" />
  }

  const handleRequestAI = () => spread.requestAIInterpretation(LOVE_READING_LABELS, 'love_reading')

  return (
    <div className="px-4 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full flex flex-col items-center" style={{ maxWidth: '1024px' }}>
        <LoveReadingHeader showBanner={spread.drawnRunes.length === 0 && !spread.isDrawing} />

        {/* Question Form */}
        {spread.drawnRunes.length === 0 && !spread.isDrawing && (
          <SpreadQuestionForm
            question={spread.question}
            onQuestionChange={spread.setQuestion}
            onDraw={spread.draw}
            title="Užduok Klausimą Apie Meilę"
            description="Meilės Būrimas atskleidžia jūsų ir partnerio energijas, santykių pagrindą, iššūkius ir potencialą. Gali klausti apie esamą ar būsimą partnerį."
            placeholder="Pvz.: Kokia yra mano ir [vardas] santykių ateitis? Ar mes tinkami vienas kitam?"
            buttonText="Traukti 5 Meilės Runas"
            buttonIcon={<Heart className="w-6 h-6 md:w-7 md:h-7" />}
            buttonVariant="gradient"
            buttonClassName="!from-pink-600 !via-pink-500 !to-rose-600 hover:!from-pink-500 hover:!via-rose-500 hover:!to-pink-500"
            accentColor="text-pink-200"
            borderColor="border-pink-500/30"
            glowColor="rgba(236, 72, 153, 0.3)"
          />
        )}

        {/* Drawing Animation */}
        {spread.isDrawing && (
          <SpreadDrawingAnimation
            count={5}
            cardColors="from-pink-800 via-pink-700 to-rose-600"
            emoji="💕"
            emojiAnimation={{ scale: [1, 1.3, 1] }}
            emojiClassName="absolute -top-12 text-5xl"
            text="Traukiamos meilės runos..."
            textColor="text-pink-300"
          />
        )}

        {/* Drawn Runes */}
        {spread.drawnRunes.length > 0 && !spread.isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <LoveReadingLayout
              drawnRunes={spread.drawnRunes}
              revealedPositions={spread.revealedPositions}
              onReveal={spread.revealRune}
            />

            {spread.spreadComplete && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* Individual interpretations */}
                {spread.drawnRunes.map((drawn) => (
                  <SpreadInterpretationCard
                    key={drawn.position}
                    drawn={drawn}
                    positionLabels={LOVE_READING_LABELS}
                    accentColor="text-pink-400"
                    borderColor="border-pink-500/30"
                    glowColor="rgba(236, 72, 153, 0.2)"
                  />
                ))}

                {/* Overall interpretation - Meilės Istorija */}
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                <div className="bg-linear-to-br from-pink-900/20 to-purple-900/20 border-2 border-pink-500/40 rounded-xl shadow-lg" style={{ padding: 'clamp(1.25rem, 3vw, 2.5rem)', boxShadow: '0 0 30px rgba(236, 72, 153, 0.4)' }}>
                  <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-pink-400" />
                    <h3 className="font-cinzel font-bold text-pink-300" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.75rem)' }}>
                      Meilės Istorija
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
                      <strong className="text-purple-300">Tu</strong> santykiuose atstovaujamas <strong className="text-pink-300">{getRuneText(spread.drawnRunes, 'you').name}</strong> energija - {getRuneText(spread.drawnRunes, 'you').text}
                    </p>
                    <p>
                      <strong className="text-blue-300">Partneris</strong> atneša <strong className="text-pink-300">{getRuneText(spread.drawnRunes, 'partner').name}</strong> energiją - {getRuneText(spread.drawnRunes, 'partner').text}
                    </p>
                    <p>
                      <strong className="text-pink-300">Jūsų santykių pagrindas</strong> yra <strong className="text-pink-300">{getRuneText(spread.drawnRunes, 'foundation').name}</strong> - {getRuneText(spread.drawnRunes, 'foundation').text} Tai yra tai, kas jus jungia.
                    </p>
                    <p>
                      <strong className="text-yellow-300">Iššūkiai</strong> pasirodo kaip <strong className="text-pink-300">{getRuneText(spread.drawnRunes, 'challenges').name}</strong> - {getRuneText(spread.drawnRunes, 'challenges').text} Tai yra sritys, kuriose reikia augti kartu.
                    </p>
                    <p>
                      <strong className="text-green-300">Santykių potencialas</strong> atskleidžia <strong className="text-pink-300">{getRuneText(spread.drawnRunes, 'potential').name}</strong> - {getRuneText(spread.drawnRunes, 'potential').text} Tai yra jūsų bendros ateities galimybės.
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-pink-500/30">
                    <p className="text-pink-300 text-sm sm:text-base text-center italic font-medium">
                      💕 Meilė yra kelionė, ne tikslas. Leiskite runoms vesti jus abiem. 💕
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
                    title: 'Meilės Dienoraštis',
                    description: 'Užrašykite savo mintis, jausmus ar įžvalgas apie šį meilės būrimą.',
                    placeholder: 'Kaip šis būrimas atspindi mano santykius? Kokias įžvalgas gavau?',
                    borderColor: 'border-pink-600/30',
                    glowColor: 'rgba(236, 72, 153, 0.2)',
                    iconColor: 'text-pink-400',
                    focusColor: 'focus:border-pink-500 focus:ring-pink-500/50',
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
