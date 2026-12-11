import type { FaqItem } from './faq'
import { FREE_PLAN_TEXT } from '../config/freePlanText'
import { FACEBOOK_NAME, INSTAGRAM_HANDLE } from '../config/social'

/** El. paštas klausimams – tas pats, kuris rodomas poraštėje */
export const CONTACT_EMAIL = 'info@runes.lt'

/** Pradžios puslapio dažni klausimai (rodomi puslapyje ir FAQPage JSON-LD) */
export const HOME_FAQ: FaqItem[] = [
  {
    question: 'Kas yra Elder Futhark runos?',
    answer:
      'Elder Futhark – seniausia žinoma runų abėcėlė, kurią germanų tautos naudojo maždaug nuo II iki VIII amžiaus. Ją sudaro 24 runos, suskirstytos į tris grupes po aštuonias (aettus). Kiekviena runa turi garsą, vardą ir simbolinę reikšmę, todėl runos naudotos ne tik rašymui, bet ir būrimui bei apsaugai.',
  },
  {
    question: 'Kaip veikia runų būrimas internetu?',
    answer:
      'Pasirenkate būrimo būdą, užduodate klausimą ir ištraukiate runas – jos parenkamos atsitiktinai, kaip traukiant akmenėlius iš maišelio. Kiekviena runa gali iškristi tiesi arba apversta. Reikšmė skaitoma pagal pačią runą, jos padėtį ir vietą išdėstyme – pavyzdžiui, praeitis, dabartis ar ateitis.',
  },
  {
    question: 'Ar runų būrimas nemokamas?',
    answer:
      `Kasdienė runa, runų biblioteka, runų konverteris ir gimimo runa yra nemokami. Taip/Ne būrimas nemokamai – ${FREE_PLAN_TEXT.yesNo}, o trijų runų būrimui registruotiems nariams suteikiamas ${FREE_PLAN_TEXT.threeRune}. ` +
      'Premium narystė atrakina neribotus būrimus, 5 runų kryžių, 7 runų žemėlapį, meilės būrimą, Keltų kryžių, 12 runų metams ir AI interpretacijas.',
  },
  {
    question: 'Ar būtina registruotis?',
    answer:
      'Ne. Kasdienę runą, Taip/Ne būrimą, biblioteką, konverterį ir gimimo runą galima naudoti be paskyros. Nemokama paskyra reikalinga trijų runų būrimui, o prisijungus būrimai išsaugomi istorijoje.',
  },
  {
    question: 'Ar runos gali nuspėti ateitį?',
    answer:
      'Runų būrimas nėra tikslus ateities spėjimas. Tai apmąstymų ir savęs pažinimo praktika: runos veikia kaip veidrodis, padedantis aiškiau pamatyti situaciją, galimas kryptis ir savo pasirinkimus. Sprendimus visada priimate jūs.',
  },
  {
    question: 'Kuo skiriasi tiesi ir apversta runa?',
    answer:
      'Tiesi runa skaitoma pagal pagrindinę reikšmę, apversta – pagal jos šešėlinę pusę: kliūtį, vėlavimą ar tai, kas kol kas neveikia. Aštuonios simetriškos runos apverstos reikšmės neturi. Visų runų reikšmės abiem padėtimis pateiktos runų bibliotekoje.',
  },
  {
    question: 'Kaip susisiekti su Runų Būrimu?',
    answer:
      `Rašykite el. paštu ${CONTACT_EMAIL}. Naujienas ir kasdienes runas taip pat rasite „Instagram“ paskyroje ${INSTAGRAM_HANDLE} ir „Facebook“ puslapyje „${FACEBOOK_NAME}“. Svetainė veikia Lietuvoje ir yra skirta lietuviškai kalbantiems lankytojams.`,
  },
]
