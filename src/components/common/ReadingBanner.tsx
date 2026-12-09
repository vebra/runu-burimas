import { motion } from 'framer-motion'
import trys640 from '../../assets/baneriai/trys-runos-640.webp'
import trys1280 from '../../assets/baneriai/trys-runos-1280.webp'
import taipNe640 from '../../assets/baneriai/taip-ne-640.webp'
import taipNe1280 from '../../assets/baneriai/taip-ne-1280.webp'
import meile640 from '../../assets/baneriai/meiles-burimas-640.webp'
import meile1280 from '../../assets/baneriai/meiles-burimas-1280.webp'
import keltu640 from '../../assets/baneriai/keltu-kryzius-640.webp'
import keltu1280 from '../../assets/baneriai/keltu-kryzius-1280.webp'
import metu640 from '../../assets/baneriai/metu-runos-640.webp'
import metu1280 from '../../assets/baneriai/metu-runos-1280.webp'

/**
 * Būrimų puslapių nuotraukos (2:1). Tų pačių nuotraukų 1200x630 versijos socialiniams tinklams –
 * public/og-<pavadinimas>.jpg, jos priskiriamos scripts/generate-meta.mjs ir puslapio useSEO().
 */
const BANNERS = {
  'trys-runos': {
    small: trys640,
    large: trys1280,
    alt: 'Trys runų akmenys eilėje ant lininio audinio žvakės šviesoje – praeitis, dabartis ir ateitis',
  },
  'taip-ne': {
    small: taipNe640,
    large: taipNe1280,
    alt: 'Vienas runų akmuo su švytinčia Tiwaz runa ant lininio audinio, už jo – odinis runų maišelis ir žvakė',
  },
  'meiles-burimas': {
    small: meile640,
    large: meile1280,
    alt: 'Du susiglaudę runų akmenys su Gebo ir Wunjo runomis, apjuosti raudonu siūlu, aplink – rožių žiedlapiai',
  },
  'keltu-kryzius': {
    small: keltu640,
    large: keltu1280,
    alt: 'Dešimt runų akmenų, išdėliotų Keltų kryžiumi ant lininio audinio: šeši kryžiuje ir keturi stulpelyje',
  },
  'metu-runos': {
    small: metu640,
    large: metu1280,
    alt: 'Dvylika runų akmenų, išdėliotų ratu aplink degančią žvakę – po vieną kiekvienam metų mėnesiui',
  },
} as const

export type ReadingBannerName = keyof typeof BANNERS

/** Ta pati nuotrauka be animacijos ir rėmelio – kortelėms, kur dydį nustato tėvinis elementas */
export function ReadingBannerTile({ name, sizes, className = '' }: { name: ReadingBannerName; sizes: string; className?: string }) {
  const banner = BANNERS[name]
  return (
    <img
      src={banner.small}
      srcSet={`${banner.small} 640w, ${banner.large} 1280w`}
      sizes={sizes}
      width={1280}
      height={640}
      loading="lazy"
      decoding="async"
      alt={banner.alt}
      className={`block aspect-2/1 w-full object-cover ${className}`}
    />
  )
}

/** Nuotrauka būrimo puslapio viršuje. Rodoma tik prieš traukiant runas, kad vėliau nestumtų jų žemyn. */
export function ReadingBanner({ name, className = '' }: { name: ReadingBannerName; className?: string }) {
  const banner = BANNERS[name]
  return (
    <motion.img
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      src={banner.small}
      srcSet={`${banner.small} 640w, ${banner.large} 1280w`}
      sizes="(min-width: 704px) 672px, calc(100vw - 32px)"
      width={1280}
      height={640}
      decoding="async"
      fetchPriority="high"
      alt={banner.alt}
      className={`mx-auto block aspect-2/1 w-full max-w-2xl rounded-2xl border border-amber-500/30 object-cover shadow-2xl shadow-amber-900/30 ${className}`}
    />
  )
}
