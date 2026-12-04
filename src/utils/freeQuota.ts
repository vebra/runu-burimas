/**
 * Nemokamo plano naudojimo skaitiklis naršyklėje (localStorage).
 * Naudojamas ten, kur būrimai nesaugomi duomenų bazėje (pvz. Taip/Ne, neprisijungusio lankytojo dienos runa).
 */

const STORAGE_KEY = 'rune-app-free-usage'

type UsageMap = Record<string, { period: string; count: number; data?: unknown }>

/** Vietinė data YYYY-MM-DD formatu (ne UTC – kad diena keistųsi vidurnaktį Lietuvos laiku) */
export function localDateKey(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function readAll(): UsageMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? (parsed as UsageMap) : {}
  } catch {
    return {}
  }
}

function writeAll(map: UsageMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // localStorage nepasiekiamas (privatus režimas) – ribos tiesiog netaikomos
  }
}

/** Kiek kartų funkcija panaudota šiandien */
export function getDailyUsage(key: string): number {
  const entry = readAll()[key]
  return entry && entry.period === localDateKey() ? entry.count : 0
}

/** Padidina šiandienos skaitiklį ir grąžina naują reikšmę */
export function addDailyUsage(key: string): number {
  const map = readAll()
  const today = localDateKey()
  const current = map[key]?.period === today ? map[key].count : 0
  map[key] = { period: today, count: current + 1 }
  writeAll(map)
  return current + 1
}

/** Išsaugo šiandienai skirtus duomenis (pvz. neprisijungusio lankytojo dienos runą) */
export function saveDailyData<T>(key: string, data: T) {
  const map = readAll()
  map[key] = { period: localDateKey(), count: 1, data }
  writeAll(map)
}

/** Grąžina šiandien išsaugotus duomenis arba null, jei jų nėra ar jie vakarykščiai */
export function loadDailyData<T>(key: string): T | null {
  const entry = readAll()[key]
  return entry && entry.period === localDateKey() && entry.data !== undefined ? (entry.data as T) : null
}
