import { Hourglass } from 'lucide-react'
import { KUCIOS_DAYS, type KuciosWindow } from '../../config/seasonal'
import { pluralLt } from '../../utils/plural'
import { IS_PRERENDER } from '../../lib/prerender'

/** Būsena, kai Kūčių būrimas uždarytas: kiek dienų liko iki atsivėrimo */
export function KuciosCountdown({ kucios }: { kucios: KuciosWindow }) {
  const { state, daysLeft, opensAt } = kucios
  const openDate = `${opensAt.getFullYear()} m. gruodžio ${KUCIOS_DAYS.first} d.`

  return (
    <div
      className="mx-auto flex max-w-xl flex-col items-center gap-4 rounded-2xl border-2 border-purple-500/40 bg-purple-900/20 px-5 py-8 text-center sm:px-8"
      style={{ boxShadow: '0 0 40px rgba(147, 51, 234, 0.2)' }}
    >
      <Hourglass className="h-9 w-9 text-amber-400" aria-hidden="true" />
      {/* Dienų skaičius statiniame HTML pasentų jau kitą dieną po diegimo, todėl ten rodoma tik data */}
      {!IS_PRERENDER && state === 'after' && <p className="text-base text-gray-300">Šių metų Kūčių būrimas jau baigėsi.</p>}
      {!IS_PRERENDER && (
        <p className="font-cinzel text-2xl font-bold text-white sm:text-3xl">
          {daysLeft === 1 ? (
            'Atsivers jau rytoj'
          ) : (
            <>
              Atsivers po <span className="text-amber-300">{daysLeft}</span>{' '}
              {pluralLt(daysLeft, ['dienos', 'dienų', 'dienų'])}
            </>
          )}
        </p>
      )}
      <p className="text-base leading-relaxed text-gray-300">
        Kūčių būrimas atviras tik tris dienas per metus – gruodžio {KUCIOS_DAYS.first}–{KUCIOS_DAYS.last} d.
        Artimiausias – {openDate}
      </p>
    </div>
  )
}
