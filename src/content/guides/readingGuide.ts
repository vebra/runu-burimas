import type { PageGuideContent } from '../pageGuides'
import { FREE_PLAN_TEXT } from '../../config/freePlanText'
import { THREE_RUNE_LABELS } from '../../utils/threeRune'
import { AI_INTERPRETATION_FAQ, SYMMETRIC_RUNES } from './shared'

export const READING_GUIDE_PATH = '/runu-skaitymo-gidas'

export const READING_GUIDE_TITLE = 'Runų skaitymo gidas pradedantiesiems'

export const READING_GUIDE_DESCRIPTION =
  'Nemokamas runų skaitymo gidas pradedantiesiems: kaip užduoti klausimą, ištraukti ir perskaityti runas, ką reiškia apversta runa ir kurį išdėstymą rinktis.'

/** Skyrių inkarai, prie kurių puslapis prideda savo blokus (žr. pages/ReadingGuide.tsx) */
export const READING_GUIDE_SECTIONS = {
  steps: 'kaip-skaityti-runas',
  runes: 'runu-reiksmes',
  example: 'pavyzdys',
  deeper: 'gilesnis-skaitymas',
} as const

/** Pavyzdinis trijų runų būrimas – tos pačios runos rodomos ir paveikslėlyje, ir tekste */
export const EXAMPLE_READING = [
  { position: THREE_RUNE_LABELS.past.label, symbol: 'ᚱ', name: 'Raidho', runePosition: 5 },
  { position: THREE_RUNE_LABELS.present.label, symbol: 'ᛁ', name: 'Isa', runePosition: 11 },
  { position: THREE_RUNE_LABELS.future.label, symbol: 'ᛊ', name: 'Sowilo', runePosition: 16 },
] as const

const [examplePast, examplePresent, exampleFuture] = EXAMPLE_READING

/**
 * Runų skaitymo gidas pradedantiesiems. Skirtingai nei kiti gidai, jis rodomas ne po puslapio turiniu –
 * jis ir yra puslapio turinys (`selfRendered`). Faktai apie nemokamą planą imami iš `FREE_PLAN_TEXT`,
 * kad nepasentų pakeitus ribas.
 */
export const READING_GUIDE: PageGuideContent = {
  selfRendered: true,
  sections: [
    {
      id: 'kas-yra-runu-skaitymas',
      heading: 'Kas yra runų skaitymas?',
      paragraphs: [
        'Runų skaitymas – tai būdas pažvelgti į savo situaciją per 24 Elder Futhark runų simbolius. Ištraukiate vieną ar kelias runas ir jų reikšmes pritaikote savo klausimui: kas vyksta, kas tam turi įtakos ir į ką verta atkreipti dėmesį.',
        'Runos neatsako už jus ir nenuspėja ateities. Jos veikia kaip veidrodis: simbolis pasiūlo temą, o ryšį su savo gyvenimu atrandate patys. Todėl skaityti runas gali išmokti kiekvienas – ypatingų gebėjimų tam nereikia, užtenka žinoti runų reikšmes ir kelias paprastas taisykles.',
        'Burti ženklais – sena germanų tradicija: I a. pabaigoje ją aprašė romėnų istorikas Tacitas. Tikslios senovinės būrimo tvarkos šaltiniai neišsaugojo, todėl šiandieniniai išdėstymai ir apverstų runų reikšmės yra XX a. susiformavusi praktika, kuri remiasi senaisiais runų vardais ir jų prasmėmis.',
      ],
    },
    {
      id: 'ko-reikia',
      heading: 'Ko reikia pradžiai',
      items: [
        { term: 'Runų rinkinio arba šios svetainės', text: 'akmenėlių turėti nebūtina: svetainė runas ištraukia atsitiktinai, kaip iš maišelio, ir iš karto parodo reikšmę. Turint savo rinkinį, galioja tos pačios taisyklės.' },
        { term: 'Ramios minutės', text: 'skubant runos virsta atsitiktiniais žodžiais. Užtenka kelių minučių be pranešimų telefone.' },
        { term: 'Klausimo arba temos', text: 'kuo aiškiau žinote, ko klausiate, tuo lengviau suprasti atsakymą.' },
        { term: 'Užrašų', text: 'tiks sąsiuvinis ar pastabos telefone: po savaitės galėsite palyginti, kaip runos tema atsiliepė iš tikrųjų.' },
      ],
    },
    {
      id: READING_GUIDE_SECTIONS.steps,
      heading: 'Kaip skaityti runas: 6 žingsniai',
      ordered: true,
      items: [
        { term: 'Suformuluokite klausimą', text: 'geriausiai tinka atviri klausimai apie save: „Ką man svarbu žinoti apie…?“, „Į ką atkreipti dėmesį…?“.' },
        { term: 'Pasirinkite išdėstymą', text: 'pradžiai užtenka vienos runos. Trys runos tinka situacijai, kuri turi praeitį ir tęsinį, didesni išdėstymai – sudėtingiems klausimams.' },
        { term: 'Ištraukite runas', text: 'traukdami galvokite apie klausimą. Kiekviena runa gali iškristi tiesi arba apversta.' },
        { term: 'Perskaitykite kiekvieną runą atskirai', text: 'pavadinimą, raktinius žodžius ir reikšmę pagal padėtį. Pastebėkite, kuris žodis užkliuvo pirmas – dažniausiai jis ir yra svarbiausias.' },
        { term: 'Susiekite runą su pozicija ir klausimu', text: 'ta pati runa praeities pozicijoje pasakoja, kas jau įvyko, o ateities – kur link krypstama. Kelias runas skaitykite kaip vieną pasakojimą.' },
        { term: 'Užsirašykite ir sugrįžkite', text: 'vienu sakiniu užrašykite, ką supratote, ir po kelių dienų patikrinkite. Taip greičiausiai išmokstama, ką kiekviena runa reiškia būtent jums.' },
      ],
    },
    {
      id: 'klausimas',
      heading: 'Kaip užduoti klausimą runoms',
      paragraphs: [
        'Nuo klausimo priklauso pusė skaitymo. Runos geriausiai atsako į klausimus, kuriuose esate jūs ir jūsų pasirinkimai, todėl dažną klausimą verta perrašyti:',
      ],
      items: [
        { term: 'Vietoj „Ar jis man parašys?“', text: 'klauskite „Ką man svarbu suprasti apie šį ryšį?“ – kito žmogaus minčių runos nerodo.' },
        { term: 'Vietoj „Kada rasiu darbą?“', text: 'klauskite „Kas man padėtų rasti tinkamą darbą?“ – tikslių datų runos nenurodo.' },
        { term: 'Vietoj „Kas manęs laukia?“', text: 'pasirinkite vieną sritį ir laikotarpį: „Į ką atkreipti dėmesį darbe šį mėnesį?“.' },
        { term: 'Vietoj to paties klausimo dar kartą', text: 'duokite atsakymui laiko. Jei klausiate tol, kol iškrenta patinkanti runa, skaitymas netenka prasmės.' },
        { term: 'Trumpam atsakymui – Taip/Ne būrimas', to: '/taip-ne', text: 'jam klausimą formuluokite taip, kad į jį būtų galima atsakyti „taip“ arba „ne“.' },
      ],
    },
    {
      id: 'tiesi-ir-apversta',
      heading: 'Tiesi ir apversta runa',
      paragraphs: [
        'Runa gali iškristi tiesi arba apversta – aukštyn kojomis. Tiesi runa skaitoma pagal pagrindinę reikšmę. Apversta nereiškia „blogai“: ji rodo, kad ta pati energija šiuo metu užblokuota, vėluoja arba jos per daug.',
        'Pavyzdžiui, tiesi Raidho reiškia judėjimą teisinga kryptimi, o apversta – užstrigimą ar klaidingą kryptį. Abiem atvejais tema ta pati – kelias; skiriasi tik tai, ar juo einama laisvai.',
        `Aštuonios runos – ${SYMMETRIC_RUNES} – apvertus atrodo taip pat, todėl apverstos reikšmės neturi ir visada skaitomos vienodai.`,
      ],
    },
    {
      id: READING_GUIDE_SECTIONS.runes,
      heading: '24 runos ir trys aettai',
      paragraphs: [
        'Elder Futhark sudaro 24 runos, suskirstytos į tris grupes po aštuonias – aettus. Mokytis lengviau ne visas iš karto, o po vieną aettą, nes kiekvienas turi savo temą:',
      ],
      ordered: true,
      items: [
        { term: 'Freyr aettas (Fehu–Wunjo)', text: 'kasdienis gyvenimas: turtas, jėga, bendravimas, kelionė, dovana ir džiaugsmas.' },
        { term: 'Heimdall aettas (Hagalaz–Sowilo)', text: 'išbandymai ir jėgos, kurių žmogus nevaldo: kruša, būtinybė, ledas, derlius, likimas ir saulė.' },
        { term: 'Tyr aettas (Tiwaz–Othala)', text: 'žmogus ir bendruomenė: teisingumas, augimas, partnerystė, intuicija, aušra ir paveldas.' },
      ],
      closing: [
        'Išsamios visų 24 runų reikšmės tiesioje ir apverstoje padėtyje pateiktos runų bibliotekoje – ji nemokama ir prieinama be registracijos.',
      ],
    },
    {
      id: 'isdestymai',
      heading: 'Kurį išdėstymą pasirinkti',
      paragraphs: [
        'Išdėstymas – tai runų skaičius ir pozicijos, kurių kiekviena turi savo reikšmę. Kuo daugiau runų, tuo išsamesnis, bet ir sudėtingesnis skaitymas, todėl pradėti verta nuo mažiausio:',
      ],
      items: [
        { term: 'Viena runa – dienos tema', to: '/dienos-runa', text: 'paprasčiausias būdas mokytis: viena runa per dieną, be klausimo. Nemokamai ir be registracijos.' },
        { term: 'Viena runa – Taip arba Ne', to: '/taip-ne', text: `trumpas atsakymas į uždarą klausimą. Nemokamai – ${FREE_PLAN_TEXT.yesNo}.` },
        { term: 'Trys runos – praeitis, dabartis, ateitis', to: '/trys-runos', text: `klasikinis išdėstymas vienai situacijai. Registruotiems nariams – ${FREE_PLAN_TEXT.threeRune}.` },
        { term: 'Penkių runų kryžius', to: '/penkiu-runu-kryzius', text: 'prie laiko linijos prideda kliūtis ir pagalbą – kai reikia nuspręsti, ką daryti. Premium.' },
        { term: 'Meilės būrimas (5 runos)', to: '/meiles-skaitymas', text: 'santykiams: jūs, partneris, kas jus jungia, kas apsunkina ir kur link einate. Premium.' },
        { term: 'Septynių runų žemėlapis', to: '/septiniu-runu-zemelapis', text: 'viso gyvenimo etapo apžvalga, o ne atsakymas į vieną klausimą. Premium.' },
        { term: 'Keltų kryžius (10 runų)', to: '/celtic-kryzius', text: 'išsamiausias vienos sudėtingos situacijos tyrimas. Premium.' },
      ],
    },
    {
      id: READING_GUIDE_SECTIONS.example,
      heading: 'Pavyzdys: kaip perskaityti tris runas',
      paragraphs: [
        `Klausimas: „Ką man svarbu žinoti apie darbo keitimą?“ Ištrauktos trys runos – ${examplePast.name}, ${examplePresent.name} ir ${exampleFuture.name}, visos tiesios.`,
      ],
      ordered: true,
      items: [
        {
          term: `${examplePast.position}: ${examplePast.symbol} ${examplePast.name} (kelionė, judėjimas)`,
          text: 'iki šiol judėjote pirmyn: mokėtės, keitėte pareigas ar bent jau seniai galvojate apie pokytį. Noras keisti darbą neatsirado iš niekur.',
        },
        {
          term: `${examplePresent.position}: ${examplePresent.symbol} ${examplePresent.name} (ledas, laukimas)`,
          text: 'šiuo metu situacija sustingusi. Tai ne draudimas, o pauzė: metas ne skubėti, o ramiai apsvarstyti, ko iš tikrųjų norite.',
        },
        {
          term: `${exampleFuture.position}: ${exampleFuture.symbol} ${exampleFuture.name} (saulė, aiškumas)`,
          text: 'kryptis palanki – jei pauzę išnaudosite apmąstymui, sprendimas taps aiškus ir suteiks jėgų.',
        },
      ],
      closing: [
        'Visas pasakojimas: ilgai brendęs pokytis dabar pristabdytas, ir tai naudinga – aiškumas ateis ne iš skubos, o iš ramaus pasiruošimo.',
        'Atkreipkite dėmesį: runos nepasakė „keisk“ ar „nekeisk“. Jos parodė, kurioje kelio vietoje esate, o sprendimas liko jums.',
      ],
    },
    {
      id: 'klaidos',
      heading: 'Dažniausios pradedančiųjų klaidos',
      items: [
        { term: 'Klausti to paties, kol iškris „geras“ atsakymas', text: 'pirmoji runa ir yra atsakymas. Jei jis nepatinka, verta pagalvoti kodėl.' },
        { term: 'Bijoti „blogų“ runų', text: 'Hagalaz, Nauthiz ar Isa nepranašauja nelaimės – jos įvardija sunkumą, kurį geriau matyti, nei ignoruoti.' },
        { term: 'Skaityti runas po vieną, o ne kartu', text: 'kai runų kelios, svarbiausia jų tarpusavio ryšys, o ne atskiri žodžiai.' },
        { term: 'Pradėti nuo dešimties runų', text: 'didelis išdėstymas be įgūdžių virsta painiava. Pirma – viena runa, tada trys.' },
        { term: 'Klausti apie kitus žmones', text: 'runos kalba apie jus ir jūsų pasirinkimus, o ne apie svetimas mintis ar ketinimus.' },
        { term: 'Perleisti sprendimą runoms', text: 'sveikatos, teisės ar pinigų klausimais remkitės specialistais – runos tinka apmąstymui, o ne diagnozei.' },
      ],
    },
    {
      id: 'praktika',
      heading: '7 dienų praktika pradedantiesiems',
      paragraphs: [
        'Runų išmokstama ne iš sąrašo, o iš kasdienio įpročio. Šio plano užtenka pirmajai savaitei – jis užima apie penkias minutes per dieną.',
      ],
      ordered: true,
      items: [
        { term: 'Pirma diena – dienos runa', to: '/dienos-runa', text: 'ištraukite pirmąją runą ir perskaitykite jos reikšmę. Vakare užsirašykite vieną sakinį: kur dienoje pastebėjote jos temą.' },
        { term: 'Antra diena – tiesi ar apversta', text: 'vėl ištraukite dienos runą ir atkreipkite dėmesį į jos padėtį. Bibliotekoje palyginkite abi tos runos reikšmes.' },
        { term: 'Trečia diena – pirmasis aettas', to: '/biblioteka', text: 'peržiūrėkite aštuonias Freyr aetto runas. Nesistenkite įsiminti – užtenka kiekvienai rasti po vieną savo žodį.' },
        { term: 'Ketvirta diena – klausimas', text: 'pasirinkite tikrą, bet nedidelį klausimą ir suformuluokite jį trimis būdais. Išsirinkite atviriausią.' },
        { term: 'Penkta diena – Taip arba Ne', to: '/taip-ne', text: 'užduokite uždarą klausimą ir perskaitykite ne tik atsakymą, bet ir pačios runos reikšmę.' },
        { term: 'Šešta diena – trys runos', to: '/trys-runos', text: 'ketvirtos dienos klausimui ištraukite tris runas (reikia nemokamos paskyros) ir užrašykite jas kaip vieną trijų sakinių pasakojimą.' },
        { term: 'Septinta diena – peržiūra', text: 'perskaitykite savaitės užrašus: kurios runos kartojosi, kas pasitvirtino, ką supratote kitaip nei pirmą dieną.' },
      ],
    },
    {
      id: READING_GUIDE_SECTIONS.deeper,
      heading: 'Kai norisi gilesnio skaitymo',
      paragraphs: [
        'Tai, nuo ko šiame gide siūloma pradėti, – kasdienė runa ir visų 24 runų reikšmės bibliotekoje – prieinama nemokamai ir be registracijos.',
        'Premium narystė skirta tiems, kurie nori burti dažniau ir giliau: neriboti Taip/Ne ir trijų runų būrimai, didesni išdėstymai (5 runų kryžius, 7 runų žemėlapis, meilės būrimas, Keltų kryžius, 12 runų metams) ir AI interpretacija. Ji ištrauktas runas, jų pozicijas ir jūsų klausimą sujungia į vieną rišlų tekstą – atlieka tai, ko šiame gide mokėmės patys.',
      ],
    },
  ],
  faq: [
    {
      question: 'Ar runų skaitymo gidas nemokamas?',
      answer: 'Taip. Visas gidas prieinamas nemokamai ir be registracijos. Nemokamai taip pat galima traukti kasdienę runą ir naudotis runų biblioteka su visų 24 runų reikšmėmis.',
    },
    {
      question: 'Ar galima išmokti skaityti runas savarankiškai?',
      answer: 'Taip. Užtenka žinoti runų reikšmes, mokėti aiškiai suformuluoti klausimą ir reguliariai praktikuotis. Daugumai pradedančiųjų geriausiai tinka viena runa per dieną ir trumpi užrašai.',
    },
    {
      question: 'Nuo kokio būrimo pradėti?',
      answer: 'Nuo vienos runos – kasdienės runos. Kai runų reikšmės tampa pažįstamos, pereikite prie trijų runų būrimo, o didesnius išdėstymus palikite sudėtingesniems klausimams.',
    },
    {
      question: 'Kiek laiko užtrunka išmokti visas 24 runas?',
      answer: 'Vienos trukmės nėra. Skiriant po vieną runą dienai, su visomis susipažįstama per kiek daugiau nei tris savaites, tačiau reikšmės iš tikrųjų įsimenamos tik praktikuojantis – siejant jas su savo situacijomis.',
    },
    {
      question: 'Ar reikia turėti tikrų runų akmenėlių?',
      answer: 'Ne. Svetainėje runos ištraukiamos atsitiktinai, kaip iš maišelio, o reikšmė parodoma iš karto. Jei turite savo rinkinį, jam tinka tos pačios taisyklės ir tos pačios reikšmės.',
    },
    {
      question: 'Ką daryti, jei runos reikšmė netinka mano klausimui?',
      answer: 'Perskaitykite visus raktinius žodžius – dažnai tinka ne pirmasis. Jei ryšio vis tiek nematote, užsirašykite runą ir grįžkite prie jos po kelių dienų: neretai prasmė paaiškėja vėliau. Tai įprasta skaitymo dalis, o ne klaida.',
    },
    AI_INTERPRETATION_FAQ,
  ],
}

export const READING_GUIDES: Record<string, PageGuideContent> = {
  [READING_GUIDE_PATH]: READING_GUIDE,
}

const GUIDE_URL = `https://www.runes.lt${READING_GUIDE_PATH}`
const ORGANIZATION = { '@id': 'https://www.runes.lt/#organization' }

/** Puslapio struktūriniai duomenys: straipsnis ir žingsniai (HowTo) iš to paties teksto, kuris rodomas puslapyje */
export function readingGuideJsonLd(): Record<string, unknown>[] {
  const steps = READING_GUIDE.sections.find((section) => section.id === READING_GUIDE_SECTIONS.steps)?.items ?? []

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: READING_GUIDE_TITLE,
      description: READING_GUIDE_DESCRIPTION,
      inLanguage: 'lt',
      isAccessibleForFree: true,
      mainEntityOfPage: GUIDE_URL,
      image: 'https://www.runes.lt/og-image.jpg',
      datePublished: '2026-12-16',
      dateModified: '2026-12-16',
      author: ORGANIZATION,
      publisher: ORGANIZATION,
      about: { '@type': 'Thing', name: 'Elder Futhark runų būrimas' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Kaip skaityti runas',
      description: 'Šeši žingsniai pradedantiesiems: nuo klausimo iki runų reikšmių pritaikymo savo situacijai.',
      inLanguage: 'lt',
      step: steps.map((step, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        name: step.term,
        text: `${step.term}: ${step.text}`,
        url: `${GUIDE_URL}#${READING_GUIDE_SECTIONS.steps}`,
      })),
    },
  ]
}
