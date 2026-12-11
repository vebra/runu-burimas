import type { GuideItem, PageGuideContent } from '../pageGuides'
import { CELTIC_CROSS_LABELS, CELTIC_CROSS_POSITIONS } from '../../components/spread/celticCrossData'
import { LOVE_READING_LABELS, LOVE_READING_POSITIONS } from '../../components/spread/loveReadingData'
import { SEVEN_RUNE_MAP_LABELS, SEVEN_RUNE_MAP_POSITIONS } from '../../components/spread/sevenRuneMapData'
import { AI_INTERPRETATION_FAQ, FOR_YOURSELF_FAQ, premiumOnlyFaq } from './shared'

/** Pozicijų sąrašas iš tų pačių duomenų, pagal kuriuos būrimas išdėstomas ekrane */
function positionItems<T extends string>(positions: readonly T[], labels: Record<T, { label: string; description: string }>): GuideItem[] {
  return positions.map((position) => {
    const { label, description } = labels[position]
    return { term: label, text: `${description.charAt(0).toLowerCase()}${description.slice(1)}.` }
  })
}

export const PREMIUM_READING_GUIDES: Record<string, PageGuideContent> = {
  '/penkiu-runu-kryzius': {
    sections: [
      {
        heading: 'Kas yra 5 runų kryžius?',
        paragraphs: [
          'Penkių runų kryžius – runų išdėstymas vienai konkrečiai situacijai išnagrinėti. Penkios Elder Futhark runos dedamos kryžiumi: viena centre ir po vieną kiekvienoje pusėje. Centrinė runa parodo situacijos esmę, o keturios aplinkinės – iš kur ji atėjo, kur veda, kas jai trukdo ir kas padeda.',
          'Tai gilesnis būrimas nei trijų runų: be laiko linijos (praeitis, dabartis, ateitis) jis atskirai parodo kliūtis ir pagalbą, todėl tinka tada, kai reikia ne tik suprasti situaciją, bet ir nuspręsti, ką daryti.',
        ],
      },
      {
        heading: 'Penkios kryžiaus pozicijos',
        ordered: true,
        items: [
          { term: 'Centras – dabartinė situacija', text: 'jūsų dabartinė būsena ir pagrindinė situacijos energija.' },
          { term: 'Viršus – ateitis', text: 'kur veda kelias, jei tęsite dabartinį kursą.' },
          { term: 'Apačia – praeitis', text: 'kas atvedė į dabartinę situaciją.' },
          { term: 'Kairė – kliūtys', text: 'kas trukdo ar stabdo pažangą.' },
          { term: 'Dešinė – pagalba', text: 'kas jus palaiko ir kuo galite pasikliauti.' },
        ],
      },
      {
        heading: 'Kada rinktis šį būrimą',
        paragraphs: [
          'Penkių runų kryžius tinka, kai stovite prieš sprendimą: keisti darbą ar likti, tęsti santykius ar juos užbaigti, imtis naujo projekto ar palaukti. Kliūčių ir pagalbos runos kartu parodo, kur verta dėti pastangas, o kur – nustoti kovoti.',
        ],
      },
    ],
    faq: [
      premiumOnlyFaq('5 runų kryžius'),
      {
        question: 'Kuo 5 runų kryžius skiriasi nuo trijų runų būrimo?',
        answer: 'Trijų runų būrimas parodo tik laiko liniją – praeitį, dabartį ir ateitį. Penkių runų kryžius prie jos prideda dvi papildomas pozicijas: kliūtis ir pagalbą, todėl duoda praktiškesnį atsakymą, ką daryti.',
      },
      AI_INTERPRETATION_FAQ,
      FOR_YOURSELF_FAQ,
    ],
  },

  '/septiniu-runu-zemelapis': {
    sections: [
      {
        heading: 'Kas yra 7 runų gyvenimo žemėlapis?',
        paragraphs: [
          'Septynių runų žemėlapis – tai ne vieno klausimo, o viso gyvenimo etapo apžvalga. Viena runa dedama centre ir reiškia jus pačius, o šešios išdėstomos ratu aplink ją: jos parodo jūsų pagrindą, praeitį, ateitį, kliūtis, pagalbą ir aukščiausią tikslą.',
          'Žemėlapis skaitomas nuo centro į išorę: pirmiausia – kas esate dabar, tada – kas jus laiko ir kas formavo, ir tik pabaigoje – kur link einate.',
        ],
      },
      {
        heading: 'Septynios žemėlapio pozicijos',
        ordered: true,
        items: positionItems(SEVEN_RUNE_MAP_POSITIONS, SEVEN_RUNE_MAP_LABELS),
      },
      {
        heading: 'Kada rinktis šį būrimą',
        paragraphs: [
          'Šis būrimas tinka gyvenimo sankryžose: per gimtadienį, metų pradžioje, keičiant darbą, miestą ar santykius – tada, kai norisi pamatyti visą paveikslą, o ne atsakymą į vieną klausimą. Dėl gylio jį verta atlikti retai ir prie rezultato sugrįžti po kelių mėnesių.',
        ],
      },
    ],
    faq: [
      premiumOnlyFaq('7 runų žemėlapis'),
      {
        question: 'Ar 7 runų žemėlapiui reikia klausimo?',
        answer: 'Nebūtinai. Užtenka įvardyti gyvenimo sritį ar etapą, kurį norite apžvelgti – pavyzdžiui, „mano kelias šiais metais“. Žemėlapis skirtas bendram vaizdui, o ne atsakymui „taip“ ar „ne“.',
      },
      {
        question: 'Kuo 7 runų žemėlapis skiriasi nuo Keltų kryžiaus?',
        answer: 'Septynių runų žemėlapis sutelktas į jus – jūsų pagrindą, stiprybes ir potencialą. Keltų kryžius su dešimčia runų detaliau nagrinėja vieną konkrečią situaciją: jos iššūkį, aplinką, viltis ir baimes bei galutinį rezultatą.',
      },
      AI_INTERPRETATION_FAQ,
    ],
  },

  '/meiles-skaitymas': {
    sections: [
      {
        heading: 'Kas yra meilės būrimas runomis?',
        paragraphs: [
          'Meilės būrimas – penkių runų išdėstymas, skirtas santykiams. Dvi runos reiškia du žmones – jus ir partnerį, trečioji parodo, kas jus jungia, ketvirtoji – kas santykius apsunkina, o penktoji – kur link jie gali vystytis.',
          'Būrimas tinka ir esamiems, ir dar tik besimezgantiems santykiams. Jis skaitomas iš jūsų pusės: partnerio runa parodo ne jo mintis, o tai, kokią energiją jis atneša į santykius ir kaip ją patiriate jūs.',
        ],
      },
      {
        heading: 'Penkios meilės būrimo pozicijos',
        ordered: true,
        items: positionItems(LOVE_READING_POSITIONS, LOVE_READING_LABELS),
      },
      {
        heading: 'Į ką atkreipti dėmesį',
        paragraphs: [
          'Pirmiausia palyginkite dvi pirmąsias runas: ar jos papildo viena kitą, ar traukia į skirtingas puses. Pagrindo runa parodo, ant ko santykiai laikosi sunkiu metu, o iššūkių runa – apie ką verta pasikalbėti. Potencialo runa nėra pažadas – ji rodo kryptį, jei abu ja eisite.',
        ],
      },
    ],
    faq: [
      premiumOnlyFaq('meilės būrimas'),
      {
        question: 'Ar runos pasakys, ar jis (ji) mane myli?',
        answer: 'Runos negali perskaityti kito žmogaus minčių. Meilės būrimas parodo santykių dinamiką jūsų akimis: ką į juos atnešate jūs, kaip patiriate partnerį ir kas jus jungia ar skiria. Atsakymą apie kito žmogaus jausmus gali duoti tik atviras pokalbis.',
      },
      {
        question: 'Ar meilės būrimas tinka, jei neturiu partnerio?',
        answer: 'Šis išdėstymas sukurtas dviejų žmonių ryšiui – esamam ar besimezgančiam. Jei partnerio nėra, bendresnį atsakymą apie meilę duos trijų runų būrimas arba 7 runų gyvenimo žemėlapis.',
      },
      AI_INTERPRETATION_FAQ,
    ],
  },

  '/celtic-kryzius': {
    sections: [
      {
        heading: 'Kas yra Keltų kryžius?',
        paragraphs: [
          'Keltų kryžius – išsamiausias būrimas šioje svetainėje: dešimt Elder Futhark runų, kurios vieną situaciją parodo iš dešimties pusių. Šešios runos sudaro kryžių – situacijos šerdį ir jos laiko liniją, o keturios dedamos stulpeliu šalia ir parodo patarimą, aplinką, viltis bei baimes ir galutinį rezultatą.',
          'Nepaisant pavadinimo, šis išdėstymas neatėjo nei iš keltų, nei iš vikingų: jis išpopuliarėjo XX a. pradžioje Taro kortų tradicijoje ir vėliau buvo pritaikytas runoms. Jis vertinamas todėl, kad vienu metu parodo ir išorines aplinkybes, ir vidinius motyvus.',
        ],
      },
      {
        heading: 'Dešimt Keltų kryžiaus pozicijų',
        ordered: true,
        items: positionItems(CELTIC_CROSS_POSITIONS, CELTIC_CROSS_LABELS),
      },
      {
        heading: 'Kaip skaityti Keltų kryžių',
        paragraphs: [
          'Pradėkite nuo pirmųjų dviejų runų – dabarties ir iššūkio: jos įvardija, apie ką iš tikrųjų yra būrimas. Tada perskaitykite praeitį ir ateitį kaip laiko liniją, o runas „Virš“ ir „Po“ – kaip sąmoningą siekį ir tai, kas veikia nepastebimai.',
          'Stulpelis skaitomas iš apačios į viršų: patarimas, išoriniai veiksniai, viltys ir baimės, galiausiai – rezultatas. Jei rezultato runa netenkina, grįžkite prie patarimo: ji parodo, ką galima pakeisti.',
        ],
      },
    ],
    faq: [
      premiumOnlyFaq('Keltų kryžius'),
      {
        question: 'Ar Keltų kryžius susijęs su keltais?',
        answer: 'Ne tiesiogiai. Pavadinimas kilo iš išdėstymo formos, primenančios keltišką kryžių. Pats metodas išpopuliarėjo XX a. pradžioje tarp Taro kortų skaitytojų ir tik vėliau pradėtas taikyti runoms.',
      },
      {
        question: 'Kada rinktis Keltų kryžių, o ne paprastesnį būrimą?',
        answer: 'Kai situacija sudėtinga ir joje dalyvauja keli žmonės ar aplinkybės – pavyzdžiui, ilgai neišsprendžiamas klausimas darbe ar šeimoje. Greitam atsakymui užtenka Taip/Ne arba trijų runų būrimo.',
      },
      AI_INTERPRETATION_FAQ,
      FOR_YOURSELF_FAQ,
    ],
  },
}
