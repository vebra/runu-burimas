import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { History, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useSEO } from '../hooks/useSEO'
import { useRunes } from '../hooks/useRunes'
import { supabase } from '../lib/supabase'
import { useToast } from '../hooks/useToast'
import { usePremium } from '../hooks/usePremium'
import { FREE_LIMITS } from '../config/access'
import { HistoryItemCard } from '../components/history/HistoryItemCard'
import { HistoryLockedCard } from '../components/history/HistoryLockedCard'
import { HistoryLoginPrompt } from '../components/history/HistoryLoginPrompt'
import type { DailyRuneRecord, DivinationRecord, HistoryItem } from '../components/history/historyData'
import { RuneStone } from '../components/common/RuneStone'

export function ReadingHistory() {
  useSEO({
    title: 'Būrimų Istorija',
    description: 'Jūsų visų atliktų Elder Futhark runų būrimų ir kasdienių runų istorija.',
    noindex: true,
  })
  const { user } = useAuth()
  const { runes } = useRunes()
  const { isPremium, loading: premiumLoading } = usePremium()
  const toast = useToast()
  const hasFetched = useRef(false)

  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'divinations' | 'daily'>('all')
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    if (!user || hasFetched.current) return
    hasFetched.current = true
    loadHistory()
    // loadHistory kviečiama vieną kartą prisijungus (saugo hasFetched) – į priklausomybes neįtraukiama sąmoningai
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const loadHistory = async () => {
    if (!user) return
    setLoading(true)
    try {
      const [divRes, dailyRes] = await Promise.all([
        supabase
          .from('divinations')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(50),
        supabase
          .from('daily_runes')
          .select('*')
          .eq('user_id', user.id)
          .order('date', { ascending: false })
          .limit(50),
      ])

      const items: HistoryItem[] = []

      if (divRes.data) {
        for (const d of divRes.data) {
          items.push({ type: 'divination', data: d as DivinationRecord, date: d.created_at })
        }
      }

      if (dailyRes.data) {
        for (const d of dailyRes.data) {
          items.push({ type: 'daily', data: d as DailyRuneRecord, date: d.created_at })
        }
      }

      items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      setHistory(items)
    } catch {
      toast.error('Nepavyko užkrauti istorijos')
    }
    setLoading(false)
  }

  const handleDelete = async (item: HistoryItem) => {
    const id = item.type === 'divination' ? item.data.id : item.data.id
    setDeleting(id)
    try {
      const table = item.type === 'divination' ? 'divinations' : 'daily_runes'
      const { data, error } = await supabase.from(table).delete().eq('id', id).select('id')
      if (error) throw error
      // Jei prieigos taisyklės trinti neleidžia, klaidos nėra – tiesiog neištrinama nė viena eilutė
      if (!data || data.length === 0) throw new Error('Įrašas neištrintas')
      setHistory(prev => prev.filter(h => {
        const hId = h.type === 'divination' ? h.data.id : h.data.id
        return hId !== id
      }))
      toast.success('Įrašas ištrintas')
    } catch {
      toast.error('Nepavyko ištrinti')
    }
    setDeleting(null)
  }

  const filtered = history.filter(item => {
    if (filter === 'all') return true
    if (filter === 'divinations') return item.type === 'divination'
    return item.type === 'daily'
  })

  // Nemokamas planas mato tik kelis naujausius įrašus – pilna istorija yra Premium funkcija
  const visible = isPremium || premiumLoading ? filtered : filtered.slice(0, FREE_LIMITS.historyItems)
  const lockedCount = filtered.length - visible.length

  if (!user) {
    return <HistoryLoginPrompt />
  }

  return (
    <div className="px-4 pt-8 md:pt-14 pb-24" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '768px' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-purple-900/50 border border-purple-500/30">
            <History className="w-7 h-7 text-purple-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-cinzel font-bold text-white">
            Būrimų Istorija
          </h1>
          <p className="text-gray-400 text-base">
            Jūsų visi atlikti būrimai ir kasdienės runos
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 justify-center flex-wrap"
          style={{ marginBottom: '2rem' }}
        >
          {[
            { key: 'all' as const, label: 'Visi', count: history.length },
            { key: 'divinations' as const, label: 'Būrimai', count: history.filter(h => h.type === 'divination').length },
            { key: 'daily' as const, label: 'Kasdienės', count: history.filter(h => h.type === 'daily').length },
          ].map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/30'
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white border border-gray-700'
              }`}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </motion.div>

        {/* Loading */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="bg-gray-800/50 border border-gray-700 rounded-xl p-5 animate-pulse">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gray-700/50 rounded-lg" />
                  <div className="flex-1">
                    <div className="h-5 w-40 bg-gray-700/50 rounded mb-2" />
                    <div className="h-3 w-24 bg-gray-700/50 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <RuneStone width={80} className="mx-auto mb-4 block w-20" />
            <h3 className="text-xl font-cinzel font-semibold text-white mb-2">
              Istorija tuščia
            </h3>
            <p className="text-gray-400 mb-6">
              Atlikite pirmą būrimą ir jis atsiras čia!
            </p>
            <Link
              to="/trys-runos"
              className="inline-flex items-center gap-2 bg-linear-to-r from-purple-800 via-purple-700 to-violet-600 text-amber-100 font-semibold py-3 px-6 rounded-lg transition-all shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              Pradėti būrimą
            </Link>
          </motion.div>
        )}

        {/* History list */}
        {!loading && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <AnimatePresence>
              {visible.map((item, index) => {
                const id = item.type === 'divination' ? item.data.id : item.data.id
                const isExpanded = expandedId === id

                return (
                  <HistoryItemCard
                    key={id}
                    item={item}
                    index={index}
                    isExpanded={isExpanded}
                    isDeleting={deleting === id}
                    runes={runes}
                    onToggle={() => setExpandedId(isExpanded ? null : id)}
                    onDelete={isPremium ? () => handleDelete(item) : undefined}
                  />
                )
              })}
            </AnimatePresence>

            {lockedCount > 0 && <HistoryLockedCard lockedCount={lockedCount} />}
          </div>
        )}
      </div>
    </div>
  )
}
