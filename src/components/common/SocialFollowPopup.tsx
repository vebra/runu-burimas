import { useCallback, useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Facebook, Instagram, X } from 'lucide-react'
import { FACEBOOK_NAME, FACEBOOK_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../../config/social'
import { getConsent } from '../../lib/consent'
import { trackSocialClick, trackSocialPrompt } from '../../lib/analytics'

const STORAGE_KEY = 'rune-app-social-prompt'
const DAY_MS = 24 * 60 * 60 * 1000

/** Kiek laiko lankytojas turi praleisti svetainėje, kol pasirodo kvietimas */
const SHOW_AFTER_MS = 30_000
/** Jei momentas netinkamas (slapukų langas, rašoma, atidarytas modalas) – po kiek bandyti vėl */
const RETRY_MS = 5_000

/** Po kiek dienų kvietimą galima rodyti vėl */
const SNOOZE_DAYS = {
  /** Parodytas, bet nei uždarytas, nei paspaustas (pvz. lankytojas išėjo) */
  shown: 7,
  dismissed: 30,
  clicked: 365,
}

/** Puslapiai, kuriuose kvietimas nerodomas – čia lankytojas registruojasi, moka arba skaito teisinį tekstą */
const EXCLUDED_PATHS = ['/prisijungti', '/premium', '/privatumo-politika', '/naudojimosi-salygos']

function isSnoozed() {
  try {
    return Number(localStorage.getItem(STORAGE_KEY) || 0) > Date.now()
  } catch {
    return false
  }
}

function snooze(days: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now() + days * DAY_MS))
  } catch {
    // localStorage nepasiekiamas – kvietimas bus parodytas ir kito apsilankymo metu
  }
}

function isExcludedPath(pathname: string) {
  return EXCLUDED_PATHS.some(path => pathname === path || pathname.startsWith(`${path}/`))
}

/** Ar dabar galima pertraukti lankytoją: slapukai jau pasirinkti, jis nerašo ir neatidarytas joks modalas */
function isGoodMoment() {
  if (getConsent() === null) return false
  if (document.hidden) return false
  if (isExcludedPath(window.location.pathname)) return false
  if (document.body.style.overflow === 'hidden') return false
  const active = document.activeElement
  return !(active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement)
}

const buttonClass =
  'flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all active:scale-95'

/**
 * Kvietimas sekti Instagram ir Facebook paskyras. Neblokuojanti kortelė kampe (ne viso ekrano langas):
 * pasirodo tik lankytojui pabuvus svetainėje, o uždarius ar paspaudus ilgam dingsta.
 */
export function SocialFollowPopup() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (isSnoozed()) return

    let timer: ReturnType<typeof setTimeout>
    const tryShow = () => {
      if (!isGoodMoment()) {
        timer = setTimeout(tryShow, RETRY_MS)
        return
      }
      snooze(SNOOZE_DAYS.shown)
      trackSocialPrompt('shown')
      setOpen(true)
    }
    timer = setTimeout(tryShow, SHOW_AFTER_MS)

    return () => clearTimeout(timer)
  }, [])

  const dismiss = useCallback(() => {
    snooze(SNOOZE_DAYS.dismissed)
    trackSocialPrompt('dismissed')
    setOpen(false)
  }, [])

  const follow = (network: 'instagram' | 'facebook') => {
    snooze(SNOOZE_DAYS.clicked)
    trackSocialClick(network, 'popup')
    setOpen(false)
  }

  // Lankytojui nuėjus registruotis ar mokėti kortelė pasislepia, kad neblaškytų
  const visible = open && !isExcludedPath(pathname)

  useEffect(() => {
    if (!visible) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible, dismiss])

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          // Mobiliajame – virš pokalbių mygtuko, kompiuteryje – kairiajame kampe (pokalbiai dešinėje)
          className="fixed bottom-24 left-4 right-4 z-40 sm:bottom-6 sm:left-6 sm:right-auto sm:w-[360px]"
          aria-labelledby="social-follow-title"
        >
          <div
            className="relative rounded-2xl px-5 py-5 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(17, 12, 29, 0.97) 0%, rgba(30, 20, 50, 0.97) 100%)',
              border: '1px solid rgba(217, 119, 6, 0.3)',
              boxShadow: '0 0 30px rgba(147, 51, 234, 0.2), 0 0 60px rgba(0, 0, 0, 0.4)',
            }}
          >
            <button
              onClick={dismiss}
              aria-label="Uždaryti kvietimą"
              className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="mb-2 flex items-center gap-3 pr-10">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl text-amber-400"
                style={{
                  background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.2), rgba(147, 51, 234, 0.2))',
                  border: '1px solid rgba(217, 119, 6, 0.3)',
                }}
                aria-hidden="true"
              >
                ᚱ
              </span>
              <h2 id="social-follow-title" className="font-cinzel text-lg font-bold leading-snug text-white">
                Runos – kasdien tavo sraute
              </h2>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-gray-300">
              Dienos runa, būrimai ir runų reikšmės – trumpai ir kasdien. Sek mus, kad nepraleistum.
            </p>

            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener"
                onClick={() => follow('instagram')}
                className={`${buttonClass} text-gray-900 hover:brightness-110`}
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  boxShadow: '0 0 20px rgba(217, 119, 6, 0.3)',
                }}
              >
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                Instagram
                <span className="sr-only"> {INSTAGRAM_HANDLE} (atsidaro naujame lange)</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener"
                onClick={() => follow('facebook')}
                className={`${buttonClass} text-gray-100 hover:bg-purple-500/25`}
                style={{
                  background: 'rgba(147, 51, 234, 0.15)',
                  border: '1px solid rgba(147, 51, 234, 0.3)',
                }}
              >
                <Facebook className="h-4 w-4 shrink-0" aria-hidden="true" />
                Facebook
                <span className="sr-only"> {FACEBOOK_NAME} (atsidaro naujame lange)</span>
              </a>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
