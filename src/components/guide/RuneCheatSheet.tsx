import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useRunes } from '../../hooks/useRunes'
import { RUNE_SLUGS } from '../../utils/runeCards'
import type { Rune } from '../../types/database'

/** Runos pagal aettą, išlaikant Elder Futhark eilės tvarką */
function groupByAett(runes: Rune[]): { aett: string; runes: Rune[] }[] {
  const groups: { aett: string; runes: Rune[] }[] = []
  for (const rune of runes) {
    const aett = rune.aett ?? ''
    const group = groups.find((g) => g.aett === aett)
    if (group) group.runes.push(rune)
    else groups.push({ aett, runes: [rune] })
  }
  return groups
}

function LibraryLink() {
  return (
    <Link
      to="/biblioteka"
      className="group inline-flex items-center gap-2 font-medium text-amber-300 underline-offset-4 transition-colors hover:text-amber-200 hover:underline"
    >
      Visos reikšmės runų bibliotekoje
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}

/**
 * Visos 24 runos vienu žvilgsniu: simbolis, pavadinimas ir trys raktiniai žodžiai. Kiekviena runa veda
 * į savo aprašymą bibliotekoje. Duomenys – iš tos pačios runų lentelės kaip ir visoje svetainėje.
 */
export function RuneCheatSheet() {
  const { runes, loading } = useRunes()

  if (loading) {
    return (
      <div className="h-40 animate-pulse rounded-2xl border border-purple-500/20 bg-purple-900/10" role="status" aria-label="Kraunamos runos" />
    )
  }

  // Runų gauti nepavyko – gidas lieka pilnas, tik be lentelės
  if (runes.length === 0) {
    return (
      <p className="text-center">
        <LibraryLink />
      </p>
    )
  }

  return (
    <div className="rounded-2xl border border-amber-600/20 bg-gray-900/60 p-5 sm:p-8">
      <h3 className="text-center font-cinzel text-xl font-semibold text-amber-300">Visos {runes.length} runos vienu žvilgsniu</h3>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm leading-relaxed text-gray-400">
        Trys raktiniai kiekvienos runos žodžiai. Paspauskite runą – bibliotekoje atsivers visa jos reikšmė.
      </p>

      {groupByAett(runes).map((group) => (
        <div key={group.aett} className="mt-7">
          {group.aett && (
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">{group.aett} aettas</h4>
          )}
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {group.runes.map((rune) => (
              <li key={rune.id}>
                <Link
                  to={`/biblioteka#${RUNE_SLUGS[rune.position - 1] ?? ''}`}
                  className="flex h-full flex-col items-center rounded-xl border border-purple-500/20 bg-purple-900/10 px-2 py-3 text-center transition-colors hover:border-amber-500/40 hover:bg-purple-900/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                >
                  <span className="font-runic text-3xl leading-none text-amber-400" aria-hidden="true">
                    {rune.symbol}
                  </span>
                  <span className="mt-2 font-cinzel text-base font-semibold text-white">{rune.name}</span>
                  <span className="mt-1 text-xs leading-snug text-gray-400">{rune.keywords.slice(0, 3).join(', ').toLowerCase()}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <p className="mt-7 text-center text-sm">
        <LibraryLink />
      </p>
    </div>
  )
}
