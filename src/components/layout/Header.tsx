import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Menu, X, User, LogOut, ArrowLeft, Sparkles, Crown } from 'lucide-react'
import type { User as SupabaseUser } from '@supabase/supabase-js'
import { usePremium } from '../../hooks/usePremium'
import { navLinks } from './navLinks'
import { PremiumDropdown } from './PremiumDropdown'
import { MobileMenu } from './MobileMenu'

interface HeaderProps {
  user: SupabaseUser | null
  onSignOut: () => void
}

export function Header({ user, onSignOut }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { isPremium, loading: premiumLoading } = usePremium()

  // Body scroll lock when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  // Escape key support
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [mobileMenuOpen])

  // Track scroll for header background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gray-900/95 md:backdrop-blur-xl border-b border-amber-600/20 shadow-lg shadow-black/20'
          : 'bg-gray-900/95 md:bg-gray-900/80 md:backdrop-blur-md'
      }`}
    >
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: '1500px' }} className="px-4 md:px-8">
        <div className="flex items-center justify-between gap-3 h-16">
          {/* Left side - Logo and back button */}
          <div className="flex items-center gap-3">
            {location.pathname !== '/' && (
              <motion.div
                className="xl:hidden"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <Link
                  to="/"
                  className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-all duration-300 group -ml-2 px-2 py-2 rounded-lg hover:bg-amber-500/10"
                  aria-label="Grįžti į pradžią"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                  <span className="hidden sm:inline text-sm font-medium">Atgal</span>
                </Link>
              </motion.div>
            )}

            <Link to="/" className="flex items-center gap-2 group" aria-label="Runų Būrimas - Pradžia">
              <motion.img
                src={import.meta.env.BASE_URL + 'logo.webp'}
                alt="Runų Būrimas"
                width={48}
                height={48}
                decoding="async"
                className="h-10 w-10 md:h-12 md:w-12 shrink-0"
                whileHover={{ scale: 1.08 }}
                transition={{ type: 'spring', stiffness: 300 }}
              />
              <span className="font-cinzel font-bold text-lg md:text-xl text-white whitespace-nowrap hidden sm:block xl:hidden min-[1400px]:block group-hover:text-amber-200 transition-colors">
                Runų Būrimas
              </span>
            </Link>
          </div>

          {/* Center - Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-2" aria-label="Pagrindinis meniu">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 2xl:px-3.5 py-2 rounded-lg text-[15px] 2xl:text-base font-medium whitespace-nowrap transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive
                      ? 'text-amber-300'
                      : 'text-gray-300 hover:text-amber-200'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-purple-900/40 border border-amber-600/30 rounded-lg"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              )
            })}

            {/* Premium Dropdown */}
            <PremiumDropdown pathname={location.pathname} />
          </nav>

          {/* Right side - Auth */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/profilis"
                  aria-label="Profilis"
                  className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/50 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-full bg-purple-700/50 border border-purple-500/30 flex items-center justify-center group-hover:border-amber-500/50 transition-colors">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <span className="text-sm hidden 2xl:block">Profilis</span>
                </Link>
                <button
                  onClick={onSignOut}
                  aria-label="Atsijungti"
                  className="flex items-center gap-2 p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  to="/prisijungti"
                  className="hidden md:flex items-center gap-2 bg-linear-to-r from-purple-700 to-violet-600 hover:from-purple-600 hover:to-violet-500 text-white font-medium whitespace-nowrap py-2 px-4 rounded-xl transition-all duration-300 shadow-lg shadow-purple-900/30 border border-purple-400/20"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Prisijungti</span>
                </Link>
              </motion.div>
            )}

            {/* Premium nuoroda telefone ir planšetėje (kompiuteryje ji yra navigacijoje) */}
            {!isPremium && !premiumLoading && location.pathname !== '/premium' && (
              <Link
                to="/premium"
                aria-label="Gauti Premium"
                className="xl:hidden flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-sm font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
              >
                <Crown className="h-4 w-4" aria-hidden="true" />
                <span className="hidden min-[380px]:inline">Premium</span>
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
              className="xl:hidden -mr-2 p-2.5 text-white hover:bg-gray-800/50 rounded-lg"
            >
              {mobileMenuOpen ? (
                <X className="w-7 h-7" aria-hidden="true" />
              ) : (
                <Menu className="w-7 h-7" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile Menu - Full screen overlay */}
      {mobileMenuOpen && (
        <MobileMenu
          user={user}
          pathname={location.pathname}
          onSignOut={onSignOut}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
    </header>
  )
}
