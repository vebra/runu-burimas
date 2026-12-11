import type { FaqItem } from '../faq'

/** Runos, kurių ženklas apvertus atrodo taip pat, todėl jos neturi apverstos reikšmės */
export const SYMMETRIC_RUNES = 'Gebo, Hagalaz, Isa, Jera, Eihwaz, Sowilo, Ingwaz ir Dagaz'

/** Tas pats atsakymas visuose Premium būrimuose */
export function premiumOnlyFaq(name: string): FaqItem {
  return {
    question: `Ar ${name} nemokamas?`,
    answer:
      `Ne, ${name} prieinamas tik Premium nariams. Su Premium naryste šį būrimą galima atlikti neribotai ir prie kiekvieno gauti AI interpretaciją. ` +
      'Nemokamai svetainėje galima traukti kasdienę runą, naudotis runų biblioteka ir konverteriu bei išbandyti Taip/Ne ir trijų runų būrimus.',
  }
}

export const AI_INTERPRETATION_FAQ: FaqItem = {
  question: 'Kas yra AI interpretacija?',
  answer:
    'Tai Premium nariams skirtas išsamus tekstas, kurį dirbtinis intelektas parašo konkrečiam būrimui: jis sujungia ištrauktų runų reikšmes, jų pozicijas ir jūsų užduotą klausimą į vieną rišlų pasakojimą. ' +
    'Pagrindinės runų reikšmės rodomos ir be jos.',
}

export const FOR_YOURSELF_FAQ: FaqItem = {
  question: 'Ar galiu burti kitam žmogui?',
  answer:
    'Ne. Būrimas šioje svetainėje skirtas tik pačiam besiburiančiam žmogui ir jo asmeniniams klausimams. Runos čia naudojamos kaip savirefleksijos priemonė, todėl burti kitiems asmenims ar jų vardu neleidžiama.',
}
