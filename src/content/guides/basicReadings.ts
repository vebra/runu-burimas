import type { PageGuideContent } from '../pageGuides'
import { FREE_PLAN_TEXT } from '../../config/freePlanText'
import { THREE_RUNE_LABELS, THREE_RUNE_POSITIONS } from '../../utils/threeRune'
import { AI_INTERPRETATION_FAQ, FOR_YOURSELF_FAQ, SYMMETRIC_RUNES } from './shared'

export const BASIC_READING_GUIDES: Record<string, PageGuideContent> = {
  '/dienos-runa': {
    sections: [
      {
        heading: 'Kas yra kasdienė runa?',
        paragraphs: [
          'Kasdienė runa – paprasčiausias runų būrimo būdas: kartą per dieną ištraukiama viena iš 24 Elder Futhark runų. Ji neatsako į konkretų klausimą, o parodo dienos temą – į ką verta atkreipti dėmesį, kuo pasikliauti ir ko saugotis.',
          'Runa gali iškristi tiesi arba apversta. Tiesi runa rodo jos pagrindinę, atvirą reikšmę, apversta – užblokuotą ar šešėlinę tos pačios energijos pusę.',
        ],
      },
      {
        heading: 'Kaip traukti dienos runą',
        ordered: true,
        items: [
          { term: 'Sustokite minutei', text: 'pagalvokite apie laukiančią dieną arba tai, kas šiuo metu labiausiai rūpi.' },
          { term: 'Paspauskite „Traukti Runą“', text: 'atsitiktinai parenkama viena runa ir jos padėtis (tiesi arba apversta).' },
          { term: 'Perskaitykite reikšmę', text: 'rodomas runos pavadinimas, raktiniai žodžiai ir interpretacija pagal padėtį.' },
          { term: 'Sugrįžkite vakare', text: 'palyginkite, kaip runos tema atsiliepė jūsų dienoje, ir, jei esate prisijungę, užsirašykite pastabas.' },
        ],
      },
      {
        heading: 'Viena runa – visai dienai',
        paragraphs: [
          'Dienos runa traukiama vieną kartą: grįžus tą pačią dieną rodoma ta pati runa, o nauja atsiranda kitą dieną. Taip runa lieka dienos palydove, o ne atsitiktiniu atsakymu, kurį galima keisti tol, kol patiks.',
          'Neprisijungusio lankytojo runa įsimenama naršyklėje. Prisijungus ji išsaugoma paskyroje – tuomet prie jos galima rašyti pastabas ir matyti ją būrimų istorijoje.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ar kasdienė runa nemokama?',
        answer: 'Taip. Kasdienę runą gali traukti kiekvienas lankytojas, registruotis nebūtina. Papildoma AI interpretacija prieinama Premium nariams.',
      },
      {
        question: 'Kiek kartų per dieną galima traukti runą?',
        answer: 'Vieną kartą. Ištraukta runa galioja visą dieną, o nauja traukiama kitą dieną – diena keičiasi vidurnaktį jūsų įrenginio laiku.',
      },
      {
        question: 'Ką reiškia apversta runa?',
        answer: `Apversta runa rodo tos pačios energijos sunkesnę pusę: vėlavimą, kliūtį arba tai, kas kol kas nepavyksta. Ne visos runos turi apverstą reikšmę – ${SYMMETRIC_RUNES} atrodo vienodai abiem kryptimis, todėl skaitomos vienodai.`,
      },
      {
        question: 'Ar būtina registruotis?',
        answer: 'Ne. Registracija reikalinga tik tada, jei norite, kad runos būtų saugomos paskyroje, galėtumėte rašyti pastabas ir matyti būrimų istoriją.',
      },
    ],
  },

  '/taip-ne': {
    sections: [
      {
        heading: 'Kaip veikia Taip arba Ne būrimas',
        paragraphs: [
          'Užduodate klausimą, į kurį galima atsakyti „taip“ arba „ne“, ir ištraukiate vieną Elder Futhark runą. Atsakymą lemia pati runa ir jos padėtis – tiesi arba apversta. Galimi trys atsakymai:',
        ],
        items: [
          { term: 'Taip', text: 'iškrito palanki runa tiesioje padėtyje: Fehu, Wunjo, Gebo, Sowilo, Tiwaz, Berkano, Ehwaz, Mannaz, Dagaz arba Othala.' },
          { term: 'Ne', text: 'iškrito kliūčių runa tiesioje padėtyje (Hagalaz, Nauthiz, Isa, Thurisaz) arba apversta neutrali runa.' },
          { term: 'Galbūt', text: 'iškrito neutrali runa tiesioje padėtyje arba apversta palanki ar kliūčių runa – baigtis priklauso nuo jūsų veiksmų.' },
        ],
      },
      {
        heading: 'Kaip suformuluoti klausimą',
        items: [
          { term: 'Klauskite apie save', text: '„Ar man verta priimti šį pasiūlymą?“ veikia geriau nei klausimas apie kito žmogaus mintis.' },
          { term: 'Vienas klausimas vienu metu', text: 'klausimas su „arba“ neturi atsakymo „taip“ ar „ne“.' },
          { term: 'Konkrečiai', text: 'nurodykite situaciją ir laiką: „Ar šį mėnesį verta pradėti…“, o ne „Ar man seksis?“.' },
          { term: 'Neklauskite to paties iš naujo', text: 'pakartotas klausimas rodo, kad atsakymą jau žinote – verčiau pagalvokite, kodėl jis netinka.' },
        ],
      },
    ],
    faq: [
      {
        question: 'Kiek kainuoja Taip arba Ne būrimas?',
        answer: `Nemokamai – ${FREE_PLAN_TEXT.yesNo}, registruotis nebūtina. Premium nariai gali klausti neribotai ir gauti AI interpretaciją.`,
      },
      {
        question: 'Kada atsinaujina nemokamas klausimas?',
        answer: 'Nemokami klausimai skaičiuojami kalendorinei savaitei, todėl naujas klausimas atsiranda kiekvieną pirmadienį.',
      },
      {
        question: 'Ką reiškia atsakymas „Galbūt“?',
        answer: 'Tai reiškia, kad situacija dar nenusistovėjusi: runos nerodo nei aiškaus palankumo, nei aiškios kliūties. Perskaitykite ištrauktos runos reikšmę – joje paprastai matyti, nuo ko priklauso baigtis.',
      },
      {
        question: 'Ar runos gali tiksliai atsakyti į mano klausimą?',
        answer: 'Runų atsakymas nėra garantija ar faktas. Tai simbolinė užuomina, padedanti pažvelgti į situaciją iš kitos pusės. Svarbių sveikatos, teisinių ar finansinių sprendimų nereikėtų grįsti vien būrimu.',
      },
    ],
  },

  '/trys-runos': {
    sections: [
      {
        heading: 'Kas yra trijų runų būrimas?',
        paragraphs: [
          'Trijų runų būrimas – klasikinis ir dažniausiai naudojamas runų išdėstymas. Trys runos traukiamos iš eilės ir dedamos viena šalia kitos: jos parodo, iš kur situacija atėjo, kokia ji dabar ir kur link krypsta.',
          'Burti trimis ženklais – sena germanų tradicija: romėnų istorikas Tacitas I a. pabaigoje aprašė, kaip germanai ant baltos drobės paberdavo ženklais pažymėtas medžio šakeles ir traukdavo tris iš jų. Šiuolaikinis trijų runų išdėstymas tęsia tą pačią mintį.',
        ],
      },
      {
        heading: 'Trys pozicijos',
        ordered: true,
        items: THREE_RUNE_POSITIONS.map((position) => ({
          term: THREE_RUNE_LABELS[position].label,
          text: `${THREE_RUNE_LABELS[position].description.toLowerCase()}.`,
        })),
      },
      {
        heading: 'Kaip burti',
        ordered: true,
        items: [
          { term: 'Pasirinkite klausimą ar situaciją', text: 'geriausiai tinka atviri klausimai: „Kas man svarbu žinoti apie…?“.' },
          { term: 'Ištraukite tris runas', text: 'jos parenkamos atsitiktinai ir nesikartoja; kiekviena gali būti tiesi arba apversta.' },
          { term: 'Atverskite po vieną', text: 'pradėkite nuo praeities – taip pasakojimas dėliojasi nuosekliai.' },
          { term: 'Skaitykite kaip vieną istoriją', text: 'svarbiausia ne atskiros runos, o tai, kaip praeities runa veda į dabartį, o dabartis – į ateitį.' },
        ],
      },
    ],
    faq: [
      {
        question: 'Ar trijų runų būrimas nemokamas?',
        answer: `Susikūrus nemokamą paskyrą suteikiamas ${FREE_PLAN_TEXT.threeRune}. Premium nariai gali burti neribotai ir prie kiekvieno būrimo gauti AI interpretaciją.`,
      },
      {
        question: 'Kuo trijų runų būrimas skiriasi nuo kasdienės runos?',
        answer: 'Kasdienė runa parodo vienos dienos temą ir nereikalauja klausimo. Trijų runų būrimas skirtas konkrečiai situacijai: jis parodo jos priežastis, dabartinę būklę ir tikėtiną kryptį.',
      },
      {
        question: 'Ar ateities runa parodo, kas tikrai nutiks?',
        answer: 'Ne. Trečioji runa rodo tikėtiną kryptį, jei viskas klostysis taip, kaip dabar. Tai ne nuosprendis, o užuomina, ką verta tęsti ir ką keisti.',
      },
      AI_INTERPRETATION_FAQ,
      FOR_YOURSELF_FAQ,
    ],
  },
}
