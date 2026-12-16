/**
 * Puslapių gidai: paaiškinimai ir dažni klausimai, rodomi po kiekvieno būrimo ar įrankio turiniu
 * (žr. components/common/PageGuide.tsx). Tas pats tekstas patenka į statinį HTML, JSON-LD (FAQPage)
 * ir llms-full.txt – todėl jis rašomas čia, vienoje vietoje, o ne komponentuose.
 */
import type { FaqItem } from './faq'
import { BASIC_READING_GUIDES } from './guides/basicReadings'
import { PREMIUM_READING_GUIDES } from './guides/premiumReadings'
import { READING_GUIDES } from './guides/readingGuide'
import { SEASONAL_GUIDES } from './guides/seasonalReadings'
import { TOOL_GUIDES } from './guides/tools'

export interface GuideItem {
  term: string
  text: string
  /** Svetainės puslapio adresas – tuomet `term` tampa nuoroda į jį */
  to?: string
}

export interface GuideSection {
  /** Inkaras adrese (#id) – kai į skyrių veda turinio sąrašas */
  id?: string
  heading: string
  paragraphs?: string[]
  items?: GuideItem[]
  /** Sunumeruotas sąrašas (žingsniai ar pozicijos, kurių eilė svarbi) */
  ordered?: boolean
  /** Pastraipos po sąrašu (išvada, apibendrinimas) */
  closing?: string[]
}

export interface PageGuideContent {
  sections: GuideSection[]
  faq: FaqItem[]
  /**
   * Puslapis šį gidą, DUK ir jų JSON-LD atvaizduoja pats (pvz. /runu-skaitymo-gidas, kur gidas ir yra puslapio turinys),
   * todėl PageGuide jo po puslapiu nekartoja. Į llms-full.txt tekstas patenka kaip ir kitų puslapių.
   */
  selfRendered?: boolean
}

/** Raktas – puslapio adresas */
export const PAGE_GUIDES: Record<string, PageGuideContent> = {
  ...BASIC_READING_GUIDES,
  ...PREMIUM_READING_GUIDES,
  ...SEASONAL_GUIDES,
  ...TOOL_GUIDES,
  ...READING_GUIDES,
}
