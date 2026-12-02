/**
 * What the app itself says about an item, for its Market page (market-info-1202, owner Dec 2: "take what's already in
 * the game ... and display it on the site too"): which set it is in, how it comes, the rarity under it for a Trade Up.
 * Nothing worked out here that the app doesn't say.
 *
 * After Hours: Game Night's own set (app lib/itemRarity AFTER_HOURS, server crate_items series gn_s1), found only in
 * Game Night Intercepts and traded up only among themselves (app lib/crates/eventSets). Every other item on the books is
 * an Intercepts item of Series 1 (app lib/crates/seedPool: "the launch pool of Intercepts Series 1"). An unopened
 * Intercept's tier: 1-5 the five regular tiers (Restricted .. Enigma), 6 and up Game Night's Tiers 1-4.
 */
import type { MarketItem } from '../../lib/market'

const AFTER_HOURS = new Set([
  'outfit_color_felt_green',
  'outfit_pinstripe_waistcoat',
  'frame_card_backs',
  'accessory_admit_one',
  'frame_matchbook',
  'glasses_amber_roundels',
  'accessory_card_fan',
  'hat_jokers_band',
  'outfit_velvet_dinner_jacket',
  'frame_card_room',
  'accessory_ace_up_sleeve',
  'local_the_lineup',
  'celebration_last_call',
  'background_back_room',
])

/** The rarities, most common first (the app's ladder; a Unique is minted from a Legendary, never on the books). */
export const LADDER = ['common', 'uncommon', 'rare', 'epic', 'mythic', 'legendary'] as const

export type ItemSet = 'series' | 'gn'

/** An unopened Intercept on the books. */
export const isSealed = (it: Pick<MarketItem, 'k' | 't'>) => it.t || it.k === 'intercept'

/** The set an item is in: After Hours (Game Night's), else Series 1. A sealed Intercept: its tier's (6 and up: Game Night's). */
export function setOf(it: Pick<MarketItem, 'k' | 'i' | 't'>): ItemSet {
  if (isSealed(it)) return Number(it.i) >= 6 ? 'gn' : 'series'
  return it.k === 'avatar' && AFTER_HOURS.has(it.i) ? 'gn' : 'series'
}

/** The rarity just below (what a Trade Up into this one takes), or null for a Common or a code this site doesn't know. */
export function rarityBelow(r: string): string | null {
  const i = (LADDER as readonly string[]).indexOf(r)
  return i > 0 ? LADDER[i - 1] : null
}
