import type { PositionLabel } from '../../hooks/useSpread'

/** Būrimo tipas „divinations" lentelėje ir analitikoje */
export const YEAR_RUNES_TYPE = 'year_runes'

/** Mėnesiai ir jų nuotaika pagal lietuvišką metų ratą */
export const MONTHS: readonly { name: string; theme: string }[] = [
  { name: 'Sausis', theme: 'Pradžia ir ketinimai' },
  { name: 'Vasaris', theme: 'Kantrybė ir vidinė šiluma' },
  { name: 'Kovas', theme: 'Pabudimas ir pirmieji žingsniai' },
  { name: 'Balandis', theme: 'Sėja ir nauji darbai' },
  { name: 'Gegužė', theme: 'Žydėjimas ir jausmai' },
  { name: 'Birželis', theme: 'Šviesos viršūnė ir drąsa' },
  { name: 'Liepa', theme: 'Pilnatvė ir poilsis' },
  { name: 'Rugpjūtis', theme: 'Branda ir pirmasis derlius' },
  { name: 'Rugsėjis', theme: 'Derlius ir pusiausvyra' },
  { name: 'Spalis', theme: 'Paleidimas ir tvarka' },
  { name: 'Lapkritis', theme: 'Tyla ir šaknys' },
  { name: 'Gruodis', theme: 'Užbaigimas ir šviesos sugrįžimas' },
]

/** Mėnesio pozicijos raktas, pvz. „2027-01" – pagal jį įrašas duomenų bazėje priskiriamas metams */
export function monthPosition(year: number, index: number): string {
  return `${year}-${String(index + 1).padStart(2, '0')}`
}

/** Mėnesio pavadinimas pagal pozicijos raktą („2027-01" → „Sausis") */
export function monthNameFromPosition(position: string): string | undefined {
  return MONTHS[Number(position.slice(-2)) - 1]?.name
}

/** Pozicijų pavadinimai interpretacijų kortelėms */
export function yearLabels(year: number): Record<string, PositionLabel> {
  return Object.fromEntries(
    MONTHS.map((month, index) => [monthPosition(year, index), { label: month.name, description: month.theme }])
  )
}
