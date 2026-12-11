import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { KUCIOS_DAYS, isKuciosSeason, isYearRunesSeason, kuciosWindow, readingYear } from '../../config/seasonal'
import { pluralLt } from '../../utils/plural'
import { IS_PRERENDER } from '../../lib/prerender'

interface SeasonalCard {
  to: string
  rune: string
  overline: string
  title: string
  text: string
  action: string
}

/** Šventinis kvietimas pradžios puslapyje – rodomas tik metų sandūroje (lapkričio 15 d. – sausio 31 d.) */
export function SeasonalBanner() {
  if (!isYearRunesSeason()) return null

  const year = readingYear()
  const kucios = kuciosWindow()
  const cards: SeasonalCard[] = []

  if (isKuciosSeason()) {
    // Statiniame HTML dienų skaičius pasentų, todėl ten rodomos tik datos
    const countdown = IS_PRERENDER
      ? `Gruodžio ${KUCIOS_DAYS.first}–${KUCIOS_DAYS.last} d.`
      : kucios.state === 'open'
        ? 'Atvira dabar'
        : kucios.daysLeft === 1
          ? 'Atsivers rytoj'
          : `Atsivers po ${kucios.daysLeft} ${pluralLt(kucios.daysLeft, ['dienos', 'dienų', 'dienų'])}`
    cards.push({
      to: '/kuciu-burimas',
      rune: 'ᛇ',
      overline: countdown,
      title: 'Kūčių Būrimas Runomis',
      text: `Trys runos Kūčių vakarui: ką palikti, ką pasiimti ir ko laukti. Tik gruodžio ${KUCIOS_DAYS.first}–${KUCIOS_DAYS.last} d.`,
      action: kucios.state === 'open' ? 'Traukti Kūčių runas' : 'Sužinoti daugiau',
    })
  }

  cards.push({
    to: '/metu-runos',
    rune: 'ᛃ',
    overline: 'Nauja',
    title: `12 Runų ${year} Metams`,
    text: 'Po vieną runą kiekvienam mėnesiui – nuo sausio iki gruodžio. Sausio runa nemokamai.',
    action: 'Traukti metų runas',
  })

  return (
    <section className="px-5 pt-10 sm:px-6 md:pt-14" aria-label="Šventiniai būrimai">
      <div className={`mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:gap-6 ${cards.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
        {cards.map((card, index) => (
          <motion.div
            key={card.to}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={card.to}
              className="group flex h-full items-center gap-4 rounded-2xl border-2 border-amber-500/40 px-5 py-6 transition-colors hover:border-amber-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 sm:gap-6 sm:px-7"
              style={{
                background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.3) 0%, rgba(88, 28, 135, 0.35) 100%)',
                boxShadow: '0 0 40px rgba(217, 119, 6, 0.15)',
              }}
            >
              <span className="shrink-0 text-5xl text-amber-300 sm:text-6xl" aria-hidden="true">{card.rune}</span>
              <span className="flex min-w-0 flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">{card.overline}</span>
                <span className="font-cinzel text-xl font-bold text-white group-hover:text-amber-200 sm:text-2xl">{card.title}</span>
                <span className="text-sm leading-relaxed text-gray-300 sm:text-base">{card.text}</span>
                <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 sm:text-base">
                  {card.action}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
