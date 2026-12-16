import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import type { Rune } from '../../types/database'
import { RUNE_SLUGS, runeCardBase } from '../../utils/runeCards'

function Fact({ label, children }: { label: string; children: string }) {
  return (
    <div>
      <dt className="inline font-semibold text-amber-200">{label}: </dt>
      <dd className="inline">{children}</dd>
    </div>
  )
}

/**
 * Visų runų reikšmės vienu sąrašu – žinynas šalia „atversk kortelę" tinklelio.
 * Naudojami <details>: tekstas yra puslapio HTML (jį randa paieška ir AI robotai), o ekrane sąrašas lieka trumpas.
 */
export function RuneMeanings({ runes }: { runes: Rune[] }) {
  const { hash } = useLocation()

  // Nuoroda į konkrečią runą (/biblioteka#fehu): jos aprašymas išskleidžiamas ir parodomas ekrane
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (!(target instanceof HTMLDetailsElement)) return
    target.open = true
    target.scrollIntoView({ block: 'start' })
  }, [hash, runes.length])

  if (runes.length === 0) return null

  return (
    <section className="mt-16 border-t border-purple-500/20 pt-12 sm:mt-20" aria-labelledby="runu-reiksmes">
      <h2 id="runu-reiksmes" className="text-center font-cinzel text-2xl font-bold text-white sm:text-3xl">
        Visų {runes.length} runų reikšmės
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-gray-300">
        Kiekvienos Elder Futhark runos reikšmė, raktiniai žodžiai ir interpretacija tiesioje bei apverstoje padėtyje.
        Paspauskite runą, kad pamatytumėte visą aprašymą.
      </p>

      <div className="mt-8 space-y-3">
        {runes.map((rune) => {
          const cardBase = runeCardBase(rune.position)
          return (
            <details
              key={rune.id}
              id={RUNE_SLUGS[rune.position - 1]}
              className="group scroll-mt-20 rounded-xl border border-purple-500/25 bg-purple-900/10 open:border-amber-500/30 open:bg-purple-900/20"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 rounded-xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 [&::-webkit-details-marker]:hidden">
                <span className="w-10 shrink-0 text-center font-runic text-3xl text-amber-400" aria-hidden="true">
                  {rune.symbol}
                </span>
                <span className="min-w-0 flex-1">
                  <h3 className="font-cinzel text-lg font-semibold text-white">{rune.name}</h3>
                  <span className="block text-sm text-gray-400">{rune.meaning}</span>
                </span>
                <ChevronDown className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>

              <div className="flex flex-col gap-5 px-4 pb-5 pt-2 sm:flex-row">
                {cardBase && (
                  <img
                    src={`${cardBase}-maza.webp`}
                    width={432}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    alt={`${rune.name} runos kortelė: simbolis ${rune.symbol}, reikšmė – ${rune.meaning.toLowerCase()}`}
                    className="mx-auto h-auto w-40 shrink-0 self-start rounded-lg border border-amber-500/20 sm:mx-0 sm:w-36"
                  />
                )}
                <dl className="space-y-2 text-sm leading-relaxed text-gray-300 sm:text-base">
                  <Fact label="Eilės numeris">{`${rune.position} iš ${runes.length}`}</Fact>
                  <Fact label="Garsas">{rune.sound}</Fact>
                  {rune.aett && <Fact label="Aettas">{rune.aett}</Fact>}
                  {rune.element && <Fact label="Elementas">{rune.element}</Fact>}
                  <Fact label="Raktiniai žodžiai">{rune.keywords.join(', ')}</Fact>
                  <Fact label="Tiesi padėtis">{rune.interpretation}</Fact>
                  <Fact label="Apversta padėtis">
                    {rune.reversed_interpretation ?? 'Ši runa simetriška – apverstos reikšmės neturi.'}
                  </Fact>
                </dl>
              </div>
            </details>
          )
        })}
      </div>
    </section>
  )
}
