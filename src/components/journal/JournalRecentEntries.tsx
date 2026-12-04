import { BookOpen } from 'lucide-react'
import type { JournalEntry } from '../../types/database'

interface JournalRecentEntriesProps {
  entries: JournalEntry[]
  selectedDate: string
  onSelectDate: (date: string) => void
}

/** Paskutinių dienoraščio įrašų sąrašas – paspaudus atidaroma įrašo diena */
export function JournalRecentEntries({ entries, selectedDate, onSelectDate }: JournalRecentEntriesProps) {
  if (entries.length === 0) return null

  return (
    <div className="mt-6">
      <h3 className="text-white font-semibold text-sm mb-3 flex items-center gap-2">
        <BookOpen className="w-4 h-4 text-purple-400" />
        Paskutiniai įrašai
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {entries.slice(0, 7).map(entry => (
          <button
            key={entry.id}
            onClick={() => onSelectDate(entry.date)}
            className={`w-full text-left p-3 rounded-lg transition-all ${
              entry.date === selectedDate
                ? 'bg-purple-600/20 border border-purple-500/30'
                : 'bg-gray-800/30 border border-gray-700/30 hover:bg-gray-800/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                {entry.mood && <span className="text-base">{entry.mood}</span>}
                {entry.rune_symbol && <span className="text-amber-400 text-base">{entry.rune_symbol}</span>}
                <span className="text-gray-400 text-xs">
                  {new Date(entry.date + 'T00:00:00').toLocaleDateString('lt-LT', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            </div>
            <p className="text-gray-300 text-sm mt-1 line-clamp-2 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {entry.content}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
