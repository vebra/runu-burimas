/** Profilio statistika, rodoma kortelėse, pasiekimuose ir trynimo lange */
export interface ProfileStats {
  totalDailyRunes: number
  totalDivinations: number
  currentStreak: number
}

/** Pradinė (tuščia) statistika, kol duomenys dar neįkelti */
export const EMPTY_PROFILE_STATS: ProfileStats = {
  totalDailyRunes: 0,
  totalDivinations: 0,
  currentStreak: 0,
}

/** Žodis, kurį reikia įvesti norint patvirtinti paskyros ištrynimą */
export const DELETE_CONFIRM_WORD = 'IŠTRINTI'

/** Suskaičiuoja, kiek dienų iš eilės (skaičiuojant nuo šiandien) traukta kasdienė runa */
export function calculateStreak(dailyRunes: { date: string }[] | null | undefined): number {
  let streak = 0
  if (dailyRunes && dailyRunes.length > 0) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    for (let i = 0; i < dailyRunes.length; i++) {
      const runeDate = new Date(dailyRunes[i].date)
      runeDate.setHours(0, 0, 0, 0)

      const expectedDate = new Date(today)
      expectedDate.setDate(today.getDate() - i)

      if (runeDate.getTime() === expectedDate.getTime()) {
        streak++
      } else {
        break
      }
    }
  }
  return streak
}

/** Būrimo tipo pavadinimas lietuviškai (nežinomam tipui grąžina patį tipą) */
export function getDivinationLabel(divinationType: string): string {
  return divinationType === 'three_rune' ? '3 Runų Būrimas'
    : divinationType === 'yes_no' ? 'Taip/Ne Būrimas'
    : divinationType === 'five_rune_cross' ? '5 Runų Kryžius'
    : divinationType === 'seven_rune_map' ? '7 Runų Žemėlapis'
    : divinationType === 'love_reading' ? 'Meilės Būrimas'
    : divinationType === 'celtic_cross' ? 'Keltų Kryžius'
    : divinationType === 'year_runes' ? '12 Runų Metams'
    : divinationType === 'kucios' ? 'Kūčių Būrimas'
    : divinationType
}
