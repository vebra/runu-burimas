import type { PageGuideContent } from '../pageGuides'
import { SYMMETRIC_RUNES } from './shared'

export const TOOL_GUIDES: Record<string, PageGuideContent> = {
  '/biblioteka': {
    sections: [
      {
        heading: 'Kas yra Elder Futhark?',
        paragraphs: [
          'Elder Futhark (senasis futharkas) – seniausia žinoma runų abėcėlė, kurią germanų tautos naudojo maždaug nuo II iki VIII amžiaus. Ją sudaro 24 runos, o pavadinimas kilo iš pirmųjų šešių ženklų garsų: F, U, Th, A, R, K.',
          'Kiekviena runa yra ir raidė, ir simbolis: ji turi garsą, vardą ir reikšmę. Pavyzdžiui, Fehu reiškia garsą „f“, pažodžiui – galvijus, o perkeltine prasme – turtą ir gerovę. Seniausias radinys su visa runų eile – Kylverio akmuo iš Gotlando salos (apie 400 m.).',
        ],
      },
      {
        heading: 'Trys aettai – runų šeimos',
        paragraphs: ['24 runos skirstomos į tris grupes po aštuonias, vadinamas aettais (sen. skandinavų „aett“ – giminė, aštuonetas). Kiekvienas aettas turi savo temą:'],
        ordered: true,
        items: [
          { term: 'Freyr aettas (Fehu–Wunjo)', text: 'kasdienis gyvenimas ir pagrindiniai poreikiai: turtas, jėga, apsauga, bendravimas, kelionė, kūryba, dovana ir džiaugsmas.' },
          { term: 'Heimdall aettas (Hagalaz–Sowilo)', text: 'išbandymai ir jėgos, kurių žmogus nevaldo: kruša, būtinybė, ledas, metų ratas, likimas, apsauga ir saulė.' },
          { term: 'Tyr aettas (Tiwaz–Othala)', text: 'žmogus, bendruomenė ir dvasinis kelias: teisingumas, augimas, partnerystė, žmogiškumas, intuicija, branda, aušra ir paveldas.' },
        ],
      },
      {
        heading: 'Tiesi ir apversta runa',
        paragraphs: [
          `Būrimo metu runa gali iškristi tiesi arba apversta. Tiesi runa skaitoma pagal pagrindinę reikšmę, apversta – pagal jos šešėlinę pusę: kliūtį, vėlavimą ar perteklių. Aštuonios runos – ${SYMMETRIC_RUNES} – apvertus atrodo taip pat, todėl apverstos reikšmės neturi.`,
        ],
      },
    ],
    faq: [
      {
        question: 'Kiek runų yra Elder Futhark abėcėlėje?',
        answer: 'Dvidešimt keturios. Jos skirstomos į tris aettus po aštuonias runas: Freyr, Heimdall ir Tyr.',
      },
      {
        question: 'Ką reiškia žodis „futhark“?',
        answer: 'Tai runų abėcėlės pavadinimas, sudarytas iš pirmųjų šešių runų garsų – F (Fehu), U (Uruz), Th (Thurisaz), A (Ansuz), R (Raidho) ir K (Kenaz) – panašiai kaip žodis „abėcėlė“ sudarytas iš pirmųjų raidžių.',
      },
      {
        question: 'Kurios runos neturi apverstos reikšmės?',
        answer: `${SYMMETRIC_RUNES}. Šių runų ženklai simetriški, todėl apvertus jie nepasikeičia ir skaitomi vienodai.`,
      },
      {
        question: 'Ar runų biblioteka nemokama?',
        answer: 'Taip. Visų 24 runų reikšmės, raktiniai žodžiai ir interpretacijos prieinami nemokamai ir be registracijos. Prisijungę nariai gali pasižymėti mėgstamas runas.',
      },
    ],
  },

  '/horoskopas': {
    sections: [
      {
        heading: 'Kas yra gimimo runa?',
        paragraphs: [
          'Gimimo runa – viena iš 24 Elder Futhark runų, priskiriama pagal gimimo datą. Ji nesikeičia visą gyvenimą ir apibūdina prigimtines stiprybes, būdo bruožus ir temą, prie kurios žmogus nuolat sugrįžta.',
          'Runų horoskopas nėra astrologija: jis nesiremia Zodiako ženklais ar planetų padėtimi, o tik gimimo data ir runų eile.',
        ],
      },
      {
        heading: 'Kaip apskaičiuojama gimimo runa',
        paragraphs: [
          'Svetainė naudoja numerologinį metodą: sudedami visi gimimo datos skaitmenys (metai, mėnuo ir diena), o jei suma didesnė nei 24, jos skaitmenys sudedami dar kartą. Gautas skaičius nuo 1 iki 24 yra runos eilės numeris Elder Futhark abėcėlėje.',
          'Pavyzdys: gimus 1990 m. gegužės 17 d., 1 + 9 + 9 + 0 + 0 + 5 + 1 + 7 = 32, o 3 + 2 = 5. Penktoji runa – Raidho, kelionės ir judėjimo runa.',
          'Tai šiuolaikinis, šios svetainės naudojamas skaičiavimo būdas, o ne istorinė vikingų tradicija – senovės šaltiniuose gimimo runų neaprašyta.',
        ],
      },
      {
        heading: 'Savaitės, mėnesio ir metų prognozės',
        paragraphs: [
          'Be gimimo runos, horoskopas parodo tris laikotarpio runas: savaitinę, mėnesinę ir metinę. Jos apskaičiuojamos iš jūsų gimimo runos ir kalendoriaus, todėl kiekvienam žmogui skiriasi ir keičiasi atitinkamai kas savaitę, kas mėnesį ir kas metus.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ar gimimo runos skaičiavimas nemokamas?',
        answer: 'Taip. Gimimo runą ir jos aprašymą gali sužinoti kiekvienas lankytojas, registruotis nebūtina. Savaitinės, mėnesinės ir metinės prognozės prieinamos Premium nariams.',
      },
      {
        question: 'Ar runų horoskopas tas pats, kas Zodiako horoskopas?',
        answer: 'Ne. Zodiako horoskopas remiasi Saulės padėtimi gimimo metu, o runų horoskopas – gimimo datos skaitmenų suma ir 24 runų eile. Tai dvi nesusijusios sistemos.',
      },
      {
        question: 'Ar gimimo runa gali pasikeisti?',
        answer: 'Ne. Ji priklauso tik nuo gimimo datos, todėl lieka ta pati visą gyvenimą. Keičiasi tik laikotarpio runos – savaitinė, mėnesinė ir metinė.',
      },
      {
        question: 'Ar svetainė išsaugo mano gimimo datą?',
        answer: 'Gimimo data naudojama runai apskaičiuoti jūsų naršyklėje. Plačiau apie tvarkomus duomenis – privatumo politikoje.',
      },
    ],
  },

  '/konverteris': {
    sections: [
      {
        heading: 'Kaip veikia runų konverteris',
        paragraphs: [
          'Konverteris tekstą paverčia Elder Futhark runomis pagal garsus: kiekviena raidė pakeičiama runa, kuri žymi tą patį ar artimiausią garsą. Tai transliteracija, o ne vertimas – žodžio reikšmė nesikeičia, keičiasi tik rašmenys. Taip runomis rašė ir patys germanai: pagal tai, kaip žodis skamba.',
        ],
      },
      {
        heading: 'Lietuviškos raidės ir runos',
        paragraphs: ['Elder Futhark turi tik 24 ženklus, todėl kelios raidės virsta ta pačia runa:'],
        items: [
          { term: 'A, Ą → ᚨ Ansuz', text: 'nosinė raidė rašoma kaip paprasta balsė.' },
          { term: 'E, Ę, Ė → ᛖ Ehwaz', text: 'visos trys rašomos ta pačia runa.' },
          { term: 'I, Į, Y → ᛁ Isa', text: 'ilgumas runomis nežymimas.' },
          { term: 'U, Ų, Ū → ᚢ Uruz', text: 'ilgumas runomis nežymimas.' },
          { term: 'K, C, Č → ᚲ Kenaz', text: 'artimiausias turimas garsas.' },
          { term: 'S, Š → ᛊ Sowilo; Z, Ž → ᛉ Algiz', text: 'šnypščiamieji priebalsiai rašomi kaip švilpiamieji.' },
          { term: 'V, W → ᚹ Wunjo', text: 'abi raidės žymi tą patį garsą.' },
          { term: 'TH → ᚦ Thurisaz, EI → ᛇ Eihwaz, NG → ᛜ Ingwaz', text: 'šie raidžių junginiai turi atskiras runas.' },
          { term: 'Q ir X', text: 'atitikmens neturi – vietoje jų rodomas klaustukas. Skaičiai ir skyrybos ženklai praleidžiami.' },
        ],
      },
      {
        heading: 'Kam tai praverčia',
        paragraphs: [
          'Dažniausiai runomis rašomas vardas, šūkis ar trumpas palinkėjimas – papuošalui, dovanai, atvirukui ar piešiniui. Jei tekstą ketinate graviruoti ar tatuiruoti, patikrinkite kiekvieną runą bibliotekoje: konverteris perrašo garsus, bet neįvertina, kaip žodis tariamas kitoje kalboje.',
        ],
      },
    ],
    faq: [
      {
        question: 'Ar runų konverteris nemokamas?',
        answer: 'Taip. Konverteris nemokamas, neribotas ir veikia be registracijos.',
      },
      {
        question: 'Kaip parašyti savo vardą runomis?',
        answer: 'Įveskite vardą į konverterio laukelį – runos atsiras iš karto, kartu su kiekvienos panaudotos runos pavadinimu. Rezultatą galima nukopijuoti.',
      },
      {
        question: 'Ar konverteris išverčia tekstą į vikingų kalbą?',
        answer: 'Ne. Konverteris nekeičia kalbos – jis tik lietuviškas ar lotyniškas raides pakeičia runomis pagal garsą. Tekstas lieka lietuviškas, tik užrašytas runų rašmenimis.',
      },
      {
        question: 'Kodėl kelios skirtingos raidės virsta ta pačia runa?',
        answer: 'Elder Futhark abėcėlėje yra tik 24 runos, o lietuvių abėcėlėje – 32 raidės. Raidėms, kurių garsų senoji runų abėcėlė neturėjo (pvz. č, š, ž, ė), parenkama artimiausio garso runa.',
      },
    ],
  },

  '/dienorastis': {
    sections: [
      {
        heading: 'Kas yra runų dienoraštis?',
        paragraphs: [
          'Runų dienoraštis – asmeninė vieta užrašyti mintims šalia dienos runos. Prie kiekvieno įrašo galima pažymėti nuotaiką ir priskirti runą, o kalendorius parodo, kuriomis dienomis rašėte. Ilgainiui matyti, kurios runos ir nuotaikos kartojasi.',
        ],
      },
      {
        heading: 'Kaip juo naudotis',
        ordered: true,
        items: [
          { term: 'Prisijunkite', text: 'dienoraštis saugomas jūsų paskyroje, todėl be jos neveikia.' },
          { term: 'Pasirinkite dieną kalendoriuje', text: 'kiekviena diena turi savo įrašą.' },
          { term: 'Užrašykite mintis, nuotaiką ir runą', text: 'runa gali būti ta, kurią tądien ištraukėte, arba ta, kuri labiausiai atliepia dieną.' },
          { term: 'Peržiūrėkite statistiką', text: 'ji parodo, kiek įrašų parašėte ir kokios nuotaikos vyrauja.' },
        ],
      },
    ],
    faq: [
      {
        question: 'Ar runų dienoraštis nemokamas?',
        answer: 'Nauji dienoraščio įrašai prieinami Premium nariams. Anksčiau parašyti įrašai lieka matomi ir redaguojami ir pasibaigus Premium narystei.',
      },
      {
        question: 'Kas mato mano dienoraščio įrašus?',
        answer: 'Tik jūs. Įrašai saugomi jūsų paskyroje ir kitiems lankytojams nerodomi. Plačiau – privatumo politikoje.',
      },
      {
        question: 'Ar dienoraščiui reikia paskyros?',
        answer: 'Taip. Dienoraštis susietas su paskyra, kad įrašai išliktų ir būtų pasiekiami iš bet kurio įrenginio.',
      },
    ],
  },
}
