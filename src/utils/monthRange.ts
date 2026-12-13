/**
 * Mėnesio pirmos ir paskutinės dienos datos (YYYY-MM-DD) užklausoms pagal datą. `month` – nuo 1 iki 12.
 * Paskutinė diena skaičiuojama tikra (28–31): datą „02-31" duomenų bazė atmeta su klaida.
 */
export function monthRange(year: number, month: number): { start: string; end: string } {
  const prefix = `${year}-${String(month).padStart(2, '0')}`
  const lastDay = new Date(year, month, 0).getDate()
  return { start: `${prefix}-01`, end: `${prefix}-${lastDay}` }
}
