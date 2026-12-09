import { motion, useTransform, type MotionValue } from 'framer-motion'
import hero1280 from '../../assets/hero-runos-1280.webp'
import hero1920 from '../../assets/hero-runos-1920.webp'

// Iš anksto apskaičiuotos dalelių pozicijos (be Math.random() renderinimo metu)
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  xOffset: ((i * 31 + 11) % 50) - 25,
  duration: 4 + ((i * 43 + 17) % 40) / 10,
  delay: ((i * 29 + 3) % 50) / 10,
}))

/**
 * „Hero" fonas kompiuteriams: runų akmenų nuotrauka, prigludusi prie apačios, virš jos – tamsėjantis
 * sluoksnis antraštei ir kylančios kibirkštys. Akmenys nuotraukoje guli apatiniame trečdalyje,
 * todėl tekstas dėliojamas viršuje (žr. DesktopHero).
 */
export function HeroBackground({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.img
        src={hero1280}
        srcSet={`${hero1280} 1280w, ${hero1920} 1920w`}
        sizes="100vw"
        width={1920}
        height={1080}
        alt=""
        decoding="async"
        fetchPriority="high"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{ y: photoY, scale: photoScale }}
        className="absolute inset-0 h-full w-full origin-bottom object-cover object-bottom"
      />

      {/* Viršus tamsėja antraštei, apačia susilieja su puslapio fonu */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to bottom,
              rgba(15, 10, 26, 0.94) 0%,
              rgba(15, 10, 26, 0.8) 28%,
              rgba(15, 10, 26, 0.35) 48%,
              rgba(15, 10, 26, 0) 62%,
              rgba(15, 10, 26, 0) 84%,
              rgba(10, 6, 18, 0.95) 100%)
          `,
        }}
      />

      {/* Violetinė migla viršuje – svetainės spalva virš šiltos žvakių šviesos */}
      <motion.div
        className="absolute inset-x-0 top-0 h-2/3"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 50% 0%, rgba(147, 51, 234, 0.28) 0%, transparent 70%),
            radial-gradient(ellipse 50% 40% at 15% 20%, rgba(99, 102, 241, 0.14) 0%, transparent 60%)
          `,
        }}
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Kylančios kibirkštys */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full"
          style={{
            left: p.left,
            top: p.top,
            background: i % 3 === 0 ? 'rgba(167, 139, 250, 0.6)' : 'rgba(251, 191, 36, 0.7)',
            boxShadow: i % 3 === 0 ? '0 0 6px rgba(167, 139, 250, 0.8)' : '0 0 6px rgba(251, 191, 36, 0.9)',
          }}
          animate={{ y: [0, -100, 0], x: [0, p.xOffset, 0], opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
        />
      ))}
    </div>
  )
}
