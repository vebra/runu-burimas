import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { ReadingBanner } from '../common/ReadingBanner'

/** Meilės Būrimo puslapio animuota antraštė. Nuotrauka rodoma tik prieš traukiant runas. */
export function LoveReadingHeader({ showBanner = false }: { showBanner?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full text-center flex flex-col items-center"
      style={{ marginBottom: 'clamp(1.5rem, 4vw, 3rem)', gap: 'clamp(0.5rem, 2vw, 1rem)' }}
    >
      {showBanner && <ReadingBanner name="meiles-burimas" className="mb-3" />}
      <div className="flex items-center justify-center gap-4">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <Heart className="w-7 h-7 sm:w-10 sm:h-10 text-pink-400 fill-pink-400/30" />
        </motion.div>
        <motion.h1
          className="font-cinzel font-bold text-white tracking-wide uppercase"
          style={{ fontSize: 'clamp(1.6rem, 6vw, 3rem)' }}
          animate={{
            textShadow: [
              "0 0 20px rgba(236, 72, 153, 0.3)",
              "0 0 40px rgba(236, 72, 153, 0.6)",
              "0 0 20px rgba(236, 72, 153, 0.3)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          Meilės Būrimas
        </motion.h1>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <Heart className="w-7 h-7 sm:w-10 sm:h-10 text-pink-400 fill-pink-400/30" />
        </motion.div>
      </div>
      <p className="font-cormorant italic text-gray-300" style={{ fontSize: 'clamp(1rem, 3vw, 1.75rem)' }}>
        5 runų įžvalgos apie santykius ir meilę
      </p>
      <p className="text-pink-300" style={{ fontSize: 'clamp(0.8rem, 2.2vw, 1.05rem)' }}>
        Tu + Partneris + Pagrindas + Iššūkiai + Potencialas
      </p>
    </motion.div>
  )
}
