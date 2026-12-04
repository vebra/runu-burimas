import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

/** 7 Runų Gyvenimo Žemėlapio puslapio animuota antraštė. */
export function SevenRuneMapHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full text-center flex flex-col items-center"
      style={{ marginBottom: 'clamp(1.5rem, 4vw, 3rem)', gap: 'clamp(0.5rem, 2vw, 1rem)' }}
    >
      <div className="flex items-center justify-center gap-2 sm:gap-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 text-purple-400" />
        </motion.div>
        <motion.h1
          className="min-w-0 font-cinzel font-bold text-white tracking-wide uppercase md:whitespace-nowrap"
          style={{ fontSize: 'clamp(1.4rem, 6vw, 3rem)' }}
          animate={{
            textShadow: [
              "0 0 20px rgba(168, 85, 247, 0.3)",
              "0 0 40px rgba(168, 85, 247, 0.6)",
              "0 0 20px rgba(168, 85, 247, 0.3)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          7 Runų Gyvenimo Žemėlapis
        </motion.h1>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <Compass className="w-7 h-7 sm:w-10 sm:h-10 shrink-0 text-purple-400" />
        </motion.div>
      </div>
      <p
        className="font-cormorant italic text-gray-300"
        style={{ fontSize: 'clamp(1rem, 3vw, 1.75rem)' }}
      >
        Gilus dvasinis kelias su 7 aspektais
      </p>
      <p
        className="text-purple-300"
        style={{ fontSize: 'clamp(0.8rem, 2.2vw, 1.05rem)' }}
      >
        Tu centre + 6 aspektai (pagrindas, praeitis, ateitis, kliūtys, pagalba, tikslas)
      </p>
    </motion.div>
  )
}
