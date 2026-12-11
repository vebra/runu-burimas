/**
 * Planas, kurį neprisijungęs lankytojas pasirinko Premium puslapyje. Įsimenamas, kad po prisijungimo ar
 * registracijos mokėjimas būtų tęsiamas iškart, o ne ieškant plano iš naujo.
 *
 * Saugoma dviejose vietose:
 *  - naršyklėje (localStorage) – kai prisijungiama toje pačioje naršyklėje;
 *  - naujos paskyros metaduomenyse – kai patvirtinimo laiško nuoroda atidaroma kitoje naršyklėje
 *    (pvz. užsiregistravus „Instagram" lange, o laišką atidarius „Safari").
 */

import type { User } from '@supabase/supabase-js'
import { supabase } from './supabase'
import { ACTIVE_PLANS, type Plan } from '../config/access'

const INTENT_KEY = 'rune-app-plan-intent'
/** Jau panaudoto paskyros ketinimo laiko žyma – kad tas pats ketinimas nebūtų tęsiamas antrą kartą */
const USED_KEY = 'rune-app-plan-intent-used'
const MAX_AGE_MS = 24 * 60 * 60 * 1000

interface StoredIntent {
  planId: string
  at: string
}

function toPlan(planId: unknown, at: unknown): Plan | undefined {
  if (typeof planId !== 'string' || typeof at !== 'string') return undefined
  const age = Date.now() - Date.parse(at)
  if (!(age >= 0 && age < MAX_AGE_MS)) return undefined
  return ACTIVE_PLANS.find((plan) => plan.id === planId)
}

function readLocal(): StoredIntent | null {
  try {
    const raw = localStorage.getItem(INTENT_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : null
    return parsed && typeof parsed === 'object' ? (parsed as StoredIntent) : null
  } catch {
    return null
  }
}

function readUsedMark(): string | null {
  try {
    return localStorage.getItem(USED_KEY)
  } catch {
    return null
  }
}

/** Įsimena pasirinktą planą prieš nukreipiant lankytoją prisijungti */
export function rememberPlanIntent(plan: Plan) {
  try {
    localStorage.setItem(INTENT_KEY, JSON.stringify({ planId: plan.id, at: new Date().toISOString() } satisfies StoredIntent))
  } catch {
    // localStorage nepasiekiamas – po prisijungimo planą teks pasirinkti iš naujo
  }
}

/** Įsimintas planas (ne senesnis nei para): iš naršyklės arba, jei žinomas vartotojas, iš jo paskyros */
export function readPlanIntent(user?: User | null): Plan | undefined {
  const local = readLocal()
  const localPlan = toPlan(local?.planId, local?.at)
  if (localPlan) return localPlan

  const meta = user?.user_metadata
  if (!meta?.pending_plan_at || meta.pending_plan_at === readUsedMark()) return undefined
  return toPlan(meta.pending_plan, meta.pending_plan_at)
}

/** Registracijos metaduomenys su įsimintu planu – perduodami kuriant paskyrą */
export function planIntentMetadata(): Record<string, string> | undefined {
  const local = readLocal()
  return local && toPlan(local.planId, local.at) ? { pending_plan: local.planId, pending_plan_at: local.at } : undefined
}

/**
 * Pamiršta įsimintą planą. Kviečiama PRIEŠ tęsiant mokėjimą – kitaip grįžus iš Stripe (pvz. atšaukus)
 * lankytojas būtų vėl automatiškai nukreiptas mokėti.
 */
export function clearPlanIntent(user?: User | null) {
  const pendingAt: unknown = user?.user_metadata?.pending_plan_at
  try {
    localStorage.removeItem(INTENT_KEY)
    // Žyma naršyklėje galioja iškart – paskyros metaduomenų valymas gali nespėti iki nukreipimo į Stripe
    if (typeof pendingAt === 'string') localStorage.setItem(USED_KEY, pendingAt)
  } catch {
    // localStorage nepasiekiamas – lieka tik paskyros metaduomenų valymas
  }
  if (pendingAt) {
    void supabase.auth.updateUser({ data: { pending_plan: null, pending_plan_at: null } }).catch(() => {})
  }
}
