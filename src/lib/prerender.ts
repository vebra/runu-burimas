/**
 * Statinio HTML generavimo (scripts/prerender.mjs) būsena. Naršyklėje ji nenaudojama:
 * `IS_PRERENDER` ten visada `false`, todėl komponentai elgiasi kaip anksčiau.
 *
 * Generuojant puslapius React efektai nevykdomi, todėl duomenys, kuriuos naršyklė parsisiunčia
 * efektuose (runos iš Supabase), čia paduodami iš anksto, o puslapio SEO duomenys surenkami atvaizdavimo metu.
 */
import type { Rune } from '../types/database'

/** true tik build'o metu, kai puslapiai atvaizduojami į statinį HTML */
export const IS_PRERENDER: boolean = import.meta.env.SSR

export interface PrerenderHead {
  title: string
  description: string
  keywords?: string
  image: string
  imageAlt?: string
  type: string
  robots: string
  canonicalUrl: string
}

interface PrerenderState {
  runes: Rune[] | null
  head: PrerenderHead | null
  /** JSON-LD blokai pagal <script> elemento id */
  jsonLd: Record<string, unknown>
}

const state: PrerenderState = { runes: null, head: null, jsonLd: {} }

/** Prieš kiekvieno puslapio atvaizdavimą: paduodamos runos ir išvalomi ankstesnio puslapio duomenys */
export function beginPrerender(runes: Rune[] | null) {
  state.runes = runes
  state.head = null
  state.jsonLd = {}
}

export function prerenderedRunes(): Rune[] | null {
  return IS_PRERENDER ? state.runes : null
}

export function collectHead(head: PrerenderHead) {
  state.head = head
}

export function collectJsonLd(id: string, data: unknown) {
  state.jsonLd[id] = data
}

export function prerenderResult(): Pick<PrerenderState, 'head' | 'jsonLd'> {
  return { head: state.head, jsonLd: state.jsonLd }
}
