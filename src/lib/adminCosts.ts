/**
 * Costs & Revenue on /admin (ADMIN-HUB-1214 parts 3 and 4): one read, public.owner_stats_costs(), and the owner's invoice form,
 * public.owner_cost_entry(...). Owner only. Prices and amounts come from the server: this file is in the public bundle.
 */
import { adminClient } from './adminStats'

export type Basis = 'provider' | 'measured' | 'plan' | 'estimate' | 'mixed' | 'invoice' | 'notes' | 'none'
export type CostMonth = {
  month: string
  running: number
  fixed: number
  variable: number
  invoiced: number
  one_time: number
  sales: number
  gross: number
  /** After the stores' cut; with part 4 also after refunds. */
  proceeds: number
  cut_estimated: boolean
  net: number
  net_all_in: number
  services: Record<string, { usd: number; lines_usd: number; total: boolean; basis: Basis | null; note: string | null }> | null
  // Part 4 (refunds and creators); a server with part 3 only does not send them.
  /** After the stores' cut, before refunds. */
  sold?: number
  /** Refunds less reversed ones; refunds_usd: what they took back from us (below 0 when a store gave an older one back). */
  refunds?: number
  refunds_usd?: number
  /** Sales or refunds that came without a price: counted as $0. */
  unpriced?: number
  /** What creators earned in this month (its cost, whenever it is paid): the only creators' number that may be added up. */
  creators_earned?: number
  creators_paid?: number
  creators_due?: number
}
/** What creators are owed (part 4). due = to pay now; later = the open month and what is under the minimum. earned - paid = due + later. */
export type CreatorsOwed = {
  due: number
  due_on: string | null
  overdue: boolean
  later: number
  earned: number
  paid: number
  min: number
  rows: {
    code: string
    due: number
    due_on: string | null
    overdue: boolean
    later: number
    earned: number
    paid: number
    by_month: Record<string, { earned: number; paid: number; due: number; status: string }>
  }[]
}
export type CostLine = {
  key: string
  service: string
  label: string
  kind: 'fixed' | 'variable' | 'one_time'
  how: 'plan' | 'measured' | 'provider' | 'manual'
  usd_month: number | null
  note: string
  /** Where the price or the number comes from, e.g. which invoice. */
  source: string
  by_month: Record<string, { usd: number; basis: Basis; note: string | null }> | null
}
export type OwnerCosts = {
  version: string
  today: string
  month: string
  days_in_month: number
  ceiling: number
  size: { name: string; usd_day: number; at: string } | null
  /** so_far: plans in full + use to date. rest: with the booked database changes; rest_same_size: at today's size (null = no change booked this month). */
  this_month: { so_far: number | null; rest: number | null; rest_same_size: number | null; one_time: number | null; rest_lines: Record<string, number> | null }
  /** Booked database changes still to come (app_config cost_size_plan). waiting = its time is past, no size reading since. */
  booked: { at: string; size: string; usd_day: number; waiting: boolean }[]
  booked_bad: number
  months: CostMonth[]
  creators?: CreatorsOwed
  lines: CostLine[]
  entries: { month: string; item: string; usd: number | null; note: string; source: 'owner' | 'notes'; at: string }[]
  trim: { what: string; usd: number; note: string; booked: string | null }[]
  kept: { days: number; first: string | null; last: string | null; provider_last: Record<string, string> | null; external: boolean }
  ms: number
}

export const BASIS_WORD: Record<Basis, string> = {
  provider: 'From the provider',
  measured: 'Measured',
  plan: 'Plan price',
  estimate: 'Estimate',
  mixed: 'Measured + estimate',
  invoice: 'From invoice',
  notes: 'From our notes',
  none: '–',
}
export const KIND_WORD = { fixed: 'Fixed: plans and subscriptions', variable: 'Variable: what use costs', one_time: 'One time' } as const

/** The services the form can take a whole-month total for (as the server names them). */
export const serviceKey = (service: string) => `${service.toLowerCase().replace(/ /g, '_')}:total`

const mockOn = () => import.meta.env.DEV && typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('mock')

export type CostsLoad = { ok: true; costs: OwnerCosts } | { ok: false; reason: 'not_owner' | 'signed_out' | 'missing' | 'error'; detail?: string }

export async function loadCosts(): Promise<CostsLoad> {
  if (mockOn()) {
    const { mockCosts, mockCostsMoney } = await import('./adminCostsMock')
    const which = new URLSearchParams(window.location.search).get('mock')
    if (which === 'money') return { ok: true, costs: mockCostsMoney() }
    if (which) return { ok: false, reason: 'missing' }
    return { ok: true, costs: mockCosts() }
  }
  const sb = adminClient()
  if (!sb) return { ok: false, reason: 'error', detail: 'This build has no Supabase keys.' }
  const { data, error } = await sb.rpc('owner_stats_costs')
  if (error) {
    if (error.code === '42501' || /not_owner/.test(error.message)) return { ok: false, reason: 'not_owner' }
    if (error.code === 'PGRST301' || /JWT/i.test(error.message)) return { ok: false, reason: 'signed_out' }
    if (error.code === 'PGRST202' || error.code === '42883') return { ok: false, reason: 'missing' }
    return { ok: false, reason: 'error', detail: error.message }
  }
  return { ok: true, costs: data as OwnerCosts }
}

/** The owner's form: a month's real amount for one line, or for a whole service (`<service>:total`). null withdraws. */
export async function saveCostEntry(month: string, item: string, usd: number | null, note: string): Promise<{ ok: boolean; error?: string }> {
  if (mockOn()) return { ok: true }
  const sb = adminClient()
  if (!sb) return { ok: false, error: 'This build has no Supabase keys.' }
  const { error } = await sb.rpc('owner_cost_entry', { p_month: month, p_item: item, p_usd: usd, p_note: note })
  if (error) return { ok: false, error: /cost entry: (.*)/.exec(error.message)?.[1] ?? error.message }
  return { ok: true }
}
