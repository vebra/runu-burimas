import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Subscription } from '../../types/database'

const PLAN_LABELS: Record<string, string> = {
  monthly: 'Mėnesinis',
  yearly: 'Metinis',
  admin: 'Aktyvavimo kodas',
  promo: 'Aktyvavimo kodas',
}

const PREMIUM_READINGS = [
  { to: '/penkiu-runu-kryzius', emoji: '✨', label: '5 Runų Kryžius', className: 'bg-purple-900/30 border-purple-500/30 hover:border-purple-500/50' },
  { to: '/septiniu-runu-zemelapis', emoji: '🗺️', label: '7 Runų Žemėlapis', className: 'bg-purple-900/30 border-purple-500/30 hover:border-purple-500/50' },
  { to: '/meiles-skaitymas', emoji: '💕', label: 'Meilės Būrimas', className: 'bg-pink-900/30 border-pink-500/30 hover:border-pink-500/50' },
  { to: '/celtic-kryzius', emoji: '🔮', label: 'Keltų Kryžius', className: 'bg-amber-900/30 border-amber-500/30 hover:border-amber-500/50' },
]

interface PremiumActiveProps {
  subscription: Subscription
  onManage: () => void
}

/** Vaizdas Premium nariui: prenumeratos informacija ir nuorodos į Premium būrimus */
export function PremiumActive({ subscription, onManage }: PremiumActiveProps) {
  // Kodu suteikta narystė Stripe paskyros neturi – valdymo mygtukas jai nerodomas
  const managedByStripe = !!subscription.stripe_customer_id
  const unlimited = !managedByStripe && !subscription.current_period_end

  return (
    <div className="px-4 sm:px-6 pb-24 w-full flex flex-col items-center" style={{ paddingTop: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <div className="w-full max-w-xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-6 sm:mt-8 mb-8 sm:mb-12">
          <Crown className="mx-auto mb-4 w-12 h-12 sm:w-16 sm:h-16 text-amber-400" aria-hidden="true" />
          <h1 className="text-3xl sm:text-4xl font-cinzel font-bold text-white mb-3">Jūs esate Premium narys!</h1>
          <p className="font-cormorant text-lg sm:text-xl text-gray-300 italic">Džiaukitės visomis Premium funkcijomis</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gray-800/50 border-2 border-amber-500/40 rounded-2xl p-5 sm:p-6"
          style={{ boxShadow: '0 0 40px rgba(217, 119, 6, 0.3)' }}
        >
          <h2 className="text-lg sm:text-xl font-cinzel font-semibold text-amber-300 mb-4">Prenumeratos informacija</h2>

          <dl className="space-y-3 text-gray-300 text-sm sm:text-base">
            <div className="flex justify-between gap-4">
              <dt>Planas:</dt>
              <dd className="text-white font-semibold">{PLAN_LABELS[subscription.plan_type ?? ''] ?? 'Premium'}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Būsena:</dt>
              <dd className="text-green-400 font-semibold">Aktyvus</dd>
            </div>
            {subscription.current_period_end && !unlimited && (
              <div className="flex justify-between gap-4">
                <dt>Galioja iki:</dt>
                <dd className="text-white">{new Date(subscription.current_period_end).toLocaleDateString('lt-LT')}</dd>
              </div>
            )}
          </dl>

          {subscription.cancel_at_period_end && (
            <p className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
              Prenumerata bus atšaukta periodo pabaigoje
            </p>
          )}

          {managedByStripe && (
            <button
              onClick={onManage}
              className="w-full mt-5 sm:mt-6 py-3 px-6 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-medium transition-colors text-sm sm:text-base"
            >
              Valdyti prenumeratą
            </button>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4">
          {PREMIUM_READINGS.map((item) => (
            <Link key={item.to} to={item.to} className={`p-3.5 sm:p-4 border rounded-xl transition-colors text-center ${item.className}`}>
              <span className="text-xl sm:text-2xl mb-1.5 sm:mb-2 block" aria-hidden="true">{item.emoji}</span>
              <span className="text-white text-xs sm:text-sm font-medium">{item.label}</span>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
