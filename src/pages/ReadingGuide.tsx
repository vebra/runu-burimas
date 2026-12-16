import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, Clock, Crown, ListChecks, Sparkles } from 'lucide-react'
import { useJsonLd, useSEO } from '../hooks/useSEO'
import { faqJsonLd } from '../content/faq'
import {
  EXAMPLE_READING,
  READING_GUIDE,
  READING_GUIDE_DESCRIPTION,
  READING_GUIDE_SECTIONS,
  READING_GUIDE_TITLE,
  readingGuideJsonLd,
} from '../content/guides/readingGuide'
import { FaqList } from '../components/common/FaqList'
import { GuideSectionBlock } from '../components/common/GuideSectionBlock'
import { RuneStone } from '../components/common/RuneStone'
import { RuneCheatSheet } from '../components/guide/RuneCheatSheet'
import hero1280 from '../assets/hero-runos-1280.webp'
import hero1920 from '../assets/hero-runos-1920.webp'

const HIGHLIGHTS = [
  { icon: Clock, label: 'Apie 8 min. skaitymo' },
  { icon: ListChecks, label: '6 žingsniai' },
  { icon: CalendarDays, label: '7 dienų praktika' },
]

const goldLinkClass =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl bg-linear-to-r from-amber-500 via-amber-400 to-yellow-500 px-6 py-3 text-base font-bold text-gray-900 transition-colors duration-300 hover:from-amber-400 hover:via-yellow-400 hover:to-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950'

const outlineLinkClass =
  'group inline-flex items-center justify-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-6 py-3 text-base font-semibold text-amber-200 transition-colors duration-300 hover:bg-amber-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300'

/** Kvietimas išbandyti iš karto – po žingsnių sąrašo */
function TryNow() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-purple-500/30 bg-linear-to-br from-purple-900/40 to-purple-900/10 p-6 text-center sm:flex-row sm:justify-between sm:p-7 sm:text-left">
      <div>
        <h3 className="font-cinzel text-lg font-semibold text-amber-300">Išbandykite iš karto</h3>
        <p className="mt-1 text-base leading-relaxed text-gray-300">
          Kasdienė runa – nemokama ir be registracijos. Ištraukite ją ir pereikite šiuos žingsnius su savo runa.
        </p>
      </div>
      <Link to="/dienos-runa" className={`${goldLinkClass} shrink-0`}>
        <Sparkles className="h-5 w-5" aria-hidden="true" />
        Traukti dienos runą
      </Link>
    </div>
  )
}

/** Pavyzdinio būrimo runos – tos pačios, kurios aprašytos sąraše po jomis */
function ExampleRunes() {
  const summary = EXAMPLE_READING.map((draw) => `${draw.position.toLowerCase()} – ${draw.name}`).join(', ')

  return (
    <div role="img" aria-label={`Trys ištrauktos runos: ${summary}`} className="mt-7 flex items-start justify-center gap-5 sm:gap-10">
      {EXAMPLE_READING.map((draw) => (
        <div key={draw.name} className="flex w-20 flex-col items-center text-center sm:w-24">
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">{draw.position}</span>
          <RuneStone symbol={draw.symbol} position={draw.runePosition} width={96} className="mt-3 w-16 sm:w-20" />
          <span className="mt-3 font-cinzel text-base font-semibold text-white">{draw.name}</span>
        </div>
      ))}
    </div>
  )
}

function PremiumLink() {
  return (
    <div className="text-center">
      <Link to="/premium" className={outlineLinkClass}>
        <Crown className="h-5 w-5" aria-hidden="true" />
        Ką suteikia Premium
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  )
}

/** Blokai, įterpiami skyriaus viduje (tarp pastraipų ir sąrašo) ir po skyriumi */
const INSIDE_SECTION: Record<string, ReactNode> = {
  [READING_GUIDE_SECTIONS.example]: <ExampleRunes />,
}

const AFTER_SECTION: Record<string, ReactNode> = {
  [READING_GUIDE_SECTIONS.steps]: <TryNow />,
  [READING_GUIDE_SECTIONS.runes]: <RuneCheatSheet />,
  [READING_GUIDE_SECTIONS.deeper]: <PremiumLink />,
}

/**
 * Nemokamas runų skaitymo gidas pradedantiesiems. Visas tekstas – src/content/guides/readingGuide.ts
 * (iš ten jis patenka ir į llms-full.txt); čia – tik išdėstymas, iliustracijos ir kvietimai veikti.
 */
export function ReadingGuide() {
  useSEO({
    title: READING_GUIDE_TITLE,
    description: READING_GUIDE_DESCRIPTION,
    keywords:
      'runų skaitymas, kaip skaityti runas, runų būrimas pradedantiesiems, runų gidas, kaip burti runomis, runų reikšmės, apversta runa, runų išdėstymai, Elder Futhark',
    type: 'article',
    jsonLd: readingGuideJsonLd(),
  })
  useJsonLd('seo-jsonld-faq', faqJsonLd(READING_GUIDE.faq))

  const { sections, faq } = READING_GUIDE

  return (
    <div className="px-4 pb-24 pt-8 md:pt-14">
      <article className="mx-auto w-full max-w-3xl">
        <header className="flex flex-col items-center text-center">
          <span className="overline">Nemokamas gidas</span>
          <h1 className="mt-3 text-balance font-cinzel text-3xl font-bold text-white sm:text-4xl md:text-5xl">{READING_GUIDE_TITLE}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">
            Kaip užduoti klausimą, ištraukti runas ir suprasti, ką jos sako. Viskas, ko reikia pirmajam skaitymui, – viename
            puslapyje, nemokamai ir be registracijos.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-400">
            {HIGHLIGHTS.map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <item.icon className="h-4 w-4 text-amber-400" aria-hidden="true" />
                {item.label}
              </li>
            ))}
          </ul>
        </header>

        <img
          src={hero1280}
          srcSet={`${hero1280} 1280w, ${hero1920} 1920w`}
          sizes="(min-width: 800px) 768px, calc(100vw - 32px)"
          width={1280}
          height={720}
          decoding="async"
          alt="Septyni runų akmenys su švytinčiomis runomis, išdėlioti eile ant lininio audinio; šalia – odinis runų maišelis ir deganti žvakė"
          className="mt-10 w-full rounded-2xl border border-amber-500/30 shadow-xl shadow-black/40"
        />

        <nav aria-labelledby="gido-turinys" className="mt-10 rounded-2xl border border-amber-600/20 bg-gray-900/60 p-5 sm:p-8">
          <h2 id="gido-turinys" className="flex items-center justify-center gap-2.5 font-cinzel text-xl font-semibold text-white sm:justify-start">
            <BookOpen className="h-5 w-5 text-amber-400" aria-hidden="true" />
            Gido turinys
          </h2>
          <ol className="mt-4 gap-x-10 sm:columns-2">
            {sections.map((section, index) => (
              <li key={section.heading} className="flex break-inside-avoid items-baseline gap-3 py-1.5">
                <span className="w-5 shrink-0 text-right font-cinzel text-sm font-semibold text-amber-400/80" aria-hidden="true">
                  {index + 1}
                </span>
                <a
                  href={`#${section.id}`}
                  className="text-base text-gray-300 underline-offset-4 transition-colors hover:text-amber-200 hover:underline"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-14 space-y-14 sm:mt-16 sm:space-y-16">
          {sections.map((section) => {
            const after = section.id ? AFTER_SECTION[section.id] : null
            return (
              <section key={section.heading} className="space-y-8">
                <GuideSectionBlock section={section}>{section.id ? INSIDE_SECTION[section.id] : null}</GuideSectionBlock>
                {after}
              </section>
            )
          })}

          <FaqList items={faq} />

          <section
            className="relative overflow-hidden rounded-3xl px-5 py-10 text-center sm:px-10 sm:py-12"
            style={{
              background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.6) 0%, rgba(157, 23, 77, 0.4) 100%)',
              border: '2px solid rgba(217, 119, 6, 0.4)',
              boxShadow: '0 0 60px rgba(217, 119, 6, 0.15)',
            }}
          >
            <h2 className="text-balance font-cinzel text-2xl font-bold text-white sm:text-3xl">Pirmoji runa jūsų laukia</h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-gray-200">
              Geriausias būdas išmokti skaityti runas – ištraukti vieną šiandien. Tai užtrunka minutę ir nieko nekainuoja.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link to="/dienos-runa" className={`${goldLinkClass} w-full sm:w-auto`}>
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                Traukti dienos runą
              </Link>
              <Link to="/biblioteka" className={`${outlineLinkClass} w-full sm:w-auto`}>
                Runų biblioteka
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </article>
    </div>
  )
}
