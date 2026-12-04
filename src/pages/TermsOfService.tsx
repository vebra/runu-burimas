import { motion } from 'framer-motion'
import { ScrollText, AlertTriangle, Mail } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { termsSections } from './termsSections'

export function TermsOfService() {
  useSEO({
    title: 'Naudojimo Sąlygos',
    description: 'Runų Būrimo naudojimo sąlygos — paslaugos taisyklės, atsakomybės ir vartotojo teisės.',
  })

  return (
    <div className="px-4 pt-8 md:pt-14 pb-24" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '896px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
          style={{ marginBottom: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-900/50 border border-amber-500/30">
            <ScrollText className="w-7 h-7 text-amber-400" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-cinzel font-bold text-white">
            Naudojimo Sąlygos
          </h1>
          <p className="text-gray-400 text-base">
            Paskutinį kartą atnaujinta: 2026 m. gruodžio 4 d.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gray-900/60 backdrop-blur-sm border border-amber-600/20 rounded-2xl p-6 md:p-8 mb-8"
        >
          <p className="text-gray-300 leading-relaxed">
            Sveiki atvykę į „Runų Būrimas"! Prieš naudodamiesi mūsų paslaugomis, prašome atidžiai perskaityti šias naudojimo sąlygas.
            Naudodamiesi svetaine ir paslaugomis, jūs sutinkate su šiomis sąlygomis.
          </p>
        </motion.div>

        {/* Warning box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-6 mb-8"
        >
          <div className="flex flex-col md:flex-row items-start gap-3 md:gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
            <div className="min-w-0 w-full">
              <h3 className="text-amber-300 font-semibold mb-2">Svarbus įspėjimas</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Runų būrimai yra senovinė simbolinė praktika, skirta savirefleksijai ir pramogai.
                Jie <strong className="text-amber-300">nėra</strong> mokslinė, medicininė, psichologinė ar finansinė konsultacija.
                Priimdami svarbius gyvenimo sprendimus, visada konsultuokitės su kvalifikuotais specialistais.
              </p>
            </div>
          </div>
        </motion.div>

        <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {termsSections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="bg-gray-900/60 border border-amber-600/20 rounded-xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row items-start gap-3 md:gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-amber-900/50 border border-amber-500/30 flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-amber-400" />
                </div>
                <div className="flex-1 min-w-0 w-full">
                  <h2 className="text-xl font-cinzel font-semibold text-white mb-4">
                    {section.title}
                  </h2>
                  <div className="text-gray-400 leading-relaxed whitespace-pre-line prose-invert">
                    {section.content.split('**').map((part, i) =>
                      i % 2 === 1 ? <strong key={i} className="text-amber-300 font-medium">{part}</strong> : part
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-linear-to-r from-amber-900/40 to-purple-900/20 border border-amber-500/30 rounded-2xl p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row items-start gap-3 md:gap-4">
            <div className="shrink-0 w-12 h-12 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
              <Mail className="w-6 h-6 text-purple-400" />
            </div>
            <div className="min-w-0 w-full">
              <h2 className="text-xl font-cinzel font-semibold text-white mb-2">
                Turite klausimų?
              </h2>
              <p className="text-gray-400 mb-4">
                Jei turite klausimų apie šias naudojimo sąlygas ar paslaugą, susisiekite su mumis:
              </p>
              <a
                href="mailto:info@runes.lt"
                className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors font-medium"
              >
                <Mail className="w-4 h-4" />
                info@runes.lt
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-gray-500 text-sm mt-8"
          style={{ marginBottom: '120px' }}
        >
          Naudodamiesi „Runų Būrimas" paslaugomis, jūs patvirtinate, kad perskaitėte ir sutinkate su šiomis sąlygomis.
        </motion.p>
      </div>
    </div>
  )
}
