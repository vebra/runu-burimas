import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Crown, ChevronDown } from 'lucide-react'
import { premiumLinks } from './navLinks'

interface PremiumDropdownProps {
  pathname: string
}

/** Kompiuterio navigacijos išskleidžiamas „Premium" meniu su premium būrimų nuorodomis. */
export function PremiumDropdown({ pathname }: PremiumDropdownProps) {
  const [premiumMenuOpen, setPremiumMenuOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setPremiumMenuOpen(!premiumMenuOpen)}
        onBlur={() => setTimeout(() => setPremiumMenuOpen(false), 150)}
        aria-expanded={premiumMenuOpen}
        aria-haspopup="true"
        className={`relative px-2.5 2xl:px-3.5 py-2 rounded-lg text-[15px] 2xl:text-base font-medium whitespace-nowrap transition-colors duration-300 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
          premiumLinks.some(l => pathname === l.path)
            ? 'text-amber-300'
            : 'text-amber-400 hover:text-amber-300'
        }`}
      >
        <Crown className="w-5 h-5" aria-hidden="true" />
        <span>Premium</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${premiumMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <AnimatePresence>
        {premiumMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-xl border border-amber-600/30 rounded-xl shadow-xl overflow-hidden z-50"
          >
            {premiumLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setPremiumMenuOpen(false)}
                className={`flex items-center gap-3 px-5 py-3.5 text-base transition-all ${
                  pathname === link.path
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'text-gray-300 hover:bg-amber-500/10 hover:text-amber-200'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
            <div className="border-t border-gray-700/50">
              <Link
                to="/premium"
                onClick={() => setPremiumMenuOpen(false)}
                className="flex items-center gap-3 px-5 py-3.5 text-base text-amber-400 hover:bg-amber-500/10 transition-all"
              >
                <Sparkles className="w-5 h-5" />
                <span>Gauti Premium</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
