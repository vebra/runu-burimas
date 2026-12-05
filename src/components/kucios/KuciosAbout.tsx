import { KUCIOS_LABELS, KUCIOS_POSITIONS } from './kuciosData'

/** Pasakojimas apie Kūčių burtus ir trijų runų reikšmes */
export function KuciosAbout() {
  return (
    <section className="mt-16 border-t border-purple-500/20 pt-12 sm:mt-20" aria-labelledby="kuciu-burtai-apie">
      <h2 id="kuciu-burtai-apie" className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">
        Kūčių burtai ir runos
      </h2>
      <div className="mx-auto mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-gray-300">
        <p>
          Kūčių vakaras lietuviams nuo seno – burtų metas. Tikėta, kad ilgiausiomis metų naktimis riba tarp to, kas buvo,
          ir to, kas bus, suplonėja: iš po staltiesės traukdavo šiaudą, liedavo vašką, skaičiuodavo atneštų malkų glėbį,
          klausydavosi, iš kurios pusės loja šunys.
        </p>
        <p>
          Runos – skandinavų, ne lietuvių paveldas, tačiau klausimai tie patys: kas baigiasi, ką verta išsaugoti ir kas
          laukia. Kūčių būrimas runomis sujungia abi tradicijas – trys Elder Futhark runos, ištrauktos vieną kartą per
          metus.
        </p>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {KUCIOS_POSITIONS.map((position) => (
          <li key={position} className="rounded-2xl border border-amber-500/30 bg-amber-900/10 p-5 text-center">
            <span className="text-3xl" aria-hidden="true">{KUCIOS_LABELS[position].emoji}</span>
            <h3 className="mt-3 font-cinzel text-lg font-semibold text-amber-200">{KUCIOS_LABELS[position].label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{KUCIOS_LABELS[position].description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
