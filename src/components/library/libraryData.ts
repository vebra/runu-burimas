import type { Rune } from '../../types/database'
import { RUNE_SLUGS } from '../../utils/runeCards'

/** „Ką gali atskleisti runų būrimas" kortelių turinys */
export const ABOUT_FEATURES: { rune: string; text: string }[] = [
  { rune: 'ᚠ', text: 'Dabartinę situaciją ir jos esmę' },
  { rune: 'ᚱ', text: 'Galimas ateities tendencijas ir pasirinkimų pasekmes' },
  { rune: 'ᚺ', text: 'Vidinius blokus, stiprybes ir silpnybes' },
  { rune: 'ᛗ', text: 'Santykių, darbo ar asmeninio kelio kryptį' },
]

/** Schema.org žodynėlis (DefinedTermSet) iš runų sąrašo – kad paieška ir AI matytų runų reikšmes kaip apibrėžimus */
export function runeTermsJsonLd(runes: Rune[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': 'https://www.runes.lt/biblioteka#elder-futhark',
    name: 'Elder Futhark runos',
    description: 'Visos 24 Elder Futhark runos su reikšmėmis ir interpretacijomis lietuvių kalba.',
    inLanguage: 'lt',
    hasDefinedTerm: runes.map((rune) => ({
      '@type': 'DefinedTerm',
      name: rune.name,
      termCode: rune.symbol,
      description: `${rune.meaning}. ${rune.interpretation}`,
      url: `https://www.runes.lt/biblioteka#${RUNE_SLUGS[rune.position - 1]}`,
      inDefinedTermSet: 'https://www.runes.lt/biblioteka#elder-futhark',
    })),
  }
}
