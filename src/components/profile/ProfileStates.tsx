import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { IconBadge } from '../common/IconBadge'
import { ProfileStatsSkeleton, DivinationHistorySkeleton } from '../common/Skeleton'

/** Kvietimas prisijungti, kai profilį atidaro neprisijungęs lankytojas */
export function ProfileLoginPrompt() {
  return (
    <div className="min-h-[calc(100svh-4rem)] py-12 px-4" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="text-center" style={{ width: '100%', maxWidth: '448px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        <IconBadge icon={Lock} />
        <h1 className="text-2xl font-cinzel font-bold text-white">
          Prisijunkite
        </h1>
        <p className="text-gray-400">
          Norėdami matyti profilį, turite prisijungti.
        </p>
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

/** Profilio puslapio griaučiai, rodomi kol kraunami duomenys */
export function ProfileSkeleton() {
  return (
    <div className="px-4" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 'clamp(2rem, 5vw, 3.5rem)', paddingBottom: '6rem' }}>
      <div style={{ width: '100%', maxWidth: '672px' }}>
        {/* Profilio antraštės griaučiai */}
        <div className="text-center mb-10 mt-8">
          <div className="w-20 h-20 bg-gray-800/50 rounded-full mx-auto mb-4 animate-pulse" />
          <div className="h-8 w-40 bg-gray-800/50 rounded mx-auto mb-2 animate-pulse" />
          <div className="h-4 w-48 bg-gray-800/50 rounded mx-auto animate-pulse" />
        </div>

        {/* Statistikos griaučiai */}
        <div className="mb-10">
          <ProfileStatsSkeleton />
        </div>

        {/* Pasiekimų griaučiai */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-10">
          <div className="h-6 w-32 bg-gray-700/50 rounded mb-4 animate-pulse" />
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-900/30 border border-gray-700 rounded-lg p-3">
                <div className="h-8 w-8 bg-gray-700/50 rounded mx-auto mb-2 animate-pulse" />
                <div className="h-4 w-20 bg-gray-700/50 rounded mx-auto mb-1 animate-pulse" />
                <div className="h-3 w-24 bg-gray-700/50 rounded mx-auto animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* Istorijos griaučiai */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <div className="h-6 w-40 bg-gray-700/50 rounded mb-4 animate-pulse" />
          <DivinationHistorySkeleton />
        </div>
      </div>
    </div>
  )
}
