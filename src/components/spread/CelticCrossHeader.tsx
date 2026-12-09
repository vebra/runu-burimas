import { motion } from 'framer-motion'
import { ReadingBanner } from '../common/ReadingBanner'

/** Keltų Kryžiaus puslapio animuota antraštė. Nuotrauka rodoma tik prieš traukiant runas. */
export function CelticCrossHeader({ showBanner = false }: { showBanner?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full text-center flex flex-col items-center"
      style={{ marginBottom: 'clamp(1.5rem, 4vw, 3rem)', gap: 'clamp(0.5rem, 2vw, 1rem)' }}
    >
      {showBanner && <ReadingBanner name="keltu-kryzius" className="mb-3" />}
      <div className="flex items-center justify-center gap-4">
        <motion.h1
          className="font-cinzel font-bold text-white tracking-wide uppercase"
          style={{ fontSize: 'clamp(1.6rem, 6vw, 3rem)' }}
          animate={{
            textShadow: [
              "0 0 20px rgba(251, 191, 36, 0.3)",
              "0 0 40px rgba(251, 191, 36, 0.6)",
              "0 0 20px rgba(251, 191, 36, 0.3)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Keltų Kryžius
        </motion.h1>
      </div>
      <p className="font-cormorant italic text-gray-300" style={{ fontSize: 'clamp(1rem, 3vw, 1.75rem)' }}>
        Išsamus 10 runų būrimas giliai situacijos analizei
      </p>
      <p className="text-amber-300" style={{ fontSize: 'clamp(0.8rem, 2.2vw, 1.05rem)' }}>
        Praeitis, dabartis, ateitis + 7 papildomi aspektai
      </p>
    </motion.div>
  )
}
