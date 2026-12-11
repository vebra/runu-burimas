import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { LoginForm } from '../components/auth/LoginForm'
import { SignupForm } from '../components/auth/SignupForm'
import { useAuth } from '../hooks/useAuth'
import { useSEO } from '../hooks/useSEO'
import { Button } from '../components/common/Button'
import { Input } from '../components/common/Input'
import { useToast } from '../hooks/useToast'
import { trackLogin, trackSignUp } from '../lib/analytics'
import { RuneStone } from '../components/common/RuneStone'
import { readPlanIntent, planIntentMetadata } from '../lib/planIntent'
import { formatEur } from '../config/access'

export function Auth() {
  useSEO({
    title: 'Prisijungimas',
    description: 'Prisijunkite prie Runų Būrimo — išsaugokite savo būrimus, kasdienę runą ir mėgstamas runas.',
    noindex: true,
  })
  // Premium puslapyje pasirinktas planas – po prisijungimo mokėjimas tęsiamas su juo
  const [intentPlan] = useState(() => readPlanIntent())
  // Planą pasirinkęs lankytojas dažniausiai paskyros dar neturi – jam iškart rodoma registracija
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(intentPlan ? 'signup' : 'login')
  const { signIn, signUp, resetPassword, resendConfirmation, user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const toast = useToast()

  // Redirect authenticated users (e.g. after email confirmation callback)
  useEffect(() => {
    if (user) {
      const type = searchParams.get('type')
      if (type === 'signup') {
        toast.success('El. paštas patvirtintas! Sveiki atvykę!')
      } else if (type === 'recovery') {
        navigate('/profilis')
        return
      }
      navigate(readPlanIntent(user) ? '/premium' : '/')
    }
  }, [user, searchParams, navigate, toast])

  const handleLogin = async (email: string, password: string) => {
    const { user: signedIn } = await signIn(email, password)
    trackLogin()
    toast.success('Sėkmingai prisijungta!')
    navigate(readPlanIntent(signedIn) ? '/premium' : '/')
  }

  const handleSignup = async (email: string, password: string) => {
    await signUp(email, password, planIntentMetadata())
    trackSignUp()
    toast.success(
      intentPlan
        ? 'Registracija sėkminga! Patvirtinkite el. paštą – tada iškart tęsime mokėjimą.'
        : 'Registracija sėkminga! Patikrinkite el. paštą.'
    )
  }

  const handleForgotPassword = async (email: string) => {
    await resetPassword(email)
  }

  return (
    <div className="min-h-[calc(100svh-4rem)] py-12 px-4" style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '500px' }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
        >
          <RuneStone symbol="ᚱ" position={5} glow width={80} className="w-20" />
          <h1 className="text-3xl font-cinzel font-bold text-white">
            Runų Būrimas
          </h1>
        </motion.div>

        {intentPlan && mode !== 'forgot' && (
          <p className="mx-auto mb-5 w-full max-w-md rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-100 sm:text-base">
            Pasirinkote <strong>{intentPlan.name}</strong> planą ({formatEur(intentPlan.amount)} / {intentPlan.period}).
            Sukurkite paskyrą arba prisijunkite – iškart po to tęsime mokėjimą.
          </p>
        )}

        {mode === 'login' && (
          <LoginForm
            onSubmit={handleLogin}
            onSwitchToSignup={() => setMode('signup')}
            onForgotPassword={() => setMode('forgot')}
          />
        )}

        {mode === 'signup' && (
          <SignupForm
            onSubmit={handleSignup}
            onSwitchToLogin={() => setMode('login')}
            onResendConfirmation={resendConfirmation}
          />
        )}

        {mode === 'forgot' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-900/80 backdrop-blur-sm border border-amber-600/20 rounded-2xl p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-cinzel font-bold text-white mb-4 text-center">
              Atkurti slaptažodį
            </h2>
            <p className="text-gray-400 text-center mb-6">
              Įveskite savo el. paštą ir mes atsiųsime slaptažodžio atkūrimo nuorodą.
            </p>
            <form
              onSubmit={async (e) => {
                e.preventDefault()
                const form = e.target as HTMLFormElement
                const email = (form.elements.namedItem('email') as HTMLInputElement).value
                try {
                  await handleForgotPassword(email)
                  toast.success('Patikrinkite savo el. paštą!')
                  setMode('login')
                } catch {
                  toast.error('Klaida siunčiant el. laišką')
                }
              }}
              className="space-y-4"
            >
              <Input
                type="email"
                name="email"
                placeholder="jusu@email.lt"
                leftIcon={<Mail className="w-5 h-5" />}
                required
              />
              <Button type="submit" size="lg" className="w-full">
                Siųsti nuorodą
              </Button>
            </form>
            <button
              onClick={() => setMode('login')}
              className="w-full text-center text-amber-400 hover:text-amber-300 mt-4 transition-colors"
            >
              Grįžti į prisijungimą
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
