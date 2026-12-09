import { memo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, type Variants } from 'framer-motion'
import { ArrowRight, ChevronRight, Crown } from 'lucide-react'
import type { Feature } from './homeData'
import { FeatureDiagram } from './FeatureDiagram'

const featureItemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

/**
 * Funkcijos kortelė su būrimo išdėstymo schema. Kompiuteryje – vertikali su 3D pasvirimu pagal pelę,
 * telefone – kompaktiška horizontali eilutė (schema kairėje, tekstas dešinėje).
 */
export const FeatureCard = memo(function FeatureCard({ feature }: { feature: Feature }) {
  const cardRef = useRef<HTMLDivElement>(null)

  // Pelės pozicija 3D pasvirimui
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      variants={featureItemVariants}
      className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-1rem)]"
      style={{ perspective: 1000 }}
    >
      <Link to={feature.path} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative h-full"
        >
          {/* Švytintis rėmelis užvedus pelę */}
          <div
            className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `linear-gradient(135deg, ${feature.glowColor}, transparent 40%, transparent 60%, ${feature.glowColor})`,
            }}
            aria-hidden="true"
          />

          <div
            className={`
              relative h-full overflow-hidden rounded-2xl border transition-colors duration-500
              bg-linear-to-br from-gray-900/95 via-gray-800/90 to-gray-900/95
              flex items-center gap-4 p-4 text-left
              sm:flex-col sm:gap-0 sm:p-6 sm:text-center lg:p-7
              ${feature.premium
                ? 'border-amber-500/40 group-hover:border-amber-400/70'
                : 'border-gray-700/50 group-hover:border-purple-500/60'
              }
            `}
            style={{
              boxShadow: feature.premium
                ? `0 0 32px ${feature.glowColor}, inset 0 1px 0 rgba(255,255,255,0.1)`
                : 'inset 0 1px 0 rgba(255,255,255,0.05)',
            }}
          >
            {/* Švytėjimas iš viršaus užvedus pelę */}
            <div
              className="absolute inset-0 pointer-events-none rounded-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"
              style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glowColor} 0%, transparent 60%)` }}
              aria-hidden="true"
            />

            {/* Premium ženklelis */}
            {feature.premium && (
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1 bg-amber-500/20 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-amber-500/40">
                <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" aria-hidden="true" />
                <span className="text-[10px] sm:text-xs font-medium text-amber-300">Premium</span>
              </div>
            )}

            {/* Išdėstymo schema */}
            <div
              className={`relative shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl flex items-center justify-center bg-linear-to-br ${feature.color} shadow-lg transition-transform duration-300 group-hover:-translate-y-1`}
              style={{ boxShadow: `0 10px 30px -10px ${feature.glowColor}` }}
            >
              <FeatureDiagram kind={feature.diagram} className="w-12 h-12 sm:w-[4.5rem] sm:h-[4.5rem]" />
            </div>

            {/* Tekstas */}
            <div className="relative min-w-0 flex-1 sm:flex sm:flex-col sm:items-center">
              <h3 className={`font-cinzel font-semibold text-white group-hover:text-amber-200 transition-colors duration-300 text-base sm:text-xl sm:mt-5 ${feature.premium ? 'pr-16 sm:pr-0' : ''}`}>
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-snug sm:leading-relaxed mt-1 sm:mt-3 sm:flex-1">
                {feature.description}
              </p>

              {/* „Atidaryti" – tik didesniuose ekranuose */}
              <div className="hidden sm:flex items-center justify-center gap-2 mt-5 text-purple-400 group-hover:text-amber-400 transition-colors duration-300">
                <span className="text-base font-medium">Atidaryti</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true" />
              </div>
            </div>

            {/* Rodyklė telefone */}
            <ChevronRight className="relative sm:hidden shrink-0 w-5 h-5 text-gray-500" aria-hidden="true" />

            {/* Dekoratyvus kampo švytėjimas */}
            <div className="hidden sm:block absolute bottom-0 right-0 w-24 h-24 overflow-hidden pointer-events-none opacity-20 group-hover:opacity-50 transition-opacity duration-300" aria-hidden="true">
              <div className={`absolute bottom-0 right-0 w-40 h-40 bg-linear-to-tl ${feature.color} rounded-full translate-x-1/2 translate-y-1/2 blur-sm`} />
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  )
})
