import { useEffect, useState } from 'react'

const MOBILE_QUERY = '(max-width: 767px)'

export function detectMobile(includeAndroid: boolean): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia(MOBILE_QUERY).matches) return true
  return includeAndroid && /Android/i.test(navigator.userAgent)
}

/**
 * Ar įrenginys laikomas mobiliu (ekranas siauresnis nei 768px).
 * `includeAndroid` – Android įrenginius laikyti mobiliais nepriklausomai nuo pločio
 * (jiems išjungiamos sunkios animacijos dėl mirgėjimo 120Hz ekranuose).
 */
export function useIsMobile(includeAndroid = true): boolean {
  const [isMobile, setIsMobile] = useState(() => detectMobile(includeAndroid))

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const update = () => setIsMobile(detectMobile(includeAndroid))
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [includeAndroid])

  return isMobile
}
