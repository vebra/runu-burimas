import type { PageGuideContent } from '../pageGuides'
import { KUCIOS_ACCESS, type KuciosAccess } from '../../config/access'
import { FREE_PLAN_TEXT } from '../../config/freePlanText'
import { KUCIOS_DAYS } from '../../config/seasonal'
import { MONTHS } from '../../components/year/yearRunesData'
import { AI_INTERPRETATION_FAQ } from './shared'

const KUCIOS_DATES = `gruodžio ${KUCIOS_DAYS.first}–${KUCIOS_DAYS.last} d.`

const KUCIOS_PRICE: Record<KuciosAccess, string> = {
  everyone: 'Taip. Kūčių būrimas nemokamas visiems lankytojams, registruotis nebūtina. AI interpretacija prieinama Premium nariams.',
  registered: 'Kūčių būrimas nemokamas registruotiems nariams – užtenka susikurti nemokamą paskyrą. AI interpretacija prieinama Premium nariams.',
  premium: 'Ne, Kūčių būrimas prieinamas Premium nariams. Kartu su juo gaunama ir AI interpretacija.',
}

export const SEASONAL_GUIDES: Record<string, PageGuideContent> = {
  '/metu-runos': {
    sections: [
      {
        heading: 'Dvylika mėnesių – dvylika temų',
        paragraphs: [
          'Kiekvieno mėnesio runa skaitoma kartu su to mėnesio nuotaika pagal metų ratą. Ta pati runa sausį ir rugpjūtį kalba skirtingai: žiemą ji dažniau liečia ketinimus ir vidinį darbą, vasarą – veiksmą ir rezultatus.',
        ],
        ordered: true,
        items: MONTHS.map((month) => ({ term: month.name, text: `${month.theme.charAt(0).toLowerCase()}${month.theme.slice(1)}.` })),
      },
    ],
    faq: [
      {
        question: 'Ar 12 runų metams būrimas nemokamas?',
        answer: `Nemokamai atveriamas ${FREE_PLAN_TEXT.yearRunes}. Visų dvylikos mėnesių runos, AI metų prognozė ir atsisiunčiamas metų lapas prieinami Premium nariams.`,
      },
      {
        question: 'Ar metų runas galima traukti iš naujo?',
        answer: 'Ne. Metų runos traukiamos vieną kartą ir lieka tos pačios visus metus – grįžus rodomas tas pats išdėstymas. Taip prie jų galima sugrįžti kiekvieno mėnesio pradžioje.',
      },
      {
        question: 'Kada geriausia traukti metų runas?',
        answer: 'Tradiciškai – metų sandūroje. Nuo lapkričio 1 d. svetainėje traukiamos jau ateinančių metų runos, iki tol – einamųjų. Traukti galima bet kuriuo metų laiku.',
      },
      {
        question: 'Kas yra metų lapas?',
        answer: 'Tai paveikslėlis su visomis dvylika jūsų metų runų, kurį galima atsisiųsti ir pasilikti – atsispausdinti, pasidėti telefono ekrane ar pasidalinti. Jis prieinamas Premium nariams, atvertus visus mėnesius.',
      },
    ],
  },

  '/kuciu-burimas': {
    sections: [
      {
        heading: 'Kaip vyksta Kūčių būrimas',
        ordered: true,
        items: [
          { term: 'Palaukite Kūčių', text: `būrimas atsiveria tik ${KUCIOS_DATES} – iki tol puslapyje rodoma, kiek dienų liko.` },
          { term: 'Ištraukite tris runas', text: 'jos traukiamos vieną kartą per metus ir nesikartoja.' },
          { term: 'Atverskite „Palik“', text: 'ši runa visada skaitoma apversta – ji parodo, kokią naštą verta palikti senuosiuose metuose.' },
          { term: 'Atverskite „Pasiimk“', text: 'ši runa visada skaitoma tiesi – tai dovana, kurią nešatės į naujus metus.' },
          { term: 'Atverskite „Lauk“', text: 'trečiosios runos padėtis atsitiktinė – ji parodo, kas jūsų laukia ateinančiais metais.' },
        ],
      },
    ],
    faq: [
      {
        question: 'Kada galima atlikti Kūčių būrimą?',
        answer: `Tik tris dienas per metus – ${KUCIOS_DATES} Kitu metu puslapyje rodomas laikas, likęs iki artimiausių Kūčių.`,
      },
      {
        question: 'Ar Kūčių būrimas nemokamas?',
        answer: KUCIOS_PRICE[KUCIOS_ACCESS],
      },
      {
        question: 'Kiek kartų galima burti?',
        answer: 'Vieną kartą per metus. Ištrauktos trys runos išsaugomos, todėl sugrįžus per šventes rodomos tos pačios.',
      },
      {
        question: 'Ar būrimas runomis – lietuviška Kūčių tradicija?',
        answer: 'Ne. Burti per Kūčias – sena lietuvių tradicija (šiaudo traukimas iš po staltiesės, vaško liejimas), tačiau runos yra skandinavų ir germanų paveldas. Šis būrimas sujungia abi tradicijas: lietuvišką burtų laiką ir Elder Futhark runų simbolius.',
      },
      AI_INTERPRETATION_FAQ,
    ],
  },
}
