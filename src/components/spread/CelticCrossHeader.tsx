import { motion } from 'framer-motion'

/** Keltų Kryžiaus puslapio animuota antraštė. */
export function CelticCrossHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full text-center flex flex-col items-center"
      style={{ marginBottom: 'clamp(1.5rem, 4vw, 3rem)', gap: 'clamp(0.5rem, 2vw, 1rem)' }}
    >
      <div className="flex items-center justify-center gap-4">
        <motion.span
          className="text-4xl"
          animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          🔮
        </motion.span>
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
        <motion.span
          className="text-4xl"
          animate={{ y: [0, -8, 0], rotate: [0, -5, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          🔮
        </motion.span>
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
