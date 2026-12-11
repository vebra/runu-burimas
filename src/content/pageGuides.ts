/**
 * Puslapių gidai: paaiškinimai ir dažni klausimai, rodomi po kiekvieno būrimo ar įrankio turiniu
 * (žr. components/common/PageGuide.tsx). Tas pats tekstas patenka į statinį HTML, JSON-LD (FAQPage)
 * ir llms-full.txt – todėl jis rašomas čia, vienoje vietoje, o ne komponentuose.
 */
import type { FaqItem } from './faq'
import { BASIC_READING_GUIDES } from './guides/basicReadings'
import { PREMIUM_READING_GUIDES } from './guides/premiumReadings'
import { SEASONAL_GUIDES } from './guides/seasonalReadings'
import { TOOL_GUIDES } from './guides/tools'

export interface GuideItem {
  term: string
  text: string
}

export interface GuideSection {
  heading: string
  paragraphs?: string[]
  items?: GuideItem[]
  /** Sunumeruotas sąrašas (žingsniai ar pozicijos, kurių eilė svarbi) */
  ordered?: boolean
}

export interface PageGuideContent {
  sections: GuideSection[]
  faq: FaqItem[]
}

/** Raktas – puslapio adresas */
export const PAGE_GUIDES: Record<string, PageGuideContent> = {
  ...BASIC_READING_GUIDES,
  ...PREMIUM_READING_GUIDES,
  ...SEASONAL_GUIDES,
  ...TOOL_GUIDES,
}
