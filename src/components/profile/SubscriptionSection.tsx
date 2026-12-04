import { motion } from 'framer-motion'
import { Crown, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Subscription } from '../../types/database'

interface SubscriptionSectionProps {
  isPremium: boolean
  subscription: Subscription | null
  premiumLoading: boolean
  portalLoading: boolean
  onManageSubscription: () => void
}

const PLAN_LABELS: Record<string, string> = {
  monthly: 'Mėnesinis',
  yearly: 'Metinis',
  admin: 'Aktyvavimo kodas',
  promo: 'Aktyvavimo kodas',
}

/** Prenumeratos blokas: Premium narystės būsena arba kvietimas įsigyti Premium */
export function SubscriptionSection({ isPremium, subscription, premiumLoading, portalLoading, onManageSubscription }: SubscriptionSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.22 }}
      className={`border-2 rounded-xl ${
        isPremium
          ? 'bg-linear-to-r from-amber-900/20 to-purple-900/20 border-amber-500/40'
          : 'bg-gray-800/50 border-gray-700'
      }`}
      style={{ padding: '1.5rem', marginBottom: '57px', boxShadow: isPremium ? '0 0 30px rgba(217, 119, 6, 0.2)' : 'none' }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <Crown className={`w-6 h-6 ${isPremium ? 'text-amber-400' : 'text-gray-500'}`} />
          <h3 className="text-lg font-cinzel font-semibold text-white">
            {isPremium ? 'Premium Narystė' : 'Prenumerata'}
          </h3>
        </div>
        {isPremium && (
          <span className="bg-amber-500/20 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full">
            AKTYVUS
          </span>
        )}
      </div>

      {premiumLoading ? (
        <div className="h-16 bg-gray-700/30 rounded animate-pulse" />
      ) : isPremium && subscription ? (
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Planas:</span>
            <span className="text-white font-medium">
              {PLAN_LABELS[subscription.plan_type ?? ''] ?? 'Premium'}
            </span>
          </div>
          {subscription.current_period_end && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Galioja iki:</span>
              <span className="text-white">
                {new Date(subscription.current_period_end).toLocaleDateString('lt-LT')}
              </span>
            </div>
          )}
          {subscription.cancel_at_period_end && (
            <div className="mt-3 p-2 bg-red-500/10 border border-red-500/30 rounded-lg">
              <p className="text-red-400 text-xs">
                Prenumerata bus atšaukta periodo pabaigoje
              </p>
            </div>
          )}
          {/* Kodu suteikta narystė Stripe paskyros neturi – valdymo mygtukas jai nerodomas */}
          {subscription.stripe_customer_id && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onManageSubscription}
            disabled={portalLoading}
            className="w-full mt-4 py-2.5 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {portalLoading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              >
                <Settings className="w-4 h-4" />
              </motion.div>
            ) : (
              <Settings className="w-4 h-4" />
            )}
            Valdyti prenumeratą
          </motion.button>
          )}
        </div>
      ) : (
        <div className="text-center" style={{ paddingBottom: '2px' }}>
          <p className="text-gray-400 text-sm mb-6">
            Atrakinkite visas Premium funkcijas ir būrimus
          </p>
          <Link
            to="/premium"
            className="inline-flex items-center gap-3 bg-linear-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all shadow-lg shadow-amber-500/20"
          >
            <Crown className="w-6 h-6" />
            Gauti Premium
          </Link>
        </div>
      )}
    </motion.div>
  )
}
