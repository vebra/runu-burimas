import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, ArrowRight, Check, Sparkles } from 'lucide-react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { usePremium } from '../hooks/usePremium'
import { useSEO } from '../hooks/useSEO'
import { useToast } from '../hooks/useToast'
import { PlanSelector } from '../components/premium/PlanSelector'
import { FeatureComparison } from '../components/premium/FeatureComparison'
import { PremiumShowcase } from '../components/premium/PremiumShowcase'
import { PremiumFaq } from '../components/premium/PremiumFaq'
import { PremiumActive } from '../components/premium/PremiumActive'
import { ActivationCode } from '../components/premium/ActivationCode'
import { ACTIVE_PLANS, BEST_VALUE_PLAN, PLANS, PREMIUM_BENEFITS, formatEur, pricePerMonth, type Plan } from '../config/access'
import {
  trackPremiumPageView,
  trackPlanSelected,
  trackCheckoutLoginRequired,
  trackCheckoutResumed,
  trackCheckoutStarted,
  trackPurchase,
} from '../lib/analytics'
import { clearPlanIntent, readPlanIntent, rememberPlanIntent } from '../lib/planIntent'

/** Planas, kurį lankytojas pasirinko prieš išeidamas mokėti į Stripe – grįžus iš jo GA sužino pirkimo sumą */
const PENDING_PLAN_KEY = 'rune-app-pending-plan'

function rememberPendingPlan(plan: Plan) {
  try {
    sessionStorage.setItem(PENDING_PLAN_KEY, plan.id)
  } catch {
    // sessionStorage nepasiekiama – pirkimas GA bus užfiksuotas be sumos
  }
}

function readPendingPlan(): Plan | undefined {
  try {
    const id = sessionStorage.getItem(PENDING_PLAN_KEY)
    return PLANS.find((plan) => plan.id === id)
  } catch {
    return undefined
  }
}

const PLAN_AMOUNTS = ACTIVE_PLANS.map((plan) => plan.amount)
const PRICE_FROM = BEST_VALUE_PLAN ? ` Premium narystė nuo ${formatEur(pricePerMonth(BEST_VALUE_PLAN))}/mėn.` : ''

export function Premium() {
  useSEO({
    title: 'Premium Narystė',
    description: `Atrakinkite visas Runų Būrimo funkcijas — neriboti būrimai, Keltų Kryžius, Meilės Būrimas, AI interpretacijos ir daugiau.${PRICE_FROM}`,
    keywords: 'premium būrimas, runų premium, keltų kryžius, meilės būrimas, 5 runų kryžius, 7 runų žemėlapis, AI interpretacija, runų prenumerata',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Runų Būrimas Premium',
      description: 'Premium narystė su visais būrimo metodais ir AI interpretacijomis.',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'EUR',
        lowPrice: Math.min(...PLAN_AMOUNTS).toFixed(2),
        highPrice: Math.max(...PLAN_AMOUNTS).toFixed(2),
        offerCount: ACTIVE_PLANS.length,
      },
    },
  })
  const { user, loading: authLoading } = useAuth()
  const { isPremium, subscription, createCheckout, openCustomerPortal, verifySession, loading } = usePremium()
  const toast = useToast()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  useEffect(() => { trackPremiumPageView() }, [])

  // Grįžus iš Stripe – patvirtiname mokėjimą ir aktyvuojame prenumeratą
  const verifiedSession = useRef<string | null>(null)
  useEffect(() => {
    const checkoutStatus = searchParams.get('checkout')
    const sessionId = searchParams.get('session_id')

    if (checkoutStatus === 'success' && sessionId) {
      // Grįžus iš Stripe puslapis kraunamas iš naujo: kol prisijungimo sesija neužkrauta, tikrinti negalima –
      // kitaip sumokėjęs lankytojas pamatytų klaidą. Tas pats mokėjimas tikrinamas tik vieną kartą.
      if (authLoading || verifiedSession.current === sessionId) return
      verifiedSession.current = sessionId
      verifySession(sessionId).then((success) => {
        if (success) {
          trackPurchase(sessionId, readPendingPlan())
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
  }, [searchParams, toast, navigate, verifySession, authLoading])

  /** Sukuria Stripe mokėjimo sesiją ir nukreipia į ją */
  const startCheckout = useCallback(async (plan: Plan) => {
    trackCheckoutStarted(plan)
    const url = await createCheckout(plan.stripePriceId)
    if (url) {
      rememberPendingPlan(plan)
      window.location.href = url
    } else {
      toast.error('Nepavyko sukurti užsakymo. Bandykite dar kartą.')
    }
  }, [createCheckout, toast])

  const handleSubscribe = async (plan: Plan) => {
    trackPlanSelected(plan, !!user)
    if (!user) {
      // Planas įsimenamas – prisijungus ar užsiregistravus mokėjimas tęsiamas be antro paspaudimo
      rememberPlanIntent(plan)
      trackCheckoutLoginRequired(plan)
      toast.info('Sukurkite paskyrą arba prisijunkite – iškart po to tęsime mokėjimą')
      navigate('/prisijungti')
      return
    }

    await startCheckout(plan)
  }

  // Prieš prisijungimą pasirinktas planas: parenkamas sąraše ir, jau prisijungus, iškart tęsiamas mokėjimas
  const [intentPlan] = useState(() => readPlanIntent())
  const resumeHandled = useRef(false)
  useEffect(() => {
    // Grįžus iš Stripe (?checkout=...) netęsiama – tą atvejį tvarko aukščiau esantis efektas
    if (loading || !user || resumeHandled.current || searchParams.get('checkout')) return
    const plan = readPlanIntent(user)
    if (!plan) return
    resumeHandled.current = true
    // Pamirštama prieš nukreipiant – kitaip atšaukus mokėjimą lankytojas būtų vėl siunčiamas į Stripe
    clearPlanIntent(user)
    if (isPremium) return
    trackCheckoutResumed(plan)
    toast.info(`Tęsiame: ${plan.name} planas – nukreipiame į mokėjimą…`)
    void startCheckout(plan)
  }, [loading, user, isPremium, searchParams, toast, startCheckout])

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
        <div className="grid items-start gap-6 md:grid-cols-[1.15fr_1fr] md:gap-8 mb-10 sm:mb-14">
          <PlanSelector plans={ACTIVE_PLANS} initialPlanId={intentPlan?.id} onSubscribe={handleSubscribe} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="rounded-2xl border-2 border-purple-500/30 bg-purple-900/20 p-5 sm:p-7"
          >
            <div className="mb-4 flex items-center justify-center gap-2 sm:mb-5">
              <Sparkles className="h-5 w-5 text-amber-400" aria-hidden="true" />
              <h2 className="font-cinzel text-base font-semibold text-amber-300 sm:text-lg">Kiekvienas planas suteikia</h2>
            </div>
            <ul className="space-y-3 sm:space-y-3.5">
              {PREMIUM_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 sm:gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-400 sm:h-5 sm:w-5" aria-hidden="true" />
                  <span className="text-sm leading-normal text-gray-200 sm:text-base">{benefit}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <PremiumShowcase />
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
