import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { FeatureCard } from './FeatureCard'
import { features, stats } from './homeData'
import { FaqItems } from '../common/FaqList'
import { HOME_FAQ } from '../../content/homeFaq'
import kylver640 from '../../assets/kylverio-akmuo-640.webp'
import kylver1024 from '../../assets/kylverio-akmuo-1024.webp'

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}

/** Bendra sekcijos antraštė: mažas užrašas, pavadinimas, paantraštė ir skiriamoji linija */
export function SectionHeading({ overline, title, subtitle }: { overline: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-10 text-center md:mb-14"
    >
      <span className="overline mb-3 block">{overline}</span>
      <h2 className="display-lg text-white">{title}</h2>
      {subtitle && <p className="subheading mx-auto mt-4 max-w-lg">{subtitle}</p>}
      <div className="mx-auto mt-6 h-1 w-24 bg-linear-to-r from-transparent via-amber-500 to-transparent" aria-hidden="true" />
    </motion.div>
  )
}

function Highlight({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-amber-400">{children}</span>
}

function Term({ children }: { children: ReactNode }) {
  return <span className="italic text-purple-400">{children}</span>
}

const OFFERINGS = [
  { rune: 'ᚠ', name: 'Kasdienė runa', text: 'kasdieninis įkvėpimas ir patarimas', to: '/dienos-runa' },
  { rune: 'ᚦ', name: 'Būrimai', text: 'nuo paprasto Taip/Ne iki gilaus 10 runų Keltų Kryžiaus', to: '/trys-runos' },
  { rune: 'ᚱ', name: 'Runų horoskopas', text: 'sužinokite savo gimimo runą', to: '/horoskopas' },
  { rune: 'ᛗ', name: 'Dienoraštis', text: 'sekite savo dvasinę kelionę', to: '/dienorastis' },
  { rune: 'ᛟ', name: 'Biblioteka', text: 'išmokite visas 24 Elder Futhark runas', to: '/biblioteka' },
  { rune: 'ᚨ', name: 'Runų skaitymo gidas', text: 'nemokamas gidas pradedantiesiems: nuo klausimo iki trijų runų būrimo', to: '/runu-skaitymo-gidas' },
]

export function AboutSection() {
  return (
    <section id="apie-runas" className="scroll-mt-16 px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading overline="Senovės Išmintis" title="Kas yra Runos?" />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-base leading-relaxed text-gray-300 md:text-lg"
          >
            <p>
              <Highlight>Runos</Highlight> — tai senovės germanų ir skandinavų rašto simboliai, naudoti nuo <Highlight>II amžiaus</Highlight>. Žodis „runa" reiškia <Term>„paslaptis"</Term> arba <Term>„šnabždesys"</Term>.
            </p>
            <p>
              <Highlight>Elder Futhark</Highlight> — seniausia runų abėcėlė, sudaryta iš <Highlight>24 simbolių</Highlight>, suskirstytų į tris grupes po 8 (vadinamas <Term>aettir</Term>). Kiekviena runa turi savo vardą, reikšmę ir energiją.
            </p>
            <p>
              Senovėje runos buvo naudojamos ne tik rašymui, bet ir <Highlight>būrimui, apsaugai ir meditacijai</Highlight>. Vikingai tikėjo, kad runas žmonėms padovanojo pats dievas <Term>Odinas</Term>, kuris 9 dienas kabėjo ant Pasaulio medžio Yggdrasil, kad gautų šią išmintį.
            </p>

            {/* Tikras radinys šalia kurtų iliustracijų. Nuotrauka – viešo naudojimo (Wikimedia Commons, „Kylverstenen 2.jpg") */}
            <figure className="pt-2">
              <img
                src={kylver640}
                srcSet={`${kylver640} 640w, ${kylver1024} 1024w`}
                sizes="(min-width: 1024px) 464px, (min-width: 768px) calc(50vw - 48px), calc(100vw - 40px)"
                width={1024}
                height={576}
                loading="lazy"
                decoding="async"
                alt="Kylverio akmuo: kalkakmenio plokštė, kurios viršuje viena eile iškaltos visos 24 Elder Futhark runos"
                className="w-full rounded-xl border border-amber-500/30 shadow-xl shadow-black/40"
              />
              <figcaption className="mt-3 text-sm leading-relaxed text-gray-400">
                <span className="font-medium text-amber-300">Kylverio akmuo</span> (Gotlandas, Švedija, apie 400 m.) – seniausias žinomas
                radinys, kuriame iškalta visa Elder Futhark eilė. XX a. pradžios nuotrauka.
              </figcaption>
            </figure>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6"
          >
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.3) 0%, rgba(107, 33, 168, 0.2) 100%)',
                border: '1px solid rgba(147, 51, 234, 0.3)',
              }}
            >
              <h3 className="mb-4 font-cinzel text-xl font-semibold text-amber-300">Kaip veikia runų būrimas?</h3>
              <p className="mb-4 text-base leading-relaxed text-gray-300">
                Runų būrimas — tai intuityvus procesas, kurio metu atsitiktinai traukiamos runos ir interpretuojamos pagal jų <Highlight>poziciją</Highlight> ir <Highlight>orientaciją</Highlight> (tiesi arba apversta).
              </p>
              <p className="text-base leading-relaxed text-gray-300">
                Kiekviena runa atspindi skirtingą gyvenimo aspektą — nuo materialinės gerovės (<span className="text-amber-400">ᚠ Fehu</span>) iki dvasinės transformacijos (<span className="text-amber-400">ᛞ Dagaz</span>).
              </p>
            </div>

            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: 'linear-gradient(135deg, rgba(120, 53, 15, 0.2) 0%, rgba(146, 64, 14, 0.15) 100%)',
                border: '1px solid rgba(217, 119, 6, 0.3)',
              }}
            >
              <h3 className="mb-4 font-cinzel text-xl font-semibold text-amber-300">Ką rasite šioje svetainėje?</h3>
              <ul className="space-y-3 text-base text-gray-300">
                {OFFERINGS.map((item) => (
                  <li key={item.to} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 shrink-0 text-center text-lg leading-6 text-amber-400" aria-hidden="true">{item.rune}</span>
                    <span>
                      <Link to={item.to} className="font-medium text-white underline-offset-4 hover:text-amber-200 hover:underline">
                        {item.name}
                      </Link>{' '}
                      — {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading overline="Išbandykite" title="Funkcijos" subtitle="Visos priemonės jūsų dvasiniam keliui" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-wrap justify-center gap-3 sm:gap-5 lg:gap-6"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.path} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export function StatsSection() {
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          overline="Skaičiais"
          title="Viskas vienoje vietoje"
          subtitle="Būrimai, runų reikšmės ir įrankiai jūsų kelionei su runomis"
        />

        <div className="grid grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -5 }}
              className={`flex flex-col items-center rounded-2xl border bg-gray-900/60 px-2 py-6 text-center transition-colors duration-300 sm:p-8 ${stat.borderClass}`}
            >
              <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br shadow-lg sm:mb-5 sm:h-16 sm:w-16 ${stat.gradient}`}>
                <stat.icon className="h-6 w-6 text-white sm:h-8 sm:w-8" />
              </div>
              <div className="number-display mb-1 text-4xl text-white sm:mb-2 sm:text-6xl">{stat.value}</div>
              <div className="text-xs leading-snug text-gray-400 sm:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="duk" className="scroll-mt-16 px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading overline="Klausimai" title="Dažni klausimai" subtitle="Trumpai apie runas, būrimą ir šią svetainę" />
        <div className="rounded-2xl border border-gray-700/50 bg-gray-800/30 p-5 sm:p-8">
          <FaqItems items={HOME_FAQ} />
        </div>
      </div>
    </section>
  )
}

export function LibraryLink() {
  return (
    <Link
      to="/biblioteka"
      className="group inline-flex items-center gap-2 text-amber-300 transition-colors hover:text-amber-200"
    >
      <span>Sužinoti daugiau</span>
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  )
}
