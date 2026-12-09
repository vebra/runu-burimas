import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Star, Zap, Moon } from 'lucide-react'
import { LibraryLink } from './HomeSections'
import wheelWide1024 from '../../assets/elder-futhark-ratas-1024.webp'
import wheelWide1536 from '../../assets/elder-futhark-ratas-1536.webp'
import wheelSquare640 from '../../assets/elder-futhark-ratas-kvadratas-640.webp'
import wheelSquare1024 from '../../assets/elder-futhark-ratas-kvadratas-1024.webp'
import { RuneStone } from '../common/RuneStone'

/** Elder Futhark runų pristatymo kortelė */
export function ElderFutharkSection() {
  return (
    <section className="relative px-5 py-16 sm:px-6 md:py-24">
      <div className="absolute inset-0 bg-linear-to-b from-purple-900/10 via-transparent to-purple-900/10" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl px-5 py-10 text-center sm:p-12"
        style={{
          background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.4) 0%, rgba(107, 33, 168, 0.3) 50%, rgba(126, 34, 206, 0.4) 100%)',
          border: '2px solid rgba(217, 119, 6, 0.3)',
          boxShadow: '0 0 60px rgba(217, 119, 6, 0.2), inset 0 0 60px rgba(147, 51, 234, 0.1)',
        }}
      >
        <div className="relative z-10 flex flex-col items-center gap-5">
          <h2 className="display-lg text-white">Elder Futhark Runos</h2>

          <p className="quote-lg">„Kiekviena runa turi unikalią reikšmę ir energiją"</p>

          <p className="body-text-lg max-w-xl text-gray-300">
            24 senovės germanų runos, naudotos nuo <span className="font-semibold text-amber-400">II</span> iki <span className="font-semibold text-amber-400">VIII</span> amžiaus.
          </p>

          {/* Telefone – kvadratinė iškarpa (tik ratas), kad runos būtų didesnės; plačiau – visa nuotrauka */}
          <picture className="block w-full">
            <source
              media="(min-width: 640px)"
              srcSet={`${wheelWide1024} 1024w, ${wheelWide1536} 1536w`}
              sizes="(min-width: 896px) 800px, calc(100vw - 144px)"
              width={1536}
              height={1024}
            />
            <img
              src={wheelSquare640}
              srcSet={`${wheelSquare640} 640w, ${wheelSquare1024} 1024w`}
              sizes="calc(100vw - 80px)"
              width={1024}
              height={1024}
              loading="lazy"
              decoding="async"
              alt="Akmeninis Elder Futhark ratas su visomis 24 runomis ir jų pavadinimais: nuo Fehu iki Othala, centre – Pasaulio medis Yggdrasil"
              className="aspect-square w-full rounded-2xl border border-amber-500/30 object-cover shadow-2xl shadow-amber-900/30 sm:aspect-3/2"
            />
          </picture>

          <LibraryLink />
        </div>
      </motion.div>
    </section>
  )
}

const TRUST = [
  { icon: Star, label: 'Kasdienė runa nemokamai', className: 'text-amber-400 fill-amber-400' },
  { icon: Zap, label: 'Greita', className: 'text-purple-400' },
  { icon: Moon, label: 'Mistinė', className: 'text-blue-400' },
]

/** Baigiamasis kvietimas veikti */
export function CtaSection() {
  return (
    <section className="px-5 pb-20 pt-8 sm:px-6 md:pb-28 md:pt-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl px-5 py-12 text-center sm:px-10 sm:py-16"
        style={{
          background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.6) 0%, rgba(157, 23, 77, 0.4) 100%)',
          border: '2px solid rgba(217, 119, 6, 0.4)',
          boxShadow: '0 0 80px rgba(217, 119, 6, 0.2), 0 0 120px rgba(147, 51, 234, 0.2)',
        }}
      >
        {/* Dekoratyvios runos kampuose */}
        <span className="pointer-events-none absolute -left-2 -top-4 text-8xl text-purple-300/10" aria-hidden="true">ᚠ</span>
        <span className="pointer-events-none absolute -bottom-4 -right-2 text-8xl text-amber-400/10" aria-hidden="true">ᛟ</span>

        <div className="relative z-10 flex flex-col items-center">
          <div className="flex items-end justify-center gap-3 sm:gap-4" aria-hidden="true">
            <RuneStone symbol="ᚠ" position={1} width={64} className="w-12 -rotate-6 sm:w-14" />
            <RuneStone symbol="ᚨ" position={4} glow width={80} className="w-16 sm:w-20" />
            <RuneStone symbol="ᛟ" position={24} width={64} className="w-12 rotate-6 sm:w-14" />
          </div>

          <h2 className="display-lg mt-5 text-white">Pasiruošęs sužinoti savo likimą?</h2>

          <p className="subheading-lg mt-5 max-w-xl">Pradėkite savo kelionę su senovės runų išmintimi</p>
          <p className="body-text mt-2 text-gray-300">Traukite savo pirmąją runą šiandien</p>

          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }} className="mt-8 w-full sm:w-auto">
            <Link
              to="/dienos-runa"
              className="group flex items-center justify-center gap-3 whitespace-nowrap rounded-xl bg-linear-to-r from-amber-500 via-amber-400 to-yellow-500 px-8 py-4 text-lg font-bold text-gray-900 transition-colors duration-300 hover:from-amber-400 hover:via-yellow-400 hover:to-amber-400 sm:px-12 sm:text-xl"
              style={{ boxShadow: '0 10px 40px -10px rgba(245, 158, 11, 0.5)' }}
            >
              <Sparkles className="h-6 w-6" aria-hidden="true" />
              <span>Pradėti Dabar</span>
              <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </motion.div>

          <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-gray-300">
            {TRUST.map((t) => (
              <li key={t.label} className="flex items-center gap-2">
                <t.icon className={`h-4 w-4 ${t.className}`} aria-hidden="true" />
                {t.label}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  )
}
