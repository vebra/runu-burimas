import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Crown, ArrowRight } from 'lucide-react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { usePremium } from '../hooks/usePremium'
import { useSEO } from '../hooks/useSEO'
import { useToast } from '../hooks/useToast'
import { PricingCard } from '../components/premium/PricingCard'
import { FeatureComparison } from '../components/premium/FeatureComparison'
import { PremiumFaq } from '../components/premium/PremiumFaq'
import { PremiumActive } from '../components/premium/PremiumActive'
import { ActivationCode } from '../components/premium/ActivationCode'
import { PREMIUM_BENEFITS, PRICING } from '../config/access'
import { trackPremiumPageView, trackCheckoutStarted, trackSubscriptionCreated } from '../lib/analytics'

// Stripe kainų ID – turi sutapti su Stripe paskyra
const STRIPE_PRICES = {
  monthly: import.meta.env.VITE_STRIPE_MONTHLY_PRICE_ID || 'price_1SxB5uCrkUOUgzqjCcVu0scW',
  yearly: import.meta.env.VITE_STRIPE_YEARLY_PRICE_ID || 'price_1SxB8UCrkUOUgzqjLVUKgcEs',
}

export function Premium() {
  useSEO({
    title: 'Premium Narystė',
    description: `Atrakinkite visas Runų Būrimo funkcijas — neriboti būrimai, Keltų Kryžius, Meilės Būrimas, AI interpretacijos ir daugiau. Premium narystė nuo ${PRICING.yearly.perMonthLabel}/mėn.`,
    keywords: 'premium būrimas, runų premium, keltų kryžius, meilės būrimas, 5 runų kryžius, 7 runų žemėlapis, AI interpretacija, runų prenumerata',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Runų Būrimas Premium',
      description: 'Premium narystė su visais būrimo metodais ir AI interpretacijomis.',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'EUR',
        lowPrice: PRICING.monthly.amount,
        highPrice: PRICING.yearly.amount,
        offerCount: 2,
      },
    },
  })
  const { user } = useAuth()
  const { isPremium, subscription, createCheckout, openCustomerPortal, verifySession, loading } = usePremium()
  const toast = useToast()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => { trackPremiumPageView() }, [])

  // Grįžus iš Stripe – patvirtiname mokėjimą ir aktyvuojame prenumeratą
  useEffect(() => {
    const checkoutStatus = searchParams.get('checkout')
    const sessionId = searchParams.get('session_id')

    if (checkoutStatus === 'success' && sessionId) {
      verifySession(sessionId).then((success) => {
        if (success) {
          trackSubscriptionCreated('stripe')
          toast.success('Sveikiname! Jūsų Premium prenumerata aktyvuota!')
        } else {
          toast.error('Nepavyko patvirtinti prenumeratos. Pabandykite atnaujinti puslapį.')
        }
        navigate('/premium', { replace: true })
      })
    } else if (checkoutStatus === 'success') {
      toast.success('Mokėjimas sėkmingas! Prenumerata bus aktyvuota per kelias minutes.')
      navigate('/premium', { replace: true })
    } else if (checkoutStatus === 'canceled') {
      toast.info('Mokėjimas atšauktas')
      navigate('/premium', { replace: true })
    }
  }, [searchParams, toast, navigate, verifySession])

  const handleSubscribe = async (priceId: string) => {
    if (!user) {
      toast.info('Prisijunkite arba sukurkite paskyrą, kad galėtumėte prenumeruoti')
      navigate('/prisijungti')
      return
    }

    trackCheckoutStarted(priceId === STRIPE_PRICES.yearly ? 'yearly' : 'monthly')
    const url = await createCheckout(priceId)
    if (url) {
      window.location.href = url
    } else {
      toast.error('Nepavyko sukurti užsakymo. Bandykite dar kartą.')
    }
  }

  const handleManageSubscription = async () => {
    const url = await openCustomerPortal()
    if (url) {
      window.location.href = url
    } else {
      toast.error('Nepavyko atidaryti prenumeratos valdymo')
    }
  }

  if (loading) {
    return (
      <div className="min-h-[calc(100svh-4rem)] flex items-center justify-center" role="status" aria-label="Kraunama">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
          <Crown className="w-16 h-16 text-amber-400" aria-hidden="true" />
        </motion.div>
      </div>
    )
  }

  if (isPremium && subscription) {
    return <PremiumActive subscription={subscription} onManage={handleManageSubscription} />
  }

  return (
    <div className="px-4 sm:px-6 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-8 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-5">
            <Crown className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 text-amber-400" aria-hidden="true" />
            <h1 className="font-cinzel font-bold tracking-wide text-gradient-gold" style={{ fontSize: 'clamp(1.75rem, 6vw, 3.75rem)' }}>
              Premium
            </h1>
            <Crown className="w-8 h-8 sm:w-12 sm:h-12 md:w-14 md:h-14 text-amber-400" aria-hidden="true" />
          </div>
          <p className="font-cormorant italic text-gray-300 max-w-2xl leading-relaxed text-center" style={{ fontSize: 'clamp(1.05rem, 3vw, 1.5rem)' }}>
            Atrakinkite visas runų išminties paslaptis – burkite be apribojimų
          </p>
        </motion.div>

        {/* Kainos – pirmiausia, kad nereikėtų slinkti iki mygtuko */}
        <div className="grid md:grid-cols-2 gap-8 sm:gap-8 mb-10 sm:mb-14">
          <PricingCard
            name="Metinis"
            price={PRICING.yearly.label}
            period="metai"
            priceNote={`tik ${PRICING.yearly.perMonthLabel}/mėn`}
            description="Geriausias pasiūlymas"
            features={PREMIUM_BENEFITS}
            priceId={STRIPE_PRICES.yearly}
            isPopular
            savings={PRICING.yearly.savings}
            onSubscribe={handleSubscribe}
          />
          <PricingCard
            name="Mėnesinis"
            price={PRICING.monthly.label}
            period="mėn"
            description="Idealus išbandymui"
            features={PREMIUM_BENEFITS}
            priceId={STRIPE_PRICES.monthly}
            onSubscribe={handleSubscribe}
          />
        </div>

        <FeatureComparison />
        <PremiumFaq />

        {user ? (
          <ActivationCode />
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-center mt-8 sm:mt-10">
            <p className="text-gray-300 text-base sm:text-lg mb-4">
              Jau turite paskyrą?{' '}
              <Link to="/prisijungti" className="text-amber-400 hover:text-amber-300 font-semibold">
                Prisijunkite
              </Link>{' '}
              ir prenumeruokite Premium
            </p>
            <Link to="/prisijungti" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors text-base sm:text-lg">
              Sukurti paskyrą <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  )
}
