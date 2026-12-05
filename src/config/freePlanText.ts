import { FREE_LIMITS } from './access'
import { pluralLt } from '../utils/plural'

const { yesNoPerWeek, threeRuneTotal, historyItems, yearRuneMonths } = FREE_LIMITS

/** Nemokamo plano ribų tekstai – sudaromi iš `FREE_LIMITS`, kad visur būtų rašoma vienodai */
export const FREE_PLAN_TEXT = {
  /** „1 klausimas per savaitę" */
  yesNo: `${yesNoPerWeek} ${pluralLt(yesNoPerWeek, ['klausimas', 'klausimai', 'klausimų'])} per savaitę`,
  /** „1 per savaitę" – trumpas variantas palyginimo lentelei */
  yesNoShort: `${yesNoPerWeek} per savaitę`,
  /** „1 nemokamas būrimas" */
  threeRune: `${threeRuneTotal} ${pluralLt(threeRuneTotal, ['nemokamas būrimas', 'nemokami būrimai', 'nemokamų būrimų'])}`,
  /** „1 kartą" – trumpas variantas palyginimo lentelei */
  threeRuneShort: `${threeRuneTotal} ${pluralLt(threeRuneTotal, ['kartą', 'kartus', 'kartų'])}`,
  /** „matomas 1 naujausias įrašas" */
  history: `${pluralLt(historyItems, ['matomas', 'matomi', 'matoma'])} ${historyItems} ${pluralLt(historyItems, ['naujausias įrašas', 'naujausi įrašai', 'naujausių įrašų'])}`,
  /** „1 naujausias" – trumpas variantas palyginimo lentelei */
  historyShort: `${historyItems} ${pluralLt(historyItems, ['naujausias', 'naujausi', 'naujausių'])}`,
  /** „1 mėnuo (sausis)" – kiek metų runų atveriama nemokamai */
  yearRunes: `${yearRuneMonths} ${pluralLt(yearRuneMonths, ['mėnuo', 'mėnesiai', 'mėnesių'])}${yearRuneMonths === 1 ? ' (sausis)' : ' nuo sausio'}`,
  /** „1 mėn." – trumpas variantas palyginimo lentelei */
  yearRunesShort: `${yearRuneMonths} mėn.`,
} as const
