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

/** Einamosios kalendorinės savaitės (nuo pirmadienio) raktas – savaitinėms riboms */
export function localWeekKey(date = new Date()): string {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7))
  return `W${localDateKey(monday)}`
}

/** Periodas vienkartinėms riboms – jis niekada nesikeičia, todėl skaitiklis neatsinaujina */
export const LIFETIME = 'lifetime'

/** Kiek kartų funkcija panaudota per nurodytą periodą (pvz. `localWeekKey()`) */
export function getUsage(key: string, period: string): number {
  const entry = readAll()[key]
  return entry && entry.period === period ? entry.count : 0
}

/** Padidina nurodyto periodo skaitiklį ir grąžina naują reikšmę */
export function addUsage(key: string, period: string): number {
  const map = readAll()
  const current = map[key]?.period === period ? map[key].count : 0
  map[key] = { period, count: current + 1 }
  writeAll(map)
  return current + 1
}

/** Išsaugo nurodytam periodui skirtus duomenis (pvz. metų runas – periodas „2027") */
export function savePeriodData<T>(key: string, period: string, data: T) {
  const map = readAll()
  map[key] = { period, count: 1, data }
  writeAll(map)
}

/** Grąžina nurodytam periodui išsaugotus duomenis arba null, jei jų nėra ar jie kito periodo */
export function loadPeriodData<T>(key: string, period: string): T | null {
  const entry = readAll()[key]
  return entry && entry.period === period && entry.data !== undefined ? (entry.data as T) : null
}

/** Išsaugo šiandienai skirtus duomenis (pvz. neprisijungusio lankytojo dienos runą) */
export function saveDailyData<T>(key: string, data: T) {
  savePeriodData(key, localDateKey(), data)
}

/** Grąžina šiandien išsaugotus duomenis arba null, jei jų nėra ar jie vakarykščiai */
export function loadDailyData<T>(key: string): T | null {
  return loadPeriodData<T>(key, localDateKey())
}
