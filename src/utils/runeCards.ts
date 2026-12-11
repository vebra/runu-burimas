/** Runų pavadinimai adresuose ir failų varduose – eilės tvarka pagal runos poziciją (1–24) */
export const RUNE_SLUGS = [
  'fehu', 'uruz', 'thurisaz', 'ansuz', 'raidho', 'kenaz', 'gebo', 'wunjo',
  'hagalaz', 'nauthiz', 'isa', 'jera', 'eihwaz', 'perthro', 'algiz', 'sowilo',
  'tiwaz', 'berkano', 'ehwaz', 'mannaz', 'laguz', 'ingwaz', 'dagaz', 'othala',
] as const

/**
 * Runos kortelės kelias be plėtinio aplanke public/korteles/, pvz. „/korteles/01-fehu".
 * Pridėjus „.jpg" gaunama pilna kortelė (1080×1350), „-maza.webp" – sumažinta (432×540).
 */
export function runeCardBase(position: number): string | null {
  const slug = RUNE_SLUGS[position - 1]
  return slug ? `/korteles/${String(position).padStart(2, '0')}-${slug}` : null
}
