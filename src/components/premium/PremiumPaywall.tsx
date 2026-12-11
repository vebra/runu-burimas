import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Sparkles, Lock, UserPlus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { trackPaywallView } from '../../lib/analytics'
import { PREMIUM_BENEFITS } from '../../config/access'
import { ReadingBanner, type ReadingBannerName } from '../common/ReadingBanner'
import { PriceFrom } from './PriceFrom'

interface PremiumPaywallProps {
  title?: string
  description?: string
  features?: readonly string[]
  /** Kodėl rodomas langas – analitikai */
  reason?: 'premium_only' | 'limit_reached' | 'signup_required'
  /** Papildomas veiksmas, pvz. nemokama registracija */
  secondary?: { to: string; label: string }
  /** Kompaktiškas variantas puslapio viduje (be viso ekrano aukščio) */
  inline?: boolean
  /** Būrimo nuotrauka vietoje karūnos ženklo – parodo, kas laukia už užrakto */
  banner?: ReadingBannerName
}

export function PremiumPaywall({
  title = 'Premium Funkcija',
  description = 'Ši funkcija yra prieinama tik Premium nariams.',
  features = PREMIUM_BENEFITS,
  reason = 'premium_only',
  secondary,
  inline = false,
  banner,
}: PremiumPaywallProps) {
  useEffect(() => {
    trackPaywallView(title, reason)
  }, [title, reason])

  // Viso puslapio variante tai vienintelė puslapio antraštė, todėl ji turi būti <h1>
  const Heading = inline ? 'h2' : 'h1'

  return (
    <div className={`w-full flex justify-center items-center ${inline ? '' : 'min-h-[calc(100svh-4rem)] px-4 sm:px-6 py-10'}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center w-full max-w-xl flex flex-col items-center gap-5 sm:gap-7"
      >
        {banner ? (
          <div className="relative w-full">
            <ReadingBanner name={banner} />
            <span className="absolute left-1/2 top-full flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-500/60 bg-gray-950 shadow-lg shadow-amber-900/40">
              <Lock className="h-5 w-5 text-amber-400" aria-hidden="true" />
            </span>
          </div>
        ) : (
          <div className="relative">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-linear-to-br from-amber-500/20 to-purple-500/20 rounded-full flex items-center justify-center border-2 border-amber-500/40">
              <Crown className="w-10 h-10 sm:w-12 sm:h-12 text-amber-400" aria-hidden="true" />
            </div>
            <Lock className="absolute -top-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 text-purple-400" aria-hidden="true" />
          </div>
        )}

        <Heading className={`font-cinzel font-bold text-white ${banner ? 'mt-3' : ''}`} style={{ fontSize: 'clamp(1.5rem, 5vw, 2.5rem)' }}>
          {title}
        </Heading>

        <p className="font-cormorant italic text-gray-300 leading-relaxed" style={{ fontSize: 'clamp(1.05rem, 3vw, 1.35rem)' }}>
          {description}
        </p>

        <div
          className="bg-purple-900/30 border-2 border-amber-500/40 rounded-xl p-5 sm:p-7 w-full"
          style={{ boxShadow: '0 0 30px rgba(217, 119, 6, 0.2)' }}
        >
          <div className="flex items-center justify-center gap-2 mb-4 sm:mb-5">
            <Sparkles className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <h3 className="text-amber-300 font-cinzel font-semibold text-base sm:text-lg">Su Premium gausite</h3>
          </div>
          <ul className="text-gray-200 text-left space-y-2.5 sm:space-y-3 text-sm sm:text-base">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400 sm:h-5 sm:w-5" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full flex flex-col gap-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/premium"
              className="w-full bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-semibold text-lg py-4 px-8 rounded-xl transition-colors duration-300 shadow-lg inline-flex items-center justify-center gap-3"
              style={{ boxShadow: '0 0 25px rgba(217, 119, 6, 0.4)' }}
            >
              <Crown className="w-6 h-6" aria-hidden="true" />
              Gauti Premium
            </Link>
          </motion.div>

          {secondary && (
            <Link
              to={secondary.to}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-900/20 py-3.5 px-8 text-base font-semibold text-purple-200 transition-colors hover:bg-purple-900/40"
            >
              <UserPlus className="w-5 h-5" aria-hidden="true" />
              {secondary.label}
            </Link>
          )}
        </div>

        <p className="text-gray-400 text-sm sm:text-base">
          <PriceFrom /> Atšaukite bet kada.
        </p>
      </motion.div>
    </div>
  )
}
