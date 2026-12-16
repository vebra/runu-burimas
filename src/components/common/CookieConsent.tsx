import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getConsent, setConsent, OPEN_COOKIE_SETTINGS_EVENT, type Consent } from '../../lib/consent'
import { trackPageView } from '../../lib/analytics'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Poraštės nuoroda „Slapukų nustatymai" vėl atidaro šį langą
    const open = () => setVisible(true)
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, open)

    // Pirmą kartą parodome su trumpa pauze, kad nemirgėtų kraunantis
    const timer = getConsent() === null ? setTimeout(open, 1000) : undefined

    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, open)
      if (timer) clearTimeout(timer)
    }
  }, [])

  const choose = (consent: Consent) => {
    // Jei lankytojas buvo atsisakęs, šio puslapio peržiūra galėjo būti išsiųsta dar iki atsisakymo – tada siunčiame iš naujo
    const wasRejected = getConsent() === 'rejected'
    setConsent(consent)
    // Sutikus – užfiksuojame dabartinio puslapio peržiūrą (iki tol analitika ar pikselis nebuvo įkelti)
    if (consent === 'accepted') trackPageView(window.location.pathname, document.title, wasRejected)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
          role="dialog"
          aria-labelledby="cookie-consent-title"
        >
          <div
            className="max-w-lg mx-auto rounded-2xl px-5 py-5 sm:px-8 sm:py-6 shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(17, 12, 29, 0.97) 0%, rgba(30, 20, 50, 0.97) 100%)',
              border: '1px solid rgba(147, 51, 234, 0.25)',
              boxShadow: '0 -4px 30px rgba(147, 51, 234, 0.15), 0 0 60px rgba(0, 0, 0, 0.4)',
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(217, 119, 6, 0.2), rgba(147, 51, 234, 0.2))',
                  border: '1px solid rgba(217, 119, 6, 0.3)',
                }}
              >
                <Cookie className="w-5 h-5 text-amber-400" aria-hidden="true" />
              </div>
              <h3 id="cookie-consent-title" className="font-cinzel font-bold text-white text-lg">
                Slapukai
              </h3>
            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              Būtinieji slapukai reikalingi prisijungimui ir jūsų nustatymams. Jums sutikus, taip pat
              naudosime Google Analytics lankomumo statistikai ir Meta (Facebook) pikselį reklamai
              matuoti bei pritaikyti.{' '}
              <Link to="/privatumo-politika" className="text-amber-300 underline underline-offset-4 hover:text-amber-200">
                Plačiau
              </Link>
            </p>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <button
                onClick={() => choose('rejected')}
                className="flex-1 py-2.5 rounded-xl text-base font-semibold text-gray-200 transition-all active:scale-95 hover:bg-purple-500/25"
                style={{
                  background: 'rgba(147, 51, 234, 0.15)',
                  border: '1px solid rgba(147, 51, 234, 0.3)',
                }}
              >
                Tik būtinieji
              </button>
              <button
                onClick={() => choose('accepted')}
                className="flex-1 py-2.5 rounded-xl text-base font-semibold text-gray-900 transition-all active:scale-95 hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  boxShadow: '0 0 20px rgba(217, 119, 6, 0.3)',
                }}
              >
                Sutinku
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
