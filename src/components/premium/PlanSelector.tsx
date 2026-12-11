import { useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, Loader2 } from 'lucide-react'
import { DEFAULT_PLAN, formatEur, planSavingsPercent, pricePerMonth, type Plan, type PlanId } from '../../config/access'

interface PlanSelectorProps {
  plans: readonly Plan[]
  /** Iš anksto parinktas planas (pvz. pasirinktas prieš prisijungimą); nenurodžius – populiariausias */
  initialPlanId?: PlanId
  onSubscribe: (plan: Plan) => Promise<void>
}

/** Prenumeratos plano pasirinkimas: planų sąrašas ir vienas pirkimo mygtukas */
export function PlanSelector({ plans, initialPlanId, onSubscribe }: PlanSelectorProps) {
  const [selectedId, setSelectedId] = useState(initialPlanId ?? DEFAULT_PLAN?.id)
  const [loading, setLoading] = useState(false)

  const selected = plans.find((plan) => plan.id === selectedId) ?? plans[0]
  if (!selected) return null

  const handleSubscribe = async () => {
    setLoading(true)
    try {
      await onSubscribe(selected)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border-2 border-amber-500/40 bg-gray-800/50 p-4 sm:p-7"
      style={{ boxShadow: '0 0 40px rgba(217, 119, 6, 0.2)' }}
    >
      <h2 className="mb-4 text-center font-cinzel font-bold text-white sm:mb-6" style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.6rem)' }}>
        Pasirinkite planą
      </h2>

      <div role="radiogroup" aria-label="Prenumeratos planas" className="flex flex-col gap-3">
        {plans.map((plan) => {
          const checked = plan.id === selected.id
          const savings = planSavingsPercent(plan)
          return (
            <label
              key={plan.id}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-amber-300 sm:gap-4 sm:px-5 sm:py-4 ${
                checked ? 'border-amber-400 bg-amber-500/10' : 'border-gray-700 bg-gray-900/40 hover:border-purple-500/50'
              }`}
            >
              <input
                type="radio"
                name="premium-plan"
                value={plan.id}
                checked={checked}
                onChange={() => setSelectedId(plan.id)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${checked ? 'border-amber-400' : 'border-gray-500'}`}
              >
                {checked && <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-cinzel text-base font-bold text-white sm:text-lg">{plan.name}</span>
                  {plan.popular && (
                    <span className="rounded-full bg-linear-to-r from-amber-500 to-amber-400 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-gray-900 sm:text-xs">
                      Populiariausias
                    </span>
                  )}
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-400">
                  {plan.months > 1 ? (
                    <span>
                      tik <span className="font-semibold text-green-400">{formatEur(pricePerMonth(plan))}/mėn</span>
                    </span>
                  ) : (
                    `Mokama kas ${plan.periodAcc}`
                  )}
                  {savings > 0 && (
                    <span className="rounded-full bg-green-500 px-2 py-0.5 text-[0.65rem] font-bold text-white sm:text-xs">−{savings}%</span>
                  )}
                </span>
              </span>

              <span className="shrink-0 text-right">
                <span className={`block font-cinzel text-xl font-bold sm:text-2xl ${checked ? 'text-amber-300' : 'text-white'}`}>
                  {formatEur(plan.amount)}
                </span>
                <span className="block text-xs text-gray-400 sm:text-sm">/ {plan.period}</span>
              </span>
            </label>
          )
        })}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleSubscribe}
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-amber-500 to-amber-400 px-6 py-4 text-lg font-semibold text-gray-900 shadow-lg shadow-amber-500/30 transition-colors duration-300 hover:from-amber-400 hover:to-amber-300 disabled:cursor-not-allowed disabled:opacity-50 sm:mt-6"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
            Kraunama...
          </>
        ) : (
          <>
            <Crown className="h-5 w-5" aria-hidden="true" />
            Prenumeruoti už {formatEur(selected.amount)}
          </>
        )}
      </motion.button>

      <p className="mt-3 text-center text-sm text-gray-400">
        Prenumerata atnaujinama automatiškai kas {selected.periodAcc}. Atšaukite bet kada.
      </p>
    </motion.div>
  )
}
