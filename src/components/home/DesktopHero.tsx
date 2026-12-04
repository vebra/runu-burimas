import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Sparkles, ArrowRight, BookOpen } from 'lucide-react'
import { HeroBackground } from './HeroBackground'

/** Pilnai animuotas pradžios „hero" kompiuteriams */
export function DesktopHero() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100])

  return (
    <section ref={heroRef} className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden">
      <HeroBackground scrollYProgress={scrollYProgress} />

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 flex w-full flex-col items-center px-6 py-20 text-center"
      >
        {/* Krištolinis rutulys su švytėjimu */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="relative"
        >
          <motion.div
            className="absolute -inset-1/4 rounded-full bg-purple-500/20 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <motion.span
            className="relative z-10 block text-8xl lg:text-9xl"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          >
            🔮
          </motion.span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="display-xl mt-8 tracking-tight text-white"
        >
          <motion.span
            className="text-gradient-mystic inline-block"
            animate={{
              filter: [
                'drop-shadow(0 0 16px rgba(168, 85, 247, 0.35))',
                'drop-shadow(0 0 32px rgba(168, 85, 247, 0.6))',
                'drop-shadow(0 0 16px rgba(168, 85, 247, 0.35))',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            Runų Būrimas
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="subheading-lg mt-6 max-w-2xl"
        >
          Atraskite senovės išmintį per <span className="font-semibold not-italic text-amber-400">Elder Futhark</span> runas
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="overline mt-4"
        >
          Kasdienės runos • Būrimai • Išmintis
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-5"
        >
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/dienos-runa"
              className="group relative flex items-center justify-center overflow-hidden whitespace-nowrap rounded-xl border border-purple-400/30 bg-linear-to-r from-purple-600 via-purple-500 to-pink-600 px-9 py-4 text-xl font-bold text-white shadow-xl shadow-purple-900/50"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
                Pradėti Būrimą
                <ArrowRight className="h-6 w-6 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="absolute inset-0 bg-linear-to-r from-purple-500 via-pink-500 to-purple-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/biblioteka"
              className="glass-gold flex items-center justify-center gap-3 whitespace-nowrap rounded-xl px-9 py-4 text-xl font-bold text-amber-200 transition-colors duration-300 hover:bg-amber-500/20"
            >
              <BookOpen className="h-6 w-6" aria-hidden="true" />
              Runų Biblioteka
            </Link>
          </motion.div>
        </motion.div>

        {/* Slinkimo indikatorius */}
        <motion.a
          href="#apie-runas"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-14 flex flex-col items-center gap-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
          aria-label="Slinkti žemyn"
        >
          <span>Žemyn</span>
          <span className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-gray-600 p-2">
            <motion.span
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1.5 rounded-full bg-amber-400"
            />
          </span>
        </motion.a>
      </motion.div>
    </section>
  )
}
