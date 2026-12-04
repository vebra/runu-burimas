import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { X, User, LogOut, Sparkles, Crown } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { navLinks, premiumLinks } from './navLinks'

interface MobileMenuProps {
  user: SupabaseUser | null
  pathname: string
  onSignOut: () => void
  onClose: () => void
}

/** Viso ekrano mobilusis meniu: navigacija, Premium skiltis ir vartotojo veiksmai. */
export function MobileMenu({ user, pathname, onSignOut, onClose }: MobileMenuProps) {
  return (
    <div
      className="fixed xl:hidden"
      style={{
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        background: 'linear-gradient(180deg, rgba(17, 12, 29, 0.98) 0%, rgba(10, 8, 20, 0.99) 100%)',
        zIndex: 9999,
        overflowY: 'auto',
      }}
    >
      {/* Menu header */}
      <div className="flex items-center justify-between px-4 h-16 sticky top-0 bg-gray-900/95" style={{ borderBottom: '1px solid rgba(147, 51, 234, 0.15)' }}>
        <span className="font-cinzel font-bold text-white text-2xl">Meniu</span>
        <button
          onClick={() => onClose()}
          aria-label="Uždaryti meniu"
          className="-mr-2 p-2.5 text-gray-300 hover:text-white rounded-lg transition-colors"
        >
          <X className="w-7 h-7" aria-hidden="true" />
        </button>
      </div>

      <nav className="px-3 py-3" aria-label="Mobilusis meniu">
        {/* Main navigation */}
        <div className="space-y-1.5">
          <p className="text-gray-600 text-base font-medium uppercase tracking-wider px-3 mb-3">Navigacija</p>
          {navLinks.map((link, index) => {
            const isActive = pathname === link.path
            return (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <Link
                  to={link.path}
                  onClick={() => onClose()}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-4 px-4 py-4 rounded-xl text-lg font-medium transition-all ${
                    isActive
                      ? 'text-amber-300'
                      : 'text-gray-300 active:bg-purple-900/30'
                  }`}
                  style={isActive ? {
                    background: 'linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(88, 28, 135, 0.15))',
                    border: '1px solid rgba(217, 119, 6, 0.25)',
                    boxShadow: '0 0 15px rgba(147, 51, 234, 0.1)',
                  } : undefined}
                >
                  <span className="text-base w-6 text-center" aria-hidden="true">{link.icon}</span>
                  <span>{link.label}</span>
                  {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400" />}
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Premium Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-5"
        >
          <div
            className="rounded-lg overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.08), rgba(147, 51, 234, 0.08))',
              border: '1px solid rgba(217, 119, 6, 0.2)',
            }}
          >
            <div className="flex items-center gap-2 px-4 pt-4 pb-2">
              <Crown className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <span className="text-amber-400 font-semibold text-base uppercase tracking-wider">Premium</span>
            </div>

            <div className="px-2 pb-2 space-y-1.5">
              {premiumLinks.map((link, index) => {
                const isActive = pathname === link.path
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + index * 0.04 }}
                  >
                    <Link
                      to={link.path}
                      onClick={() => onClose()}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl text-lg font-medium transition-all ${
                        isActive
                          ? 'bg-amber-500/15 text-amber-300'
                          : 'text-gray-300 active:bg-amber-500/10'
                      }`}
                    >
                      <span className="text-2xl w-10 text-center" aria-hidden="true">{link.icon}</span>
                      <span>{link.label}</span>
                      {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400" />}
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            <div style={{ borderTop: '1px solid rgba(217, 119, 6, 0.15)' }}>
              <Link
                to="/premium"
                onClick={() => onClose()}
                className="flex items-center justify-center gap-2 mx-3 my-3 py-3 rounded-xl text-lg font-semibold text-amber-900 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  boxShadow: '0 0 20px rgba(217, 119, 6, 0.3)',
                }}
              >
                <Sparkles className="w-6 h-6" aria-hidden="true" />
                <span>Gauti Premium</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* User section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-6 pt-5"
          style={{ borderTop: '1px solid rgba(147, 51, 234, 0.15)' }}
        >
          {user ? (
            <div className="space-y-1">
              <Link
                to="/profilis"
                onClick={() => onClose()}
                className="flex items-center gap-4 px-4 py-4 rounded-xl text-lg text-gray-300 active:bg-gray-800/50 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-purple-700/40 border border-purple-500/30 flex items-center justify-center shrink-0">
                  <User className="w-6 h-6 text-purple-300" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-medium text-lg block">Profilis</span>
                  <p className="text-gray-500 text-base truncate">{user.email}</p>
                </div>
              </Link>
              <button
                onClick={() => {
                  onSignOut()
                  onClose()
                }}
                className="flex items-center gap-4 w-full px-4 py-4 rounded-xl text-lg text-gray-500 active:bg-red-500/10 active:text-red-400 transition-all"
              >
                <div className="w-12 h-12 rounded-full bg-gray-800/50 flex items-center justify-center shrink-0">
                  <LogOut className="w-6 h-6" aria-hidden="true" />
                </div>
                <span>Atsijungti</span>
              </button>
            </div>
          ) : (
            <Link
              to="/prisijungti"
              onClick={() => onClose()}
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl text-lg font-semibold text-white transition-all border border-purple-400/20"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #6d28d9)',
                boxShadow: '0 4px 20px rgba(124, 58, 237, 0.3)',
              }}
            >
              <Sparkles className="w-6 h-6" aria-hidden="true" />
              <span>Prisijungti</span>
            </Link>
          )}
        </motion.div>
      </nav>
    </div>
  )
}
