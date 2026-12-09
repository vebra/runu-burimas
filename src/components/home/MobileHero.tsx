import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, BookOpen, ChevronDown } from 'lucide-react'
import heroStones from '../../assets/hero-runos-telefonui-824.webp'

// Statinės dekoratyvios runos fone (tik viršuje – apačioje guli akmenų nuotrauka)
const DECOR_RUNES = [
  { rune: 'ᚠ', size: 'text-4xl', pos: { top: '8%', left: '6%' }, color: 'rgba(245,158,11,0.15)' },
  { rune: 'ᛟ', size: 'text-3xl', pos: { top: '14%', right: '8%' }, color: 'rgba(167,139,250,0.15)' },
  { rune: 'ᚢ', size: 'text-2xl', pos: { top: '22%', left: '18%' }, color: 'rgba(252,211,77,0.12)' },
  { rune: 'ᚦ', size: 'text-3xl', pos: { top: '30%', right: '15%' }, color: 'rgba(196,181,253,0.10)' },
  { rune: 'ᚨ', size: 'text-2xl', pos: { top: '38%', left: '4%' }, color: 'rgba(168,85,247,0.12)' },
  { rune: 'ᚱ', size: 'text-3xl', pos: { top: '46%', right: '5%' }, color: 'rgba(251,191,36,0.10)' },
]

/** Pradžios „hero" telefonams — tik CSS animacijos, be Framer Motion (nemirga, greitai užsikrauna) */
export function MobileHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      {/* Statinis gradientinis fonas */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 20%, rgba(120, 0, 255, 0.2) 0%, transparent 50%),
            radial-gradient(ellipse 60% 40% at 70% 50%, rgba(0, 255, 200, 0.08) 0%, transparent 50%),
            radial-gradient(ellipse 70% 50% at 30% 70%, rgba(255, 0, 150, 0.1) 0%, transparent 50%),
            radial-gradient(ellipse 100% 80% at 50% 0%, rgba(147, 51, 234, 0.2) 0%, transparent 70%)
          `,
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-linear-to-b from-purple-900/30 via-transparent to-transparent" aria-hidden="true" />

      <div aria-hidden="true">
        {DECOR_RUNES.map((d) => (
          <span key={d.rune} className={`absolute pointer-events-none ${d.size}`} style={{ ...d.pos, color: d.color }}>
            {d.rune}
          </span>
        ))}
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-5 pb-4 pt-12 text-center">
        <h1 className="display-xl mobile-hero-fade tracking-tight text-white">
          <span className="text-gradient-mystic inline-block">Runų Būrimas</span>
        </h1>

        <p className="subheading-lg mobile-hero-fade-d2 mt-5 max-w-sm">
          Atraskite senovės išmintį per <span className="font-semibold not-italic text-amber-400">Elder Futhark</span> runas
        </p>

        <p className="overline mobile-hero-fade-d3 mt-4">Kasdienės runos • Būrimai • Išmintis</p>

        <div className="mobile-hero-fade-d4 mt-8 flex w-full max-w-sm flex-col gap-3">
          <Link
            to="/dienos-runa"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-purple-400/30 bg-linear-to-r from-purple-600 via-purple-500 to-pink-600 px-6 py-4 text-lg font-bold text-white shadow-xl shadow-purple-900/50 active:scale-[0.98]"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            Pradėti Būrimą
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>

          <Link
            to="/biblioteka"
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-6 py-4 text-lg font-bold text-amber-200 active:scale-[0.98]"
          >
            <BookOpen className="h-5 w-5" aria-hidden="true" />
            Runų Biblioteka
          </Link>
        </div>

        <a href="#apie-runas" className="mt-8 flex flex-col items-center gap-1 text-sm text-gray-400">
          <span>Žemyn</span>
          <ChevronDown className="h-6 w-6 text-amber-400" aria-hidden="true" />
        </a>
      </div>

      {/* Runų akmenys ant lino – nuotraukos viršus ištirpsta fone */}
      <img
        src={heroStones}
        width={824}
        height={376}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="relative w-full"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 38%, black 86%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 38%, black 86%, transparent 100%)',
        }}
      />
    </section>
  )
}
