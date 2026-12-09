import type { ReactNode } from 'react'
import { Instagram } from 'lucide-react'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../config/social'
import { trackSocialClick } from '../../lib/analytics'

interface InstagramFollowProps {
  /** Dekoratyvus ženklas eilutės pradžioje, pvz. „✨" */
  emoji: string
  /** Tekstas prieš kvietimą „sek @rununamai" */
  children: ReactNode
  /** Tekstas po paskyros vardo, pvz. „, kad nepraleistum…" */
  after?: ReactNode
  /** Vieta svetainėje – pagal ją GA atskiria, iš kur paspausta */
  placement: string
  className?: string
}

/** Kvietimas sekti Instagram paskyrą – visa eilutė yra nuoroda, atsidaranti naujame lange */
export function InstagramFollow({ emoji, children, after, placement, className = '' }: InstagramFollowProps) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener"
      onClick={() => trackSocialClick('instagram', placement)}
      className={`group flex items-center justify-center gap-3 rounded-xl border border-amber-500/20 bg-purple-900/20 px-5 py-4 text-center text-sm leading-relaxed text-gray-300 transition-colors hover:border-amber-500/40 hover:bg-purple-900/30 sm:text-base ${className}`}
    >
      <Instagram className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
      <span>
        <span aria-hidden="true">{emoji} </span>
        {children} — sek{' '}
        <strong className="font-semibold text-amber-300 underline-offset-4 group-hover:underline">{INSTAGRAM_HANDLE}</strong>
        {after}
        <span className="sr-only"> (atsidaro naujame lange)</span>
      </span>
    </a>
  )
}
