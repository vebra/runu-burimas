import { ScrollText, AlertTriangle, UserCheck, Ban, Scale, RefreshCw, Shield, Crown, CreditCard, type LucideIcon } from 'lucide-react'
import { ACTIVE_PLANS, formatEur, planSavingsPercent } from '../config/access'
import { FREE_PLAN_TEXT } from '../config/freePlanText'

/** Vienas naudojimo sąlygų skyrius; tekste **…** žymi paryškintą dalį */
export interface TermsSection {
  icon: LucideIcon
  title: string
  content: string
}

/** Planų sąrašas sąlygoms, pvz. „• **Metinis** – €79.99 kas metus (sutaupote ~33%)" */
const PLAN_LINES = ACTIVE_PLANS.map((plan) => {
  const savings = planSavingsPercent(plan)
  return `• **${plan.name}** – ${formatEur(plan.amount)} kas ${plan.periodAcc}${savings > 0 ? ` (sutaupote ~${savings}%)` : ''}`
}).join('\n')

/** Naudojimo sąlygų skyriai – ribos ir kainos imamos iš `config/access` */
export const termsSections: TermsSection[] = [
  {
    icon: UserCheck,
    title: '1. Paslaugos aprašymas',
    content: `„Runų Būrimas" yra internetinė platforma, skirta:

**Nemokamos funkcijos:**
• **Kasdienė Runa** – viena runa kiekvienai dienai
• **Runų Biblioteka** – informacija apie Elder Futhark runas
• **Runų Konverteris** – teksto konvertavimas į runas
• **Runų Horoskopas** – gimimo runos apskaičiavimas

**Ribotai nemokamos funkcijos (neribotai su Premium prenumerata):**
• **Taip/Ne būrimas** – ${FREE_PLAN_TEXT.yesNo} (kalendorinė savaitė, nuo pirmadienio)
• **Trys Runos** – ${FREE_PLAN_TEXT.threeRune} išbandymui (vieną kartą, registruotiems nariams)
• **Būrimų istorija** – ${FREE_PLAN_TEXT.history}
• **12 Runų Metams** – nemokamai atveriamas ${FREE_PLAN_TEXT.yearRunes}, likę mėnesiai, AI metų prognozė ir metų lapas – su Premium
• **Kūčių Būrimas** – atviras tik gruodžio 24–26 d., vienas būrimas per metus

**Tik su Premium prenumerata:**
• **5 Runų Kryžius** – situacijos analizė
• **7 Runų Gyvenimo Žemėlapis** – gilus dvasinis kelias
• **Meilės Būrimas** – 5 runų santykių analizė
• **Keltų Kryžius** – išsamus 10 runų būrimas
• **Runų Horoskopas** – savaitinės, mėnesinės ir metinės prognozės
• **Runų Dienoraštis** – nauji įrašai ir statistika (anksčiau parašyti įrašai lieka matomi)
• **AI interpretacijos** – išsamios būrimų analizės

Savaitės riba atsinaujina kiekvieną pirmadienį. Nepanaudoti būrimai neperkeliami, o vienkartinis išbandymas neatsinaujina.

Paslauga teikiama **pramogos ir savirefleksijos** tikslais. Runų būrimai nėra ir neturėtų būti laikomi profesionalia konsultacija.`
  },
  {
    icon: AlertTriangle,
    title: '2. Atsakomybės ribojimas',
    content: `**Svarbu suprasti:**

• Runų būrimai yra **simbolinė praktika**, ne mokslinė ar medicininė konsultacija
• Mes **negarantuojame** jokių konkrečių rezultatų ar prognozių tikslumo
• Būrimų interpretacijos yra **bendro pobūdžio** ir skirtos savirefleksijai
• **Neprisiimame atsakomybės** už sprendimus, priimtus remiantis būrimais

Jei turite rimtų gyvenimo, sveikatos ar finansinių klausimų, kreipkitės į atitinkamus specialistus.`
  },
  {
    icon: UserCheck,
    title: '3. Vartotojo įsipareigojimai',
    content: `Naudodamiesi mūsų paslauga, jūs sutinkate:

• Pateikti **teisingą informaciją** registracijos metu
• **Saugoti savo prisijungimo duomenis** ir nesidalinti jais su kitais
• Naudoti paslaugą tik **teisėtais tikslais**
• **Nepiktnaudžiauti** paslauga (pvz., automatizuoti užklausas, bandyti įsilaužti)
• Gerbti **kitų vartotojų** privatumą ir teises
• Būti **ne jaunesniems nei 16 metų** amžiaus`
  },
  {
    icon: Shield,
    title: '4. Būrimo taisyklės ir etika',
    content: `**Asmeninio būrimo principas:**

Būrimas runomis gali būti atliekamas tik **registruoto asmens ir tik jam pačiam**. Registruotas naudotojas turi teisę kreiptis į runas **išskirtinai dėl savo asmeninių klausimų** ir savo gyvenimo situacijų.

**Draudžiama:**
• Būrti **kitiems asmenims** – interpretuoti runų žinutes trečiųjų asmenų vardu
• Naudoti būrimą **kito asmens gyvenimo** atžvilgiu
• Bandyti gauti informaciją apie **kitų žmonių** situacijas ar likimą

**Kodėl tai svarbu:**
Runų tradicija grindžiama **asmenine atsakomybe**, sąmoningu dalyvavimu ir individualiu ryšiu, kuris negali būti perduodamas ar naudojamas kito asmens reikmėms.

Ši taisyklė užtikrina būrimo **aiškumą, etiką ir pagarbą** senajai runų išminčiai, išlaikant ją autentišką ir prasmingą kiekvienam, kuris renkasi šią patirtį.`
  },
  {
    icon: Ban,
    title: '5. Draudžiama veikla',
    content: `Naudojantis paslauga draudžiama:

• **Įsilaužimo bandymai** – bandyti gauti neautorizuotą prieigą
• **Kenkėjiška programinė įranga** – įkelti virusus ar kenkėjišką kodą
• **Spam ir reklama** – siųsti nepageidaujamą turinį
• **Apsimetinėjimas** – apsimesti kitu asmeniu ar organizacija
• **Intelektinės nuosavybės pažeidimai** – kopijuoti ar platinti mūsų turinį be leidimo
• **Paslaugos sutrikdymas** – tyčia perkrauti ar sutrikdyti paslaugos veikimą

Pažeidus šias taisykles, paskyra gali būti **sustabdyta arba ištrinta**.`
  },
  {
    icon: Shield,
    title: '6. Intelektinė nuosavybė',
    content: `Visos teisės į paslaugą priklauso mums:

• **Svetainės dizainas** – vizualiniai elementai, išdėstymas
• **Programinis kodas** – aplikacijos funkcionalumas
• **Turinys** – runų aprašymai, interpretacijos, tekstai
• **Prekės ženklas** – „Runų Būrimas" pavadinimas ir logotipas

Jūs **galite**:
• Naudoti paslaugą asmeniniais tikslais
• Dalintis savo būrimų rezultatais socialiniuose tinkluose

Jūs **negalite**:
• Kopijuoti ar perpardavinėti mūsų turinio
• Kurti išvestinių produktų be raštiško leidimo`
  },
  {
    icon: Crown,
    title: '7. Premium prenumerata',
    content: `**Nemokamas planas:**
• Nemokamos ir ribotai nemokamos funkcijos išvardytos **1 skyriuje**
• Savaitės riba atsinaujina kiekvieną **pirmadienį**; vienkartinis išbandymas **neatsinaujina**
• Nepanaudoti būrimai **neperkeliami**
• 5 Runų Kryžius, 7 Runų Žemėlapis, Meilės Būrimas, Keltų Kryžius, horoskopo prognozės, nauji dienoraščio įrašai ir AI interpretacijos nemokamame plane **neprieinami**

**Prenumeratos planai:**
${PLAN_LINES}
• Visi planai atnaujinami **automatiškai** kiekvieno periodo pabaigoje, kol prenumeratos neatšaukiate
• Prenumerata suteikia **neribotą** prieigą prie visų premium funkcijų

**Mokėjimas:**
• Mokėjimai apdorojami per **Stripe** – saugų mokėjimų tinklą
• Priimamos **Visa, Mastercard, American Express** kortelės
• Mokėjimas nuskaičiuojamas **iš karto** po prenumeratos aktyvavimo

**Atšaukimas:**
• Galite atšaukti prenumeratą **bet kuriuo metu**
• Po atšaukimo Premium prieiga išliks iki **mokėjimo periodo pabaigos**
• Po periodo pabaigos grįšite prie **nemokamo plano** su jo ribomis
• Pinigai už nepanaudotą laikotarpį **negrąžinami**

**Automatinis atnaujinimas:**
• Prenumerata atnaujinama automatiškai kiekvieno periodo pabaigoje
• Prieš atnaujinimą **negausite** papildomo pranešimo
• Norėdami sustabdyti, atšaukite prenumeratą prieš periodo pabaigą`
  },
  {
    icon: CreditCard,
    title: '8. Mokėjimai ir grąžinimai',
    content: `**Mokėjimų saugumas:**
• Visi mokėjimai apdorojami per **Stripe** – PCI DSS sertifikuotą platformą
• Mes **nesaugome** jūsų kortelės duomenų savo serveriuose
• Mokėjimai yra **šifruojami** SSL/TLS protokolu

**Grąžinimo politika:**
• Prenumeratos mokesčiai **negrąžinami** po aktyvavimo
• Išimtis: techninės klaidos ar neteisėti nuskaitymai
• Dėl grąžinimų kreipkitės: **info@runes.lt**

**Kainų pakeitimai:**
• Apie kainų pakeitimus informuosime **30 dienų** iš anksto
• Esami prenumeratoriai išlaikys seną kainą iki periodo pabaigos`
  },
  {
    icon: RefreshCw,
    title: '9. Paslaugos pakeitimai',
    content: `Mes pasiliekame teisę:

• **Keisti funkcijas** – pridėti, modifikuoti ar pašalinti funkcijas
• **Keisti nemokamo plano ribas** – padidinti ar sumažinti nemokamų būrimų skaičių
• **Atnaujinti kainas** – pranešus iš anksto
• **Sustabdyti paslaugą** – laikinai ar visam laikui, pranešus iš anksto
• **Keisti šias sąlygas** – apie esminius pakeitimus informuosime el. paštu

Tęsdami naudojimąsi paslauga po pakeitimų, sutinkate su naujomis sąlygomis.`
  },
  {
    icon: Scale,
    title: '10. Ginčų sprendimas',
    content: `Ginčų sprendimo tvarka:

• **Taikoma teisė** – Lietuvos Respublikos teisė
• **Derybos** – pirmiausia bandysime išspręsti ginčą draugiškai
• **Teismingumas** – ginčai sprendžiami Lietuvos Respublikos teismuose
• **Vartotojų teisės** – šios sąlygos neriboja jūsų teisių pagal vartotojų apsaugos įstatymus

Jei nesutinkate su mūsų sprendimu, galite kreiptis į Valstybinę vartotojų teisių apsaugos tarnybą.`
  },
  {
    icon: ScrollText,
    title: '11. Baigiamosios nuostatos',
    content: `Papildoma informacija:

• **Sąlygų galiojimas** – šios sąlygos galioja nuo pirmo paslaugos naudojimo
• **Atskiriamumas** – jei kuri nors nuostata pripažįstama negaliojančia, kitos lieka galioti
• **Visa sutartis** – šios sąlygos kartu su privatumo politika sudaro visą susitarimą
• **Teisių nepraradimas** – mūsų neveikimas nereiškia teisių atsisakymo

Dėkojame, kad naudojatės „Runų Būrimas" ir tikimės, kad runos suteiks jums įkvėpimo bei aiškumo.`
  }
]
