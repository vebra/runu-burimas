import { FREE_LIMITS } from '../../config/access'
import { pluralLt } from '../../utils/plural'

/** Nuotaikos, kurias galima priskirti dienoraščio įrašui */
export const MOODS = [
  { emoji: '😊', label: 'Puiku' },
  { emoji: '😌', label: 'Ramu' },
  { emoji: '🤔', label: 'Susimąstęs' },
  { emoji: '😐', label: 'Neutralu' },
  { emoji: '😔', label: 'Liūdna' },
  { emoji: '🔥', label: 'Energinga' },
  { emoji: '✨', label: 'Įkvėpta' },
  { emoji: '🌙', label: 'Mistiška' },
]

/** Kiek įrašų per mėnesį leidžia nemokamas planas */
export const FREE_ENTRIES_PER_MONTH = FREE_LIMITS.journalEntriesPerMonth

/** Nemokamo plano ribos tekstas, pvz. „1 įrašas per mėnesį" */
export const FREE_ENTRIES_TEXT = `${FREE_ENTRIES_PER_MONTH} ${pluralLt(FREE_ENTRIES_PER_MONTH, ['įrašas', 'įrašai', 'įrašų'])} per mėnesį`
