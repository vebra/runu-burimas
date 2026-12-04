import { motion, type Variants } from 'framer-motion'
import { useState, type ReactNode } from 'react'
import { detectMobile } from '../../hooks/useIsMobile'

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: 'easeIn' } },
}

/** Puslapio perėjimo animacija. Telefone išjungta – turinys rodomas iš karto. */
export function PageTransition({ children }: { children: ReactNode }) {
  // Fiksuojama vieną kartą: jei reikšmė keistųsi pasukus telefoną, pasikeistų apgaubiantis elementas,
  // puslapis būtų sumontuotas iš naujo ir naudotojas prarastų jau ištrauktas runas.
  const [isMobile] = useState(() => detectMobile(true))

  if (isMobile) {
    return <div>{children}</div>
  }

  return (
    <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
      {children}
    </motion.div>
  )
}
