import { useState } from 'react'
import { Lock, Eye, EyeOff } from 'lucide-react'
import { Button } from '../common/Button'
import { Input } from '../common/Input'
import { Modal } from '../common/Modal'
import { useAuth } from '../../hooks/useAuth'
import { useToast } from '../../hooks/useToast'

/** Tie patys reikalavimai kaip registruojantis (žr. SignupForm) */
const REQUIREMENTS: { label: string; test: (password: string) => boolean }[] = [
  { label: 'mažiausiai 8 simboliai', test: (p) => p.length >= 8 },
  { label: 'didžioji raidė', test: (p) => /[A-Z]/.test(p) },
  { label: 'mažoji raidė', test: (p) => /[a-z]/.test(p) },
  { label: 'skaičius', test: (p) => /\d/.test(p) },
]

function errorText(error: unknown): string {
  const code = (error as { code?: string } | null)?.code
  if (code === 'same_password') return 'Naujas slaptažodis turi skirtis nuo senojo.'
  if (code === 'weak_password') return 'Slaptažodis per silpnas – pasirinkite sudėtingesnį.'
  return 'Nepavyko pakeisti slaptažodžio. Jei atkūrimo nuoroda nebegalioja, paprašykite naujos.'
}

/**
 * Naujo slaptažodžio langas. Atsidaro, kai lankytojas ateina slaptažodžio atkūrimo nuoroda iš el. laiško:
 * nuoroda jį prijungia, bet be šio žingsnio senas (pamirštas) slaptažodis liktų galioti.
 */
export function NewPasswordModal() {
  const { user, passwordRecovery, updatePassword, dismissPasswordRecovery } = useAuth()
  const toast = useToast()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const missing = REQUIREMENTS.filter((req) => !req.test(password)).map((req) => req.label)
  const matches = password === confirm

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (missing.length > 0) {
      setError(`Slaptažodžiui dar trūksta: ${missing.join(', ')}.`)
      return
    }
    if (!matches) {
      setError('Slaptažodžiai nesutampa.')
      return
    }

    setError(null)
    setSaving(true)
    try {
      await updatePassword(password)
      toast.success('Slaptažodis pakeistas!')
    } catch (err) {
      setError(errorText(err))
    } finally {
      setSaving(false)
    }
  }

  const type = showPassword ? 'text' : 'password'

  return (
    <Modal isOpen={passwordRecovery && !!user} onClose={dismissPasswordRecovery} title="Naujas slaptažodis">
      <form onSubmit={handleSubmit} className="space-y-5">
        <p className="text-gray-400">
          Sugalvokite naują slaptažodį savo paskyrai. Jame turi būti bent 8 simboliai, didžioji ir mažoji raidė bei skaičius.
        </p>

        {error && (
          <p role="alert" className="rounded-lg border border-red-500/50 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <Input
          type={type}
          label="Naujas slaptažodis"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete="new-password"
          leftIcon={<Lock className="w-5 h-5" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="hover:text-gray-300 transition-colors"
              aria-label={showPassword ? 'Slėpti slaptažodį' : 'Rodyti slaptažodį'}
            >
              {showPassword ? <EyeOff className="w-5 h-5" aria-hidden="true" /> : <Eye className="w-5 h-5" aria-hidden="true" />}
            </button>
          }
          inputSize="lg"
          required
        />

        <Input
          type={type}
          label="Pakartokite slaptažodį"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="••••••••"
          autoComplete="new-password"
          leftIcon={<Lock className="w-5 h-5" />}
          inputSize="lg"
          required
        />

        <Button type="submit" loading={saving} size="lg" className="w-full">
          {saving ? 'Saugoma...' : 'Išsaugoti slaptažodį'}
        </Button>
      </form>
    </Modal>
  )
}
