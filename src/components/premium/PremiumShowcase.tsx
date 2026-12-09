import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { ReadingBannerTile, type ReadingBannerName } from '../common/ReadingBanner'
import { RuneStone } from '../common/RuneStone'

const SPREADS: { banner: ReadingBannerName; title: string; text: string }[] = [
  { banner: 'keltu-kryzius', title: 'Keltų Kryžius', text: '10 runų – išsamiausias būrimas sudėtingoms situacijoms' },
  { banner: 'meiles-burimas', title: 'Meilės Būrimas', text: '5 runos apie jus, partnerį ir tai, kas jus jungia' },
  { banner: 'metu-runos', title: '12 Runų Metams', text: 'Po runą kiekvienam mėnesiui ir metų lapas atsisiuntimui' },
]

/** Pavyzdinis trijų runų būrimas AI interpretacijos iliustracijai */
const SAMPLE_RUNES = [
  { symbol: 'ᚱ', position: 5, name: 'Raidho', label: 'Praeitis' },
  { symbol: 'ᚲ', position: 6, name: 'Kenaz', label: 'Dabartis' },
  { symbol: 'ᛃ', position: 12, name: 'Jera', label: 'Ateitis' },
]

const SAMPLE_TEXT = [
  'Raidho praeityje rodo, kad jau esate kelyje – sprendimas judėti pirmyn buvo priimtas ne veltui, net jei tuomet atrodė rizikingas.',
  'Kenaz dabartyje – tai deglas tamsoje. Šiuo metu aiškiau nei bet kada matote, ko iš tiesų norite, todėl verta pasitikėti savo įžvalga ir nebeatidėlioti pokalbio, kurio vengėte.',
  'Jera ateityje primena, kad derlius ateina savo laiku: tai, ką sėjate dabar, sunoks per artimiausius mėnesius, jei nebandysite skubinti įvykių…',
]

/** Parodo, kaip atrodo Premium būrimai ir AI interpretacija – kad lankytojas matytų, ką perka */
export function PremiumShowcase() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 }}
      aria-labelledby="premium-showcase-title"
      className="mb-10 sm:mb-14"
    >
      <h2
        id="premium-showcase-title"
        className="mb-5 text-center font-cinzel font-semibold text-white sm:mb-8"
        style={{ fontSize: 'clamp(1.15rem, 3.5vw, 1.875rem)' }}
      >
        Kas jūsų laukia
      </h2>

      <ul className="grid gap-4 sm:grid-cols-3 sm:gap-5">
        {SPREADS.map((spread) => (
          <li key={spread.banner} className="overflow-hidden rounded-2xl border border-amber-500/30 bg-gray-900/60">
            <ReadingBannerTile name={spread.banner} sizes="(min-width: 1024px) 320px, (min-width: 640px) 33vw, calc(100vw - 32px)" />
            <div className="p-4 sm:p-5">
              <h3 className="font-cinzel text-base font-semibold text-amber-300 sm:text-lg">{spread.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-300">{spread.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* AI interpretacijos pavyzdys – tyčia nukirptas, tikra interpretacija rašoma kiekvienam būrimui atskirai */}
      <div className="mt-4 grid items-center gap-6 rounded-2xl border border-purple-500/30 bg-linear-to-br from-purple-900/30 via-indigo-900/20 to-amber-900/20 p-5 sm:mt-5 sm:p-7 md:grid-cols-[auto_1fr] md:gap-9">
        <div className="flex justify-center gap-4 sm:gap-5" aria-hidden="true">
          {SAMPLE_RUNES.map((rune) => (
            <div key={rune.name} className="flex flex-col items-center gap-2">
              <RuneStone symbol={rune.symbol} position={rune.position} width={80} className="w-16 sm:w-20" />
              <span className="text-xs uppercase tracking-wider text-gray-400">{rune.label}</span>
              <span className="font-cinzel text-sm text-amber-200">{rune.name}</span>
            </div>
          ))}
        </div>

        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-500/20">
              <Sparkles className="h-5 w-5 text-purple-400" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-cinzel text-lg font-semibold text-white">AI interpretacija</h3>
              <p className="text-sm text-gray-400">Visos runos susiejamos į vieną atsakymą jūsų klausimui</p>
            </div>
            <span className="shrink-0 rounded-full border border-amber-500/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-amber-300">
              Pavyzdys
            </span>
          </div>
          <div
            className="space-y-3 text-sm leading-relaxed text-gray-300 sm:text-base"
            style={{
              maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
            }}
          >
            {SAMPLE_TEXT.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  )
}
