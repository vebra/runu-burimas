import { motion } from 'framer-motion'
import picture640 from '../../assets/kuciu-burimas-640.webp'
import picture1024 from '../../assets/kuciu-burimas-1024.webp'

/** Šventinė Kūčių būrimo nuotrauka (kvadratinė). Socialiniams tinklams skirta jos versija – public/og-kuciu-burimas.jpg */
export function KuciosPicture({ className = '' }: { className?: string }) {
  return (
    <motion.img
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      src={picture640}
      srcSet={`${picture640} 640w, ${picture1024} 1024w`}
      sizes="(min-width: 512px) 448px, calc(100vw - 32px)"
      width={1024}
      height={1024}
      decoding="async"
      alt="Kūčių būrimas runomis: trys švytinčios runos ant lininės staltiesės, šalia žvakės, eglės šakos ir šiaudinė žvaigždė"
      className={`mx-auto aspect-square w-full max-w-md rounded-2xl border border-amber-500/30 shadow-2xl shadow-amber-900/30 ${className}`}
    />
  )
}
