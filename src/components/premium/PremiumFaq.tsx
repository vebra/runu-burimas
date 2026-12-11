import { motion } from 'framer-motion'
import { faqJsonLd } from '../../content/faq'
import { useJsonLd } from '../../hooks/useSEO'

const FAQ = [
  {
    question: 'Kaip veikia prenumerata?',
    answer:
      'Premium prenumerata suteikia neribotą prieigą prie visų būrimų, horoskopo prognozių, dienoraščio ir AI interpretacijų. Pasirenkate mokėjimo periodą, o prenumerata atnaujinama automatiškai kiekvieno periodo pabaigoje, kol jos neatšaukiate. Mokėjimas apdorojamas per saugų Stripe mokėjimų tinklą.',
  },
  {
    question: 'Ar galiu atšaukti bet kada?',
    answer:
      'Taip! Galite atšaukti prenumeratą bet kuriuo metu. Jūsų Premium prieiga išliks iki dabartinio mokėjimo periodo pabaigos.',
  },
  {
    question: 'Kokie mokėjimo būdai priimami?',
    answer:
      'Priimame visas pagrindines kredito/debeto korteles (Visa, Mastercard, American Express) ir kai kurias vietines mokėjimo sistemas per Stripe.',
  },
  {
    question: 'Kas lieka nemokama?',
    answer:
      'Kasdienė runa, runų biblioteka, konverteris ir gimimo runa lieka nemokami. Taip/Ne ir Trijų runų būrimus nemokamai galima tik išbandyti – žr. palyginimo lentelę aukščiau.',
  },
]

const FAQ_JSON_LD = faqJsonLd(FAQ)

export function PremiumFaq() {
  useJsonLd('seo-jsonld-faq', FAQ_JSON_LD)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-gray-800/30 border border-gray-700/50 rounded-2xl p-5 sm:p-8"
    >
      <h2 className="font-cinzel font-bold text-white text-center mb-2" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)' }}>
        Dažnai užduodami klausimai
      </h2>
      <div className="w-12 sm:w-16 h-0.5 bg-amber-500/40 mx-auto mb-5 sm:mb-6 rounded-full" aria-hidden="true" />

      <div className="max-w-3xl mx-auto divide-y divide-gray-700/50">
        {FAQ.map((item) => (
          <div key={item.question} className="py-5 first:pt-0 last:pb-0 sm:py-6">
            <h3 className="text-amber-300 font-cinzel font-semibold mb-2" style={{ fontSize: 'clamp(0.9rem, 2.5vw, 1.125rem)' }}>
              {item.question}
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
