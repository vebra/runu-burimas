const STEPS = [
  {
    rune: 'ᚠ',
    title: 'Ištrauk vieną kartą',
    text: 'Kiekvienam mėnesiui ištraukiama po vieną runą be pasikartojimų. Runos lieka tavo visiems metams – jų pertraukti negalima.',
  },
  {
    rune: 'ᛃ',
    title: 'Sugrįžk kas mėnesį',
    text: 'Prasidėjus naujam mėnesiui, jo runa pažymima – perskaityk ją dar kartą ir pažiūrėk, kaip ji atsiliepia tavo dienose.',
  },
  {
    rune: 'ᛟ',
    title: 'Pasilik metų lapą',
    text: 'Atvertus visus 12 mėnesių, galima gauti AI metų prognozę ir atsisiųsti metų lapą – paveikslėlį su visomis runomis.',
  },
]

/** Paaiškinimas, kaip veikia „12 runų metams" */
export function YearRunesAbout({ year }: { year: number }) {
  return (
    <section className="mt-16 border-t border-purple-500/20 pt-12 sm:mt-20" aria-labelledby="metu-runos-apie">
      <h2 id="metu-runos-apie" className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">
        Kaip veikia metų būrimas?
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-gray-300">
        Metų sandūroje nuo seno spėjama, ką atneš ateinantys metai. „12 runų metams" – tai {year} metų žemėlapis:
        dvylika Elder Futhark runų, po vieną kiekvienam mėnesiui. Kiekviena runa parodo mėnesio nuotaiką – kam jis
        palankus, ko verta saugotis ir į ką sutelkti jėgas.
      </p>
      <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STEPS.map((step) => (
          <li key={step.title} className="rounded-2xl border border-purple-500/30 bg-purple-900/15 p-5 text-center">
            <span className="text-4xl text-amber-400" aria-hidden="true">{step.rune}</span>
            <h3 className="mt-3 font-cinzel text-lg font-semibold text-amber-200">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-300">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
