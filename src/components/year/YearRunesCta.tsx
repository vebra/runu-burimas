import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Kvietimas į „12 runų metams" – rodomas Kūčių būrimo puslapyje */
export function YearRunesCta({ year }: { year: number }) {
  return (
    <div
      className="flex flex-col items-center gap-4 rounded-2xl border-2 border-amber-500/40 px-5 py-7 text-center sm:px-8"
      style={{
        background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.25) 0%, rgba(88, 28, 135, 0.3) 100%)',
        boxShadow: '0 0 40px rgba(217, 119, 6, 0.15)',
      }}
    >
      <span className="text-5xl text-amber-300" aria-hidden="true">ᛃ</span>
      <h2 className="font-cinzel text-xl font-bold text-white sm:text-2xl">12 Runų {year} Metams</h2>
      <p className="max-w-md text-sm leading-relaxed text-gray-300 sm:text-base">
        Ištrauk po vieną runą kiekvienam ateinančių metų mėnesiui – nuo sausio iki gruodžio. Sausio runa nemokama.
      </p>
      <Link
        to="/metu-runos"
        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-amber-500 via-amber-400 to-yellow-500 px-7 py-3.5 text-base font-bold text-gray-900 transition-colors hover:from-amber-400 hover:via-yellow-400 hover:to-amber-400 sm:text-lg"
      >
        Traukti metų runas
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  )
}
