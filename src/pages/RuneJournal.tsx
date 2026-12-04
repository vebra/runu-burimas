import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useJournal } from '../hooks/useJournal'
import type { JournalStats } from '../hooks/useJournal'
import { usePremium } from '../hooks/usePremium'
import { useRunes } from '../hooks/useRunes'
import { trackJournalEntry } from '../lib/analytics'
import { useSEO } from '../hooks/useSEO'
import { useToast } from '../hooks/useToast'
import { RuneLoader } from '../components/common/RuneLoader'
import { JournalCalendar } from '../components/journal/JournalCalendar'
import { JournalEditor } from '../components/journal/JournalEditor'
import { JournalRecentEntries } from '../components/journal/JournalRecentEntries'
import { FREE_ENTRIES_PER_MONTH, FREE_ENTRIES_TEXT } from '../components/journal/journalData'
import type { Rune, JournalEntry } from '../types/database'
import { localDateKey } from '../utils/freeQuota'

export function RuneJournal() {
  const { user } = useAuth()
  const { runes, loading: runesLoading } = useRunes()
  const { isPremium } = usePremium()
  const { entries, loading, saving, fetchEntries, fetchEntry, saveEntry, deleteEntry, getMonthEntries, getStats } = useJournal()
  const toast = useToast()

  const [selectedDate, setSelectedDate] = useState(() => localDateKey())
  const [content, setContent] = useState('')
  const [mood, setMood] = useState<string | null>(null)
  const [selectedRune, setSelectedRune] = useState<Rune | null>(null)
  const [showRunePicker, setShowRunePicker] = useState(false)
  const [calendarMonth, setCalendarMonth] = useState(() => new Date())
  const [monthEntries, setMonthEntries] = useState<JournalEntry[]>([])
  const [stats, setStats] = useState<JournalStats | null>(null)
  const [showStats, setShowStats] = useState(false)
  const [currentEntry, setCurrentEntry] = useState<JournalEntry | null>(null)
  const [monthEntriesCount, setMonthEntriesCount] = useState(0)

  useSEO({
    title: 'Runų Dienoraštis',
    description: 'Asmeninis mistinis dienoraštis — užrašykite mintis, priskirkite dienos runą ir stebėkite savo dvasinę kelionę.',
    keywords: 'runų dienoraštis, dvasinis dienoraštis, nuotaikų sekimas, dienos runa, asmeninis dienoraštis, mistinis žurnalas',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Runų Dienoraštis',
      description: 'Asmeninis runų dienoraštis su nuotaikų sekimu ir statistika.',
      isPartOf: { '@type': 'WebApplication', name: 'Runų Būrimas' },
    },
  })

  // Fetch entries on mount
  useEffect(() => {
    if (user) {
      fetchEntries(user.id)
      loadMonthEntries()
      getStats(user.id).then(setStats)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id])

  // Pasirinktos dienos įrašas. Perkraunamas ir užsikrovus runoms – kitaip įrašo runa liktų nerasta
  // ir atnaujinant įrašą būtų ištrinta.
  useEffect(() => {
    if (user) {
      loadDateEntry()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, user?.id, runes.length])

  // Load month entries when calendar changes
  useEffect(() => {
    if (user) {
      loadMonthEntries()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calendarMonth, user?.id])

  async function loadDateEntry() {
    if (!user) return
    const entry = await fetchEntry(user.id, selectedDate)
    setCurrentEntry(entry)
    if (entry) {
      setContent(entry.content)
      setMood(entry.mood)
      if (entry.rune_id && entry.rune_name && entry.rune_symbol) {
        const rune = runes.find(r => r.id === entry.rune_id)
        setSelectedRune(rune || null)
      } else {
        setSelectedRune(null)
      }
    } else {
      setContent('')
      setMood(null)
      setSelectedRune(null)
    }
  }

  async function loadMonthEntries() {
    if (!user) return
    const year = calendarMonth.getFullYear()
    const month = calendarMonth.getMonth() + 1
    const data = await getMonthEntries(user.id, year, month)
    setMonthEntries(data)

    // Count entries this month for free limit
    const now = new Date()
    if (year === now.getFullYear() && month === now.getMonth() + 1) {
      setMonthEntriesCount(data.length)
    }
  }

  const isAtFreeLimit = !isPremium && monthEntriesCount >= FREE_ENTRIES_PER_MONTH && !currentEntry

  const handleSave = async () => {
    if (!user || !content.trim()) return

    if (isAtFreeLimit) {
      toast.error(`Nemokamame plane – ${FREE_ENTRIES_TEXT}. Gaukite Premium neribotiems įrašams!`)
      return
    }

    const result = await saveEntry(user.id, {
      date: selectedDate,
      content: content.trim(),
      mood,
      rune_id: selectedRune?.id || null,
      rune_name: selectedRune?.name || null,
      rune_symbol: selectedRune?.symbol || null,
    })

    if (result) {
      setCurrentEntry(result)
      trackJournalEntry(mood, !!selectedRune)
      toast.success('Dienoraštis išsaugotas!')
      loadMonthEntries()
      getStats(user.id).then(setStats)
    } else {
      toast.error('Nepavyko išsaugoti')
    }
  }

  const handleDelete = async () => {
    if (!currentEntry) return
    const ok = await deleteEntry(currentEntry.id)
    if (ok) {
      setCurrentEntry(null)
      setContent('')
      setMood(null)
      setSelectedRune(null)
      toast.success('Įrašas ištrintas')
      loadMonthEntries()
      if (user) getStats(user.id).then(setStats)
    }
  }

  if (!user) {
    return (
      <div className="px-4 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: 'clamp(6rem, 20vw, 12rem)' }}>
        <BookOpen className="w-16 h-16 text-purple-400 mx-auto" />
        <h1 className="text-3xl font-cinzel font-bold text-white">Runų Dienoraštis</h1>
        <p className="text-gray-400 max-w-md">Prisijunkite, kad galėtumėte rašyti savo asmeninį runų dienoraštį.</p>
        <Link
          to="/prisijungti"
          className="inline-flex items-center gap-2 bg-linear-to-r from-purple-700 to-violet-600 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-lg shadow-purple-500/20 hover:from-purple-600 hover:to-violet-500"
        >
          Prisijungti
        </Link>
      </div>
    )
  }

  if (runesLoading || loading) return <RuneLoader symbol="ᛈ" />

  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '2rem', marginTop: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
        >
          <div className="flex items-center justify-center gap-3">
            <BookOpen className="w-7 h-7 text-amber-400" />
            <h1 className="text-3xl md:text-4xl font-cinzel font-bold text-white">
              Runų Dienoraštis
            </h1>
          </div>
          <p className="text-gray-400 text-base">
            Užrašykite savo mintis ir stebėkite dvasinę kelionę
          </p>
          {!isPremium && (
            <p className="text-amber-400/70 text-sm">
              Nemokamas planas: {FREE_ENTRIES_TEXT} (panaudota {Math.min(monthEntriesCount, FREE_ENTRIES_PER_MONTH)}/{FREE_ENTRIES_PER_MONTH})
            </p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left: Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-1"
          >
            <JournalCalendar
              calendarMonth={calendarMonth}
              onCalendarMonthChange={setCalendarMonth}
              monthEntries={monthEntries}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              isPremium={isPremium}
              stats={stats}
              showStats={showStats}
              onToggleStats={() => setShowStats(!showStats)}
            />
          </motion.div>

          {/* Right: Editor */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:col-span-2"
          >
            <JournalEditor
              selectedDate={selectedDate}
              currentEntry={currentEntry}
              runes={runes}
              mood={mood}
              onMoodChange={setMood}
              selectedRune={selectedRune}
              onSelectedRuneChange={setSelectedRune}
              showRunePicker={showRunePicker}
              onShowRunePickerChange={setShowRunePicker}
              content={content}
              onContentChange={setContent}
              isAtFreeLimit={isAtFreeLimit}
              saving={saving}
              onSave={handleSave}
              onDelete={handleDelete}
            />

            {/* Recent entries */}
            <JournalRecentEntries
              entries={entries}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
