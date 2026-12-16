import { lazy, Suspense, useEffect, type ReactNode } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { AnimatedBackground } from './components/common/AnimatedBackground'
import { ToastProvider } from './components/common/Toast'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { CookieConsent } from './components/common/CookieConsent'
import { ChatWidget } from './components/common/ChatWidget'
import { SocialFollowPopup } from './components/common/SocialFollowPopup'
import { PageTransition } from './components/common/PageTransition'
import { IS_PRERENDER } from './lib/prerender'
import { useAuth, AuthProvider } from './hooks/useAuth'
import { PremiumProvider } from './hooks/usePremium'
import { readPlanIntent } from './lib/planIntent'

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })))
const DailyRune = lazy(() => import('./pages/DailyRune').then(m => ({ default: m.DailyRune })))
const ThreeRune = lazy(() => import('./pages/ThreeRune').then(m => ({ default: m.ThreeRune })))
const FiveRuneCross = lazy(() => import('./pages/FiveRuneCross').then(m => ({ default: m.FiveRuneCross })))
const SevenRuneMap = lazy(() => import('./pages/SevenRuneMap').then(m => ({ default: m.SevenRuneMap })))
const RuneLibrary = lazy(() => import('./pages/RuneLibrary').then(m => ({ default: m.RuneLibrary })))
const RuneConverter = lazy(() => import('./pages/RuneConverter').then(m => ({ default: m.RuneConverter })))
const Profile = lazy(() => import('./pages/Profile').then(m => ({ default: m.Profile })))
const Auth = lazy(() => import('./pages/Auth').then(m => ({ default: m.Auth })))
const YesNoRune = lazy(() => import('./pages/YesNoRune').then(m => ({ default: m.YesNoRune })))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })))
const TermsOfService = lazy(() => import('./pages/TermsOfService').then(m => ({ default: m.TermsOfService })))
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })))
const Premium = lazy(() => import('./pages/Premium').then(m => ({ default: m.Premium })))
const CelticCross = lazy(() => import('./pages/CelticCross').then(m => ({ default: m.CelticCross })))
const LoveReading = lazy(() => import('./pages/LoveReading').then(m => ({ default: m.LoveReading })))
const ReadingHistory = lazy(() => import('./pages/ReadingHistory').then(m => ({ default: m.ReadingHistory })))
const RuneHoroscope = lazy(() => import('./pages/RuneHoroscope').then(m => ({ default: m.RuneHoroscope })))
const RuneJournal = lazy(() => import('./pages/RuneJournal').then(m => ({ default: m.RuneJournal })))
const YearRunes = lazy(() => import('./pages/YearRunes').then(m => ({ default: m.YearRunes })))
const KuciosReading = lazy(() => import('./pages/KuciosReading').then(m => ({ default: m.KuciosReading })))
const ReadingGuide = lazy(() => import('./pages/ReadingGuide').then(m => ({ default: m.ReadingGuide })))

// Puslapių gidai (aprašymai ir DUK) – atskiras gabalas, kad jų tekstas nedidintų pradinio JS paketo
const PageGuide = lazy(() => import('./components/common/PageGuide').then(m => ({ default: m.PageGuide })))

// Naujo slaptažodžio langas – kraunamas tik atėjus slaptažodžio atkūrimo nuoroda
const NewPasswordModal = lazy(() => import('./components/auth/NewPasswordModal').then(m => ({ default: m.NewPasswordModal })))

// Magical loading fallback component
function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" role="status" aria-live="polite" aria-label="Kraunamas puslapis">
      <div className="flex flex-col items-center gap-6">
        {/* Animated rune circle */}
        <div className="relative w-24 h-24" aria-hidden="true">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-purple-500/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-2 rounded-full border-2 border-amber-500/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-4 rounded-full border border-purple-400/50"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            className="absolute inset-0 flex items-center justify-center text-4xl text-amber-400"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            ᚱ
          </motion.span>
        </div>
        <motion.p
          className="text-purple-300 text-lg font-cinzel"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          Kraunamos runos...
        </motion.p>
      </div>
    </div>
  )
}

/** Puslapio apvalkalas: perėjimo animacija, klaidų gaudyklė ir po turiniu – puslapio gidas su DUK */
function page(element: ReactNode) {
  return (
    <PageTransition>
      <ErrorBoundary>{element}</ErrorBoundary>
      {/* Atskira Suspense riba: kol gidas kraunasi, pats puslapis jau rodomas */}
      <Suspense fallback={null}>
        <PageGuide />
      </Suspense>
    </PageTransition>
  )
}

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      {/* Pridedant naują maršrutą, jį būtina įrašyti ir į PRERENDER_ROUTES (src/entry-server.tsx) – adresai,
          kuriems nesugeneruotas HTML failas, serveryje grąžina 404 būseną */}
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={page(<Home />)} />
        <Route path="/dienos-runa" element={page(<DailyRune />)} />
        <Route path="/trys-runos" element={page(<ThreeRune />)} />
        <Route path="/penkiu-runu-kryzius" element={page(<FiveRuneCross />)} />
        <Route path="/septiniu-runu-zemelapis" element={page(<SevenRuneMap />)} />
        <Route path="/biblioteka" element={page(<RuneLibrary />)} />
        <Route path="/konverteris" element={page(<RuneConverter />)} />
        <Route path="/profilis" element={page(<Profile />)} />
        <Route path="/prisijungti" element={page(<Auth />)} />
        <Route path="/taip-ne" element={page(<YesNoRune />)} />
        <Route path="/privatumo-politika" element={page(<PrivacyPolicy />)} />
        <Route path="/naudojimosi-salygos" element={page(<TermsOfService />)} />
        <Route path="/premium" element={page(<Premium />)} />
        <Route path="/celtic-kryzius" element={page(<CelticCross />)} />
        <Route path="/meiles-skaitymas" element={page(<LoveReading />)} />
        <Route path="/istorija" element={page(<ReadingHistory />)} />
        <Route path="/horoskopas" element={page(<RuneHoroscope />)} />
        <Route path="/dienorastis" element={page(<RuneJournal />)} />
        <Route path="/metu-runos" element={page(<YearRunes />)} />
        <Route path="/kuciu-burimas" element={page(<KuciosReading />)} />
        <Route path="/runu-skaitymo-gidas" element={page(<ReadingGuide />)} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

/**
 * Lankytojas, kuris prieš prisijungdamas pasirinko Premium planą, prisijungęs nuvedamas į Premium puslapį –
 * ten mokėjimas tęsiamas. Reikalinga, nes el. pašto patvirtinimo nuoroda gali atverti bet kurį puslapį.
 */
function useResumePlanIntent(user: ReturnType<typeof useAuth>['user'], passwordRecovery: boolean) {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()

  useEffect(() => {
    // Premium puslapis ketinimą panaudoja pats, prisijungimo puslapis nukreipia pats
    if (!user || pathname === '/premium' || pathname === '/prisijungti') return
    // Slaptažodžio atkūrimo nuoroda turi nuvesti į profilį, ne į mokėjimą
    if (passwordRecovery || new URLSearchParams(search).get('type') === 'recovery') return
    if (readPlanIntent(user)) navigate('/premium', { replace: true })
  }, [user, passwordRecovery, pathname, search, navigate])
}

function AppContent() {
  const { user, signOut, passwordRecovery } = useAuth()
  useResumePlanIntent(user, passwordRecovery)

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col relative">
      {/* Animated mystical background (statiniame HTML nereikalingas – tik dekoracija) */}
      {!IS_PRERENDER && <AnimatedBackground />}

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen w-full">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-amber-600 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm">
          Pereiti prie turinio
        </a>
        <Header user={user} onSignOut={signOut} />
        <main id="main-content" className="flex-1 pt-16 w-full">
          <Suspense fallback={<PageLoader />}>
            <AnimatedRoutes />
          </Suspense>
        </main>
        <Footer />
        {/* Pokalbių mygtukas (z-40) tame pačiame sluoksnyje kaip antraštė ir slapukų juosta (z-50),
            kad neuždengtų atidaryto meniu ir slapukų mygtukų */}
        {/* Kvietimas sekti soc. tinklus – prieš pokalbių langą, kad atidarytas pokalbis jį uždengtų */}
        {!IS_PRERENDER && (
          <>
            <SocialFollowPopup />
            <ChatWidget />
            <CookieConsent />
            {passwordRecovery && user && (
              <Suspense fallback={null}>
                <NewPasswordModal />
              </Suspense>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/** Bendri tiekėjai. Maršrutizatorių paduoda naršyklė (BrowserRouter) arba statinio HTML generatorius (StaticRouter). */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PremiumProvider>{children}</PremiumProvider>
      </AuthProvider>
    </ErrorBoundary>
  )
}

/** Visa programa maršrutizatoriaus viduje */
export function AppShell() {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  )
}

function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProviders>
  )
}

export default App
