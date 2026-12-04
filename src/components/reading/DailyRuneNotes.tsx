import { useState } from 'react'
import { BookOpen, Save } from 'lucide-react'
import { Button } from '../common/Button'
import { useToast } from '../../hooks/useToast'

interface DailyRuneNotesProps {
  dailyRuneId: string | null
  initialReflection: string
  initialNotes: string
  onSaveReflection: (id: string, text: string) => Promise<void>
  onSaveNotes: (id: string, text: string) => Promise<void>
}

const TEXTAREA_CLASS =
  'w-full bg-gray-900/50 border-2 border-gray-700 rounded-lg p-4 sm:p-6 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/50 transition-colors resize-none text-lg sm:text-xl shadow-lg'

/** Dienos runos refleksija ir dienoraštis (tik prisijungusiems) */
export function DailyRuneNotes({ dailyRuneId, initialReflection, initialNotes, onSaveReflection, onSaveNotes }: DailyRuneNotesProps) {
  const toast = useToast()
  const [reflection, setReflection] = useState(initialReflection)
  const [notes, setNotes] = useState(initialNotes)
  const [savingReflection, setSavingReflection] = useState(false)
  const [savingNotes, setSavingNotes] = useState(false)

  const saveReflection = async () => {
    if (!dailyRuneId) return
    setSavingReflection(true)
    try {
      await onSaveReflection(dailyRuneId, reflection)
      toast.success('Refleksija išsaugota!')
    } catch {
      toast.error('Nepavyko išsaugoti refleksijos')
    }
    setSavingReflection(false)
  }

  const saveNotes = async () => {
    if (!dailyRuneId) return
    setSavingNotes(true)
    try {
      await onSaveNotes(dailyRuneId, notes)
      toast.success('Dienoraštis išsaugotas!')
    } catch {
      toast.error('Nepavyko išsaugoti dienoraščio')
    }
    setSavingNotes(false)
  }

  return (
    <>
      <div
        className="bg-gray-800/50 border-2 border-purple-500/30 rounded-xl shadow-lg"
        style={{ padding: 'clamp(1.25rem, 4vw, 2rem)', boxShadow: '0 0 30px rgba(147, 51, 234, 0.2)' }}
      >
        <h3 className="text-xl font-cinzel font-semibold text-amber-200" style={{ marginBottom: '1.5rem' }}>
          Jūsų Refleksija
        </h3>
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Užrašykite savo mintis apie šios dienos runą..."
          aria-label="Refleksija apie šios dienos runą"
          className={TEXTAREA_CLASS}
          style={{ height: '150px', boxShadow: '0 0 20px rgba(107, 114, 128, 0.2)' }}
        />
        <Button onClick={saveReflection} loading={savingReflection} disabled={!dailyRuneId} size="lg" className="mt-6">
          <Save className="w-5 h-5 md:w-6 md:h-6" />
          Išsaugoti
        </Button>
      </div>

      <div
        className="bg-gray-800/50 border-2 border-amber-600/30 rounded-xl shadow-lg"
        style={{ padding: 'clamp(1.25rem, 4vw, 2rem)', boxShadow: '0 0 30px rgba(217, 119, 6, 0.2)' }}
      >
        <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
          <BookOpen className="w-5 h-5 text-amber-400" aria-hidden="true" />
          <h3 className="text-xl font-cinzel font-semibold text-amber-200">Dienoraštis</h3>
        </div>
        <p className="text-gray-400 text-sm" style={{ marginBottom: '1rem' }}>
          Užrašykite savo patirtis, įžvalgas ar pastebėjimus apie šią dieną.
        </p>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ką šiandien patyriau? Kokios mintys kilo? Kaip runa atspindi mano dieną?"
          aria-label="Dienoraščio įrašas apie šią dieną"
          className={TEXTAREA_CLASS}
          style={{ height: '200px', boxShadow: '0 0 20px rgba(107, 114, 128, 0.2)' }}
        />
        <Button onClick={saveNotes} loading={savingNotes} disabled={!dailyRuneId} variant="secondary" size="lg" className="mt-6">
          <Save className="w-5 h-5 md:w-6 md:h-6" />
          Išsaugoti Dienoraštį
        </Button>
      </div>
    </>
  )
}
