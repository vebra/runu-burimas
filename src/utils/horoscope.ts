import type { Rune } from '../types/database'

// Numerologinis algoritmas: sumuok visus gimimo datos skaitmenis, redukuok iki 1-24
export function calculateBirthNumber(date: Date): number {
  const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`
  let sum = dateStr.split('').reduce((acc, d) => acc + parseInt(d, 10), 0)
  // Redukuok kol bus 1-24
  while (sum > 24) {
    sum = String(sum).split('').reduce((acc, d) => acc + parseInt(d, 10), 0)
  }
  return sum === 0 ? 1 : sum
}

/** Savaitės, kuriai priklauso data, pirmadienis (vidurdienis – kad vasaros laiko keitimas nepastumtų dienos) */
function weekMonday(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - ((date.getDay() + 6) % 7), 12)
}

// Savaitinė runa: gimimo pozicija + savaitės numeris.
// Numeris skaičiuojamas pagal savaitės pirmadienį, todėl runa nesikeičia nuo pirmadienio iki sekmadienio –
// tiek, kiek rodo `getWeekLabel` (anksčiau ji pasikeisdavo šeštadienį).
export function getWeeklyRunePosition(birthPos: number, date: Date): number {
  const monday = weekMonday(date)
  const startOfYear = new Date(monday.getFullYear(), 0, 1)
  const weekNumber = Math.ceil(((monday.getTime() - startOfYear.getTime()) / 86400000 + startOfYear.getDay() + 1) / 7)
  return ((birthPos + weekNumber) % 24) + 1
}

// Mėnesinė runa: gimimo pozicija + mėnuo + metai
export function getMonthlyRunePosition(birthPos: number, date: Date): number {
  const month = date.getMonth() + 1
  const year = date.getFullYear()
  return ((birthPos + month + (year % 24)) % 24) + 1
}

// Metinė runa: gimimo pozicija + metai
export function getYearlyRunePosition(birthPos: number, date: Date): number {
  const year = date.getFullYear()
  return ((birthPos + year) % 24) + 1
}

export function getRuneByPosition(runes: Rune[], position: number): Rune | undefined {
  return runes.find(r => r.position === position)
}

// Asmenybės aprašymas pagal gimimo runą
export function getPersonalityDescription(rune: Rune): string {
  const descriptions: Record<string, string> = {
    'Fehu': 'Jūs esate natūralus lyderis su stipriu verslumo jausmu. Jūsų energija traukia turtą ir galimybes. Mokate kurti ir dalintis.',
    'Uruz': 'Jūsų vidinė jėga ir ištvermė yra neįtikėtina. Esate drąsus ir ryžtingas, sugebate įveikti bet kokius iššūkius.',
    'Thurisaz': 'Esate galingas gynėjas su stipriu apsaugos instinktu. Jūsų ryžtas ir drąsa įkvepia kitus.',
    'Ansuz': 'Turite dievišką dovaną komunikacijai ir išminčiai. Esate natūralus mokytojas ir patarėjas.',
    'Raidho': 'Jūsų gyvenimas — nuolatinė kelionė ir augimas. Esate atviras naujoms patirtims ir nuotykiams.',
    'Kenaz': 'Jūsų kūrybiškumas ir vidinė ugnis apšviečia kelią kitiems. Esate menininkas ir novatorius.',
    'Gebo': 'Esate dosnumo ir harmonijos įsikūnijimas. Jūsų santykiai su žmonėmis yra jūsų didžiausia vertybė.',
    'Wunjo': 'Džiaugsmas ir optimizmas yra jūsų supergalia. Sugebate rasti šviesą net tamsiausiais laikais.',
    'Hagalaz': 'Esate transformacijos meistras. Iš kiekvieno iššūkio išeinate stipresnis ir išmintingesnis.',
    'Nauthiz': 'Jūsų ištvermė ir atsparumas yra legendiniai. Mokate paversti sunkumus galimybėmis.',
    'Isa': 'Turite gilią vidinę ramybę ir koncentraciją. Jūsų kantrybė ir apmąstymai veda prie tikrų atradimų.',
    'Jera': 'Esate kantrybės ir ciklų žinovas. Suprantate, kad viskas turi savo laiką ir sezoną.',
    'Eihwaz': 'Jūsų vidinė jėga jungia skirtingus pasaulius. Esate tiltas tarp praeities ir ateities.',
    'Perthro': 'Paslapčių ir intuicijos meistras. Jūsų vidinė išmintis veda per gyvenimo mįsles.',
    'Algiz': 'Esate natūralus saugotojas su stipria dvasine jungtimi. Jūsų intuicija saugo jus ir artimuosius.',
    'Sowilo': 'Saulės energija spinduliuoja iš jūsų. Esate pergalės ir sėkmės simbolis, įkvepiantis kitus.',
    'Tiwaz': 'Teisingumas ir garbė yra jūsų kelrodė žvaigždė. Esate tikras karžygys su kilnia širdimi.',
    'Berkano': 'Augimas ir atsinaujinimas yra jūsų esmė. Esate globėjas ir kūrėjas, puoselėjantis gyvybę.',
    'Ehwaz': 'Partnerystė ir judėjimas yra jūsų stiprybė. Esate ištikimas draugas ir patikimas bendražygis.',
    'Mannaz': 'Žmogiškumas ir savęs pažinimas yra jūsų kelias. Esate filosofas ir bendruomenės žmogus.',
    'Laguz': 'Intuicija ir emocinis gilumas yra jūsų dovana. Esate jautrus ir empatiškas, suprantantis kitus.',
    'Ingwaz': 'Potencialas ir vaisingumas apibrėžia jūsų kelią. Esate kūrėjas, kurio idėjos virsta realybe.',
    'Dagaz': 'Proveržis ir transformacija yra jūsų esmė. Esate šviesos nešėjas, keičiantis pasaulį.',
    'Othala': 'Paveldas ir tradicijos yra jūsų pagrindas. Esate šeimos ir bendruomenės ramstis.',
  }
  return descriptions[rune.name] || 'Jūsų gimimo runa suteikia unikalią energiją ir gyvenimo kryptį.'
}

// Savaitinė prognozė
export function getWeeklyForecast(rune: Rune): string {
  return `Ši savaitė pažymėta ${rune.name} energija. ${rune.interpretation} Leiskite šiai runai vesti jus per ateinančias dienas ir būkite atviri jos žinutei.`
}

// Mėnesinė prognozė
export function getMonthlyForecast(rune: Rune): string {
  return `Šį mėnesį dominuoja ${rune.name} runos galia. ${rune.interpretation} Tai puikus laikas susitelkti į šios runos raktažodžius ir leisti jiems formuoti jūsų sprendimus.`
}

// Metinė prognozė
export function getYearlyForecast(rune: Rune, year: number): string {
  return `${year} metams jūsų vedanti runa yra ${rune.name}. ${rune.interpretation} Leiskite šiai energijai lydėti jus visus metus.`
}

/** Tekstas, rodomas po užrakinta (Premium) prognoze – tikroji prognozė ne Premium nariams į puslapį neįkeliama */
export const LOCKED_FORECAST_TEXT =
  'Ši prognozė atskleidžia, kokia runos energija lydės jus šiuo laikotarpiu, į ką verta sutelkti dėmesį ir ko geriau vengti. Pilnas tekstas matomas Premium nariams.'

// Dabartinės savaitės intervalas, pvz. „gruodžio 1 – gruodžio 7"
export function getWeekLabel(): string {
  const monday = weekMonday(new Date())
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)
  const fmt = (d: Date) => d.toLocaleDateString('lt-LT', { month: 'short', day: 'numeric' })
  return `${fmt(monday)} – ${fmt(sunday)}`
}
