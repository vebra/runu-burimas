declare function gtag(...args: unknown[]): void

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { onCLS, onINP, onLCP, onFCP, onTTFB } from 'web-vitals'
import { initAnalyticsFromConsent } from './lib/consent'

// Google Analytics įkeliama tik tada, jei lankytojas anksčiau sutiko su slapukais
initAnalyticsFromConsent()

// Register Service Worker for PWA functionality (only in production)
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register(import.meta.env.BASE_URL + 'sw.js')
      .catch(() => undefined)
  })
} else if ('serviceWorker' in navigator && import.meta.env.DEV) {
  // Unregister any existing SW in dev mode
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((r) => r.unregister())
  })
}

// Send Web Vitals to Google Analytics 4
function sendToGA({ name, delta, id }: { name: string; delta: number; id: string }) {
  if (typeof gtag === 'function') {
    gtag('event', name, {
      event_category: 'Web Vitals',
      value: Math.round(name === 'CLS' ? delta * 1000 : delta),
      event_label: id,
      non_interaction: true,
    })
  }
}

onCLS(sendToGA)
onINP(sendToGA)
onLCP(sendToGA)
onFCP(sendToGA)
onTTFB(sendToGA)

// Po naujo diegimo seni JS gabalai (chunks) nebeegzistuoja – tokiu atveju perkrauname puslapį.
// Perkrauname ne dažniau kaip kartą per 10 s, kad tikrai trūkstant failo nesusidarytų begalinis ciklas.
const CHUNK_RELOAD_KEY = 'rune-app-chunk-reload'

function isChunkLoadError(message: string): boolean {
  return message.includes('Failed to fetch dynamically imported module') || message.includes('Loading chunk')
}

function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(CHUNK_RELOAD_KEY) || 0)
    if (Date.now() - last < 10_000) return false
    sessionStorage.setItem(CHUNK_RELOAD_KEY, String(Date.now()))
  } catch {
    // sessionStorage nepasiekiama (pvz. privatus režimas) – perkrauname bet kuriuo atveju
  }
  window.location.reload()
  return true
}

// Neapdorotas klaidas registruojame Supabase lentelėje error_logs
function logError(message: string, stack?: string) {
  import('./lib/supabase')
    .then(({ supabase }) =>
      supabase.from('error_logs').insert({
        error_message: message,
        error_stack: stack?.slice(0, 2000) || null,
        url: window.location.href,
        user_agent: navigator.userAgent,
      })
    )
    .catch(() => undefined)
}

window.addEventListener('error', (event) => {
  const msg = event.error?.message || event.message || 'Unknown error'
  if (isChunkLoadError(msg) && reloadOnce()) return
  logError(msg, event.error?.stack)
})

window.addEventListener('unhandledrejection', (event) => {
  const msg = event.reason?.message || String(event.reason) || 'Unhandled rejection'
  if (isChunkLoadError(msg) && reloadOnce()) return
  logError(`[Promise] ${msg}`, event.reason?.stack)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
