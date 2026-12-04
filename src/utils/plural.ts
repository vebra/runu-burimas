/**
 * Lietuviškas daugiskaitos formos parinkimas pagal skaičių.
 * forms: [1 klausimas, 2 klausimai, 10 klausimų]
 */
export function pluralLt(n: number, forms: readonly [string, string, string]): string {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return forms[0]
  if (mod10 >= 2 && (mod100 < 10 || mod100 > 20)) return forms[1]
  return forms[2]
}
