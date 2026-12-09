import { motion } from 'framer-motion'
import { Sun } from 'lucide-react'
import { getPersonalityDescription } from '../../utils/horoscope'
import type { Rune } from '../../types/database'
import { RuneStone } from '../common/RuneStone'

/** Gimimo runos kortelė – nemokama horoskopo dalis */
export function BirthRuneCard({ rune }: { rune: Rune }) {
  return (
    <div
      className="bg-gray-800/50 border-2 border-amber-600/40 rounded-xl overflow-hidden"
      style={{ boxShadow: '0 0 40px rgba(217, 119, 6, 0.25)' }}
    >
      <div
        className="text-center"
        style={{
          padding: '2rem 2rem 1.5rem',
          background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.15), rgba(147, 51, 234, 0.1))',
        }}
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sun className="w-5 h-5 text-amber-400" />
          <span className="text-amber-300 font-semibold text-sm uppercase tracking-wider">Jūsų Gimimo Runa</span>
          <Sun className="w-5 h-5 text-amber-400" />
        </div>
        <motion.div
          className="mx-auto mt-3 w-32 md:w-40"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RuneStone symbol={rune.symbol} position={rune.position} glow width={160} className="w-full" />
        </motion.div>
        <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-white mt-4">
          {rune.name}
        </h2>
        <p className="text-gray-400 text-base mt-2">{rune.meaning}</p>
      </div>

      <div style={{ padding: '1.5rem 2rem 2rem' }}>
        <h3 className="text-amber-200 font-cinzel font-semibold text-lg mb-3">
          Jūsų Asmenybė
        </h3>
        <p className="text-gray-300 text-base leading-relaxed">
          {getPersonalityDescription(rune)}
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {rune.keywords.map((kw, i) => (
            <span
              key={i}
              className="px-3 py-1.5 bg-amber-500/10 text-amber-300 text-sm rounded-full border border-amber-500/20"
            >
              {kw}
            </span>
          ))}
        </div>

        <div className="mt-4 p-4 bg-gray-900/50 rounded-lg border border-gray-700/50">
          <p className="text-gray-400 text-sm">
            <span className="text-amber-400 font-semibold">Elementas:</span> {rune.element} &nbsp;•&nbsp;
            <span className="text-amber-400 font-semibold">Aett:</span> {rune.aett} &nbsp;•&nbsp;
            <span className="text-amber-400 font-semibold">Pozicija:</span> {rune.position}/24
          </p>
        </div>
      </div>
    </div>
  )
}
