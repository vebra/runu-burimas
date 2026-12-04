import { useState } from 'react'
import { Key, ChevronDown, Loader2 } from 'lucide-react'
import { usePremium } from '../../hooks/usePremium'
import { useToast } from '../../hooks/useToast'

/** Aktyvavimo (dovanų / akcijos) kodo įvedimas. Kodas tikrinamas tik serveryje. */
export function ActivationCode() {
  const { activateWithCode } = usePremium()
  const toast = useToast()
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const [activating, setActivating] = useState(false)

  const handleActivate = async () => {
    const trimmed = code.trim()
    if (!trimmed || activating) return

    setActivating(true)
    const success = await activateWithCode(trimmed)
    setActivating(false)

    if (success) {
      toast.success('Premium aktyvuotas!')
      setCode('')
      setOpen(false)
    } else {
      toast.error('Kodas neteisingas arba nebegalioja')
    }
  }

  return (
    <div className="mt-10 sm:mt-14">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="mx-auto flex items-center justify-center gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-6 py-3 text-base font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
      >
        <Key className="w-5 h-5" aria-hidden="true" />
        Turiu aktyvavimo kodą
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="mt-3 p-4 bg-gray-800/30 border border-gray-700/50 rounded-xl flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleActivate()}
            placeholder="Įveskite kodą..."
            aria-label="Aktyvavimo kodas"
            autoComplete="off"
            maxLength={64}
            className="flex-1 bg-gray-900/50 border border-gray-700 rounded-lg py-3 px-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 text-sm sm:text-base"
          />
          <button
            onClick={handleActivate}
            disabled={activating || !code.trim()}
            className="py-3 px-6 bg-amber-600 hover:bg-amber-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            {activating ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Key className="w-4 h-4" aria-hidden="true" />}
            Aktyvuoti
          </button>
        </div>
      )}
    </div>
  )
}
