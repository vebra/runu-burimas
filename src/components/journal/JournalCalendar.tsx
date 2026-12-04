import { useMemo } from 'react'
import type { Dispatch, SetStateAction } from 'react'
import { ChevronLeft, ChevronRight, Star, Lock, Crown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { JournalStats } from '../../hooks/useJournal'
import type { JournalEntry } from '../../types/database'
import { localDateKey } from '../../utils/freeQuota'
import { JournalStatsPanel } from './JournalStatsPanel'

interface JournalCalendarProps {
  calendarMonth: Date
  onCalendarMonthChange: Dispatch<SetStateAction<Date>>
  monthEntries: JournalEntry[]
  selectedDate: string
  onSelectDate: (date: string) => void
  isPremium: boolean
  stats: JournalStats | null
  showStats: boolean
  onToggleStats: () => void
}

/** Dienoraščio kalendoriaus stulpelis: mėnesio navigacija, dienų tinklelis, statistika ir Premium kvietimas */
export function JournalCalendar({
  calendarMonth,
  onCalendarMonthChange,
  monthEntries,
  selectedDate,
  onSelectDate,
  isPremium,
  stats,
  showStats,
  onToggleStats,
}: JournalCalendarProps) {
  // Mėnesio dienos su tuščiais langeliais pradžioje
  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear()
    const month = calendarMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startPad = (firstDay.getDay() + 6) % 7 // savaitė prasideda pirmadienį
    const days: (number | null)[] = []
    for (let i = 0; i < startPad; i++) days.push(null)
    for (let d = 1; d <= lastDay.getDate(); d++) days.push(d)
    return days
  }, [calendarMonth])

  const entryDates = useMemo(() => {
    return new Set(monthEntries.map(e => e.date))
  }, [monthEntries])

  const today = localDateKey()

  return (
    <>
      <div
        className="bg-gray-800/50 border border-purple-500/30 rounded-xl"
        style={{ padding: '1.25rem' }}
      >
        {/* Mėnesio navigacija */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => onCalendarMonthChange(prev => new Date(prev.getFullYear(), prev.getMonth() - 1))}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700/50 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-white font-semibold text-sm capitalize">
            {calendarMonth.toLocaleDateString('lt-LT', { year: 'numeric', month: 'long' })}
          </span>
          <button
            onClick={() => onCalendarMonthChange(prev => new Date(prev.getFullYear(), prev.getMonth() + 1))}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-700/50 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Savaitės dienų antraštės */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {['Pr', 'An', 'Tr', 'Kt', 'Pn', 'Št', 'Sk'].map(d => (
            <div key={d} className="text-center text-gray-500 text-xs font-medium py-1">{d}</div>
          ))}
        </div>

        {/* Dienos */}
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, i) => {
            if (day === null) return <div key={`pad-${i}`} />
            const dateStr = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const hasEntry = entryDates.has(dateStr)
            const isSelected = dateStr === selectedDate
            const isToday = dateStr === today

            return (
              <button
                key={dateStr}
                onClick={() => onSelectDate(dateStr)}
                className={`relative w-full aspect-square rounded-lg text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-purple-600 text-white'
                    : isToday
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                {day}
                {hasEntry && (
                  <div className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-amber-400'
                  }`} />
                )}
              </button>
            )
          })}
        </div>

        {/* Statistikos mygtukas */}
        {isPremium && (
          <button
            onClick={onToggleStats}
            className="w-full mt-4 py-2.5 text-sm text-purple-300 hover:text-purple-200 bg-purple-500/10 hover:bg-purple-500/20 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4" />
            {showStats ? 'Slėpti statistiką' : 'Rodyti statistiką'}
          </button>
        )}
      </div>

      {/* Statistikos panelė */}
      <JournalStatsPanel stats={stats} showStats={showStats} isPremium={isPremium} />

      {/* Premium kvietimas nemokamam planui */}
      {!isPremium && (
        <div
          className="mt-4 rounded-xl text-center"
          style={{
            padding: '1rem',
            background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.08), rgba(147, 51, 234, 0.08))',
            border: '1px solid rgba(217, 119, 6, 0.2)',
          }}
        >
          <Lock className="w-5 h-5 text-amber-400 mx-auto mb-2" />
          <p className="text-gray-400 text-xs mb-2">Statistika ir neriboti įrašai su Premium</p>
          <Link
            to="/premium"
            className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 text-xs font-semibold transition-colors"
          >
            <Crown className="w-3.5 h-3.5" />
            Gauti Premium
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      )}
    </>
  )
}
