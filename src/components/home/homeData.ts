import { Sparkles, TrendingUp, Zap } from 'lucide-react'
import type { ComponentType } from 'react'
import type { FeatureDiagramKind } from './FeatureDiagram'

type IconType = ComponentType<{ className?: string }>

export interface Feature {
  /** Schema kortelėje: kiek runų ir kaip jos išdėstomos */
  diagram: FeatureDiagramKind
  title: string
  description: string
  path: string
  color: string
  glowColor: string
  premium: boolean
}

export const features: Feature[] = [
  {
    diagram: 'daily',
    title: 'Kasdienė Runa',
    description: 'Traukite vieną runą kiekvieną dieną ir gaukite įkvėpimą',
    path: '/dienos-runa',
    color: 'from-purple-700 to-violet-600',
    glowColor: 'rgba(147, 51, 234, 0.4)',
    premium: false,
  },
  {
    diagram: 'yesNo',
    title: 'Taip ar Ne?',
    description: 'Greitas atsakymas į taip/ne klausimą su viena runa',
    path: '/taip-ne',
    color: 'from-emerald-600 to-green-500',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    premium: false,
  },
  {
    diagram: 'three',
    title: 'Trijų Runų Būrimas',
    description: 'Praeitis, Dabartis, Ateitis - klasikinis runų išdėstymas',
    path: '/trys-runos',
    color: 'from-amber-500 to-yellow-600',
    glowColor: 'rgba(245, 158, 11, 0.4)',
    premium: false,
  },
  {
    diagram: 'horoscope',
    title: 'Runų Horoskopas',
    description: 'Sužinokite savo gimimo runą ir gaukite asmenines prognozes',
    path: '/horoskopas',
    color: 'from-indigo-600 to-blue-500',
    glowColor: 'rgba(99, 102, 241, 0.4)',
    premium: false,
  },
  {
    diagram: 'journal',
    title: 'Runų Dienoraštis',
    description: 'Asmeninis mistinis dienoraštis su dienos runa ir nuotaikų sekimu',
    path: '/dienorastis',
    color: 'from-violet-600 to-purple-500',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    premium: false,
  },
  {
    diagram: 'year',
    title: '12 Runų Metams',
    description: 'Po vieną runą kiekvienam metų mėnesiui – sausio runa nemokamai',
    path: '/metu-runos',
    color: 'from-amber-500 to-orange-600',
    glowColor: 'rgba(245, 158, 11, 0.5)',
    premium: true,
  },
  {
    diagram: 'fiveCross',
    title: '5 Runų Kryžius',
    description: 'Situacijos analizė su praktiniais veiksmais',
    path: '/penkiu-runu-kryzius',
    color: 'from-amber-600 to-amber-500',
    glowColor: 'rgba(217, 119, 6, 0.5)',
    premium: true,
  },
  {
    diagram: 'sevenMap',
    title: '7 Runų Gyvenimo Žemėlapis',
    description: 'Gilus dvasinis kelias su 7 aspektais',
    path: '/septiniu-runu-zemelapis',
    color: 'from-purple-600 to-pink-600',
    glowColor: 'rgba(219, 39, 119, 0.4)',
    premium: true,
  },
  {
    diagram: 'love',
    title: 'Meilės Būrimas',
    description: '5 runų santykių būrimas apie meilę ir partnerystę',
    path: '/meiles-skaitymas',
    color: 'from-pink-500 to-rose-500',
    glowColor: 'rgba(236, 72, 153, 0.5)',
    premium: true,
  },
  {
    diagram: 'celticCross',
    title: 'Keltų Kryžius',
    description: '10 runų pilnas būrimas - gilus situacijos tyrimas',
    path: '/celtic-kryzius',
    color: 'from-amber-700 to-amber-600',
    glowColor: 'rgba(180, 83, 9, 0.5)',
    premium: true,
  },
  {
    diagram: 'library',
    title: 'Runų Biblioteka',
    description: 'Išmokite visas 24 Elder Futhark runas',
    path: '/biblioteka',
    color: 'from-purple-800 to-purple-600',
    glowColor: 'rgba(126, 34, 206, 0.4)',
    premium: false,
  },
  {
    diagram: 'converter',
    title: 'Runų Konverteris',
    description: 'Paverskite savo vardą ar žodžius runomis',
    path: '/konverteris',
    color: 'from-emerald-600 to-teal-600',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    premium: false,
  },
]

export const stats: { icon: IconType; value: string; label: string; borderClass: string; gradient: string }[] = [
  {
    icon: Sparkles,
    value: '8',
    label: 'Būrimo būdai',
    borderClass: 'border-purple-500/30 hover:border-purple-400/50',
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    icon: TrendingUp,
    value: '10',
    label: 'Pozicijų Keltų Kryžiuje',
    borderClass: 'border-amber-500/30 hover:border-amber-400/50',
    gradient: 'from-amber-500 to-yellow-500',
  },
  {
    icon: Zap,
    value: '24',
    label: 'Elder Futhark runų',
    borderClass: 'border-pink-500/30 hover:border-pink-400/50',
    gradient: 'from-pink-500 to-rose-500',
  },
]


/** Pradžios puslapio struktūriniai duomenys (JSON-LD). WebApplication schema yra index.html faile. */
export const homeJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Kas yra Elder Futhark runos?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Elder Futhark yra seniausia žinoma runų abėcėlė, sudaryta iš 24 simbolių. Ji buvo naudojama germanų tautų nuo 2 iki 8 amžiaus rašymui, būrimui ir maginiams tikslams.',
        },
      },
      {
        '@type': 'Question',
        name: 'Kaip veikia runų būrimas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Runų būrimas veikia traukiant runas atsitiktine tvarka ir interpretuojant jų reikšmes pagal poziciją ir orientaciją (tiesi arba apversta). Kiekviena runa turi unikalią reikšmę.',
        },
      },
      {
        '@type': 'Question',
        name: 'Ar runų būrimas yra nemokamas?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kasdienė runa, runų biblioteka, runų konverteris ir gimimo runa yra nemokami. Taip/Ne ir trijų runų būrimai nemokamai prieinami ribotai, o Premium narystė atrakina neribotus būrimus, išplėstinius būrimo metodus ir AI interpretacijas.',
        },
      },
    ],
  },
]
