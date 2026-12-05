import { Lock } from 'lucide-react'
import { RuneCard } from '../common/RuneCard'
import type { YearMonth } from '../../hooks/useYearRunes'

interface YearRuneGridProps {
  months: YearMonth[]
  /** Einamojo mėnesio numeris (0–11), jei rodomi einamieji metai */
  currentMonth: number | null
  onReveal: (index: number) => void
  /** Kur veda užrakinto mėnesio paspaudimas (Premium pasiūlymo inkaras) */
  lockedHref: string
}

const PLACEHOLDER = 'flex h-36 w-24 flex-col items-center justify-center gap-2 rounded-xl border-2 text-center transition-colors'

/** 12 mėnesių kortelių tinklelis: atverčiamos runos, užrakinti ir dar neištraukti mėnesiai */
export function YearRuneGrid({ months, currentMonth, onReveal, lockedHref }: YearRuneGridProps) {
  return (
    <div className="grid grid-cols-3 justify-items-center gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-6">
      {months.map((month) => (
        <div key={month.index} className="flex flex-col items-center gap-2">
          {month.draw ? (
            <RuneCard
              rune={month.draw.rune}
              orientation={month.draw.orientation}
              revealed={month.revealed}
              onReveal={() => onReveal(month.index)}
              label={month.name}
              size="sm"
            />
          ) : (
            <>
              <span className="text-sm font-medium tracking-wide text-amber-400/70">{month.name}</span>
              {month.locked ? (
                <a
                  href={lockedHref}
                  aria-label={`${month.name} – atrakinama su Premium`}
                  className={`${PLACEHOLDER} border-amber-500/30 bg-gray-900/70 text-amber-400/80 hover:border-amber-400/60 hover:text-amber-300`}
                >
                  <Lock className="h-6 w-6" aria-hidden="true" />
                  <span className="text-xs font-semibold">Premium</span>
                </a>
              ) : (
                <div className={`${PLACEHOLDER} border-dashed border-purple-500/40 bg-purple-900/10 text-purple-300/60`} aria-label={`${month.name} – runa dar neištraukta`}>
                  <span className="text-3xl" aria-hidden="true">ᛃ</span>
                </div>
              )}
            </>
          )}
          {currentMonth === month.index && (
            <span className="rounded-full border border-amber-500/50 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
              Šis mėnuo
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
