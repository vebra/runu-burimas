import type { LucideIcon } from 'lucide-react'

/** Apvalus auksinis ženklas su ikona – tuščioms būsenoms ir kvietimams prisijungti */
export function IconBadge({ icon: Icon, className = '' }: { icon: LucideIcon; className?: string }) {
  return (
    <span
      className={`flex h-20 w-20 items-center justify-center rounded-full border-2 border-amber-500/40 bg-linear-to-br from-amber-500/20 to-purple-500/20 ${className}`}
      style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.15)' }}
      aria-hidden="true"
    >
      <Icon className="h-9 w-9 text-amber-400" />
    </span>
  )
}
