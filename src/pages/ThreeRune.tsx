import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { usePremium } from '../hooks/usePremium'
import { useRunes, useDivinations } from '../hooks/useRunes'
import { useDivinationCount } from '../hooks/useDivinationCount'
import { useToast } from '../hooks/useToast'
import { useSEO } from '../hooks/useSEO'
import { trackThreeRune } from '../lib/analytics'
import type { RuneSpread } from '../types/database'
import { Button } from '../components/common/Button'
import { ReadingBanner } from '../components/common/ReadingBanner'
import { ReadingDisclaimer } from '../components/common/ReadingDisclaimer'
import { Textarea } from '../components/common/Input'
import { RuneCard } from '../components/common/RuneCard'
import { RuneLoader } from '../components/common/RuneLoader'
import { PremiumPaywall } from '../components/premium/PremiumPaywall'
import { ThreeRuneResult } from '../components/reading/ThreeRuneResult'
import { FREE_LIMITS } from '../config/access'
import { FREE_PLAN_TEXT } from '../config/freePlanText'
import { THREE_RUNE_LABELS, THREE_RUNE_POSITIONS, type ThreeRuneDraw } from '../utils/threeRune'
import { addUsage, getUsage, LIFETIME } from '../utils/freeQuota'

export function ThreeRune() {
  useSEO({
    title: 'Trijų Runų Būrimas',
    description: 'Trijų runų būrimas — praeitis, dabartis ir ateitis. Gaukite įžvalgas apie savo gyvenimą per Elder Futhark runų išmintį.',
    keywords: 'trijų runų būrimas, 3 runos, praeitis dabartis ateitis, runų būrimas internetu, Elder Futhark būrimas',
    // Dalinimosi paveikslėlis (1200x630) – iš čia jis patenka ir į statinį HTML (scripts/prerender.mjs)
    image: 'https://www.runes.lt/og-trys-runos.jpg',
    imageAlt: 'Trijų runų būrimas – trys runų akmenys eilėje žvakės šviesoje',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Trijų Runų Būrimas',
      description: 'Trijų runų būrimas atskleidžia praeitį, dabartis ir ateitį per Elder Futhark runas.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })
  const { user } = useAuth()
  const { isPremium, loading: premiumLoading } = usePremium()
  const { runes, loading: runesLoading, getRandomOrientation } = useRunes()
  const { saveThreeRuneSpread, updateDivinationNotes } = useDivinations()
  const past = useDivinationCount('three_rune', !isPremium)
  const toast = useToast()

  const [question, setQuestion] = useState('')
  const [drawnRunes, setDrawnRunes] = useState<ThreeRuneDraw[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [spreadComplete, setSpreadComplete] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notes, setNotes] = useState('')
  const [savingNotes, setSavingNotes] = useState(false)
  const [divinationId, setDivinationId] = useState<string | null>(null)
  // Šios sesijos būrimai – kad riba galiotų ir tada, kai įrašas dar neišsaugotas
  const [doneThisSession, setDoneThisSession] = useState(0)
  // Skaitiklis naršyklėje – kad riba galiotų ir ištrynus būrimą iš istorijos
  const usageKey = `three_rune:${user?.id ?? 'anon'}`

  const limit = FREE_LIMITS.threeRuneTotal
  const limitText = FREE_PLAN_TEXT.threeRune
  const limitReached = !isPremium && Math.max(past.count, doneThisSession, getUsage(usageKey, LIFETIME)) >= limit

  const drawRunes = async () => {
    if (runes.length < 3 || limitReached) return

    setIsDrawing(true)
    setSpreadComplete(false)

    await new Promise(resolve => setTimeout(resolve, 1500))

    const shuffled = [...runes].sort(() => Math.random() - 0.5)
    setDrawnRunes(THREE_RUNE_POSITIONS.map((position, i) => ({
      rune: shuffled[i],
      orientation: getRandomOrientation(),
      revealed: false,
      position,
    })))
    setIsDrawing(false)
  }

  const saveSpread = async () => {
    if (!user) return

    setSaving(true)
    try {
      const runeSpread: RuneSpread[] = drawnRunes.map(r => ({
        rune_id: r.rune.id,
        position: r.position,
        orientation: r.orientation,
      }))

      const result = await saveThreeRuneSpread(user.id, runeSpread, question || undefined)
      if (result?.id) {
        setDivinationId(result.id)
        toast.success('Būrimas išsaugotas!')
      }
    } catch {
      toast.error('Nepavyko išsaugoti būrimo')
    }
    setSaving(false)
  }

  const revealRune = (index: number) => {
    setDrawnRunes(prev => prev.map((r, i) => (i === index ? { ...r, revealed: true } : r)))

    const allRevealed = drawnRunes.every((r, i) => (i === index ? true : r.revealed))
    if (allRevealed && !spreadComplete) {
      setSpreadComplete(true)
      setDoneThisSession(n => n + 1)
      if (!isPremium) addUsage(usageKey, LIFETIME)
      trackThreeRune()
      saveSpread()
    }
  }

  const handleSaveNotes = async () => {
    if (!divinationId) return

    setSavingNotes(true)
    try {
      await updateDivinationNotes(divinationId, notes)
      toast.success('Dienoraštis išsaugotas!')
    } catch {
      toast.error('Nepavyko išsaugoti dienoraščio')
    }
    setSavingNotes(false)
  }

  const reset = () => {
    setDrawnRunes([])
    setQuestion('')
    setSpreadComplete(false)
    setNotes('')
    setDivinationId(null)
  }

  if (runesLoading || premiumLoading || past.loading) {
    return <RuneLoader symbol="ᚦ" color="text-purple-400" />
  }

  const showStart = drawnRunes.length === 0 && !isDrawing

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}
        >
          {showStart && <ReadingBanner name="trys-runos" />}
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-white">
            Trijų Runų Išdėstymas
          </h1>
          <p className="text-gray-400 text-lg">
            Praeitis • Dabartis • Ateitis
          </p>
        </motion.div>

        {/* Neprisijungęs lankytojas – kvietimas registruotis */}
        {showStart && !user && (
          <PremiumPaywall
            inline
            reason="signup_required"
            title="Būrimas registruotiems nariams"
            description={`Sukurkite nemokamą paskyrą – joje jūsų laukia ${limitText}. Arba rinkitės Premium ir burkite neribotai.`}
            secondary={{ to: '/prisijungti', label: 'Sukurti nemokamą paskyrą' }}
          />
        )}

        {/* Nemokamas išbandymas panaudotas */}
        {showStart && user && limitReached && (
          <PremiumPaywall
            inline
            reason="limit_reached"
            title="Nemokamas būrimas jau panaudotas"
            description={`Nemokamame plane – ${limitText} išbandymui. Gaukite Premium ir traukite tris runas kada tik norite.`}
          />
        )}

        {showStart && user && !limitReached && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ maxWidth: '500px', margin: '0 auto' }}
          >
            <div className="mb-8">
              <Textarea
                label="Jūsų klausimas"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Apie ką norite sužinoti?"
                variant="glow"
                inputSize="lg"
                rows={5}
              />
            </div>

            <motion.div
              whileHover={{ scale: question.trim() ? 1.05 : 1 }}
              whileTap={{ scale: question.trim() ? 0.95 : 1 }}
            >
              <Button onClick={drawRunes} disabled={!question.trim()} size="xl">
                <Sparkles className="w-6 h-6 md:w-7 md:h-7" />
                Traukti Runas
              </Button>
            </motion.div>
            {!isPremium && (
              <p className="mt-4 text-center text-sm text-gray-400">
                Nemokamame plane – {limitText} išbandymui.{' '}
                <Link to="/premium" className="font-semibold text-amber-400 hover:text-amber-300">
                  Neribotai su Premium
                </Link>
              </p>
            )}
            <ReadingDisclaimer />
          </motion.div>
        )}

        {isDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="flex justify-center gap-6 relative">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ rotateY: [0, 180, 360], scale: [1, 1.05, 1] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  className="w-20 h-32 sm:w-28 sm:h-40 bg-linear-to-br from-purple-800 via-purple-700 to-violet-600 rounded-xl shadow-lg shadow-purple-900/40 border border-purple-500/30"
                />
              ))}
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-12 text-5xl text-amber-400/40"
                aria-hidden="true"
              >
                ᛉ
              </motion.div>
            </div>
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-purple-300 mt-8 text-lg font-medium"
            >
              Traukiamos runos...
            </motion.p>
          </motion.div>
        )}

        {drawnRunes.length > 0 && !isDrawing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-3 gap-4 md:gap-12 justify-items-center" style={{ marginBottom: '5rem' }}>
              {drawnRunes.map((drawn, index) => (
                <RuneCard
                  key={drawn.position}
                  rune={drawn.rune}
                  orientation={drawn.orientation}
                  revealed={drawn.revealed}
                  onReveal={() => revealRune(index)}
                  label={THREE_RUNE_LABELS[drawn.position].label}
                  size="md"
                />
              ))}
            </div>

            {spreadComplete && (
              <ThreeRuneResult
                drawnRunes={drawnRunes}
                question={question}
                canWriteNotes={!!user}
                notes={notes}
                onNotesChange={setNotes}
                onSaveNotes={handleSaveNotes}
                notesDisabled={!divinationId}
                savingNotes={savingNotes}
                saving={saving}
                onReset={reset}
              />
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}
