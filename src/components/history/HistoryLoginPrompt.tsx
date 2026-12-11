import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { IconBadge } from '../common/IconBadge'

/** Raginimas prisijungti, kai istoriją bando atidaryti neprisijungęs naudotojas */
export function HistoryLoginPrompt() {
  return (
    <div className="min-h-[calc(100svh-4rem)] py-12 px-4" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="text-center" style={{ width: '100%', maxWidth: '448px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <IconBadge icon={Lock} />
        <h1 className="text-2xl font-cinzel font-bold text-white">Prisijunkite</h1>
        <p className="text-gray-400">Norėdami matyti istoriją, turite prisijungti.</p>
        <Link
          to="/prisijungti"
          className="bg-linear-to-r from-purple-800 via-purple-700 to-violet-600 hover:from-purple-700 hover:via-purple-600 hover:to-violet-500 text-amber-100 font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg shadow-purple-900/30 border border-amber-600/20"
        >
          Prisijungti
        </Link>
      </div>
    </div>
  )
}
