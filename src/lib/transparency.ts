// The transparency page's published facts (src/pages/Transparency.tsx): the incidents and the rule changes, as the app
// server publishes them (app repo: economy_incidents, Economy Integrity E0 / E1). An incident here is word for word the
// database's row once it's published there, and never changes after (the database refuses to). Add a new one the day
// it's published in the Owner Console.

import { ECONOMY_VALUES_L_DAY, GN_TIERS4_1120_DAY, INTERCEPTS_IN_TRADES_DAY, LIVE, RESET_DONE, RESET_DONE_DAY } from './legalRelease'

export type PublishedIncident = {
  id: string
  kind: 'reset' | 'bug' | 'outage'
  title: string
  /** The day it was published (UTC), in words. */
  published: string
  summary: string
  /** How each player's amount is worked out, as published. */
  rule: string
}

/**
 * I-1, the launch reset's Intel (app server 20261201950000, Window W): shown once LIVE.launchResetIncident is on (the
 * day WI runs; set `published` to that day).
 */
const I1: PublishedIncident = {
  id: 'I-1',
  kind: 'reset',
  title: 'Pre-launch Intercept Intel',
  published: 'December 4, 2026', // THU-SITE-TEXT-1202: the row's published_at day (UTC); summary and rule below = the row word for word (check on Thursday)
  summary:
    'Before launch, every Intercept opened while SpySocial was being tested was wiped, together with the copies it gave. The Intel those pre-launch copies were shredded for goes with them, and the Intel spent before launch on items the wipe took back is refunded. Intel from games, daily claims and streaks stays.',
  rule: 'Per account, from its Intel rows before the wipe: Intel spent on items and requisitions comes back; Intel made by shredding pre-launch copies is taken back, never below 0.',
}

/**
 * I-2, Test-phase Intel (app server 20261109110058_test_phase_intel, published 2026-11-09; the sweep 20261109122429):
 * word for word the economy_incidents row (title, summary, rule_text). Shown while LIVE.coverage1110 is on.
 * The row's rule says "50,000 Intel, once" and can't change (published incidents are frozen); the testers' amount was raised
 * to 100,000 by 20261225220000_test_phase_grant_100k (live 20261111040944, Nov 11 04:09 UTC = Nov 10 ET), so the rule here
 * says 100,000 and when it was raised (every tester already given 50,000 got the other 50,000 under the same incident).
 * The grant window was extended from 01:30 to 03:00 UTC by 20261229800000_beta2_window_10pm (live 20261110185621, Nov 10 18:56 UTC),
 * so the rule here says 03:00 UTC and when it was extended.
 */
const I2: PublishedIncident = {
  id: 'I-2',
  kind: 'reset',
  title: 'Test-phase Intel',
  published: 'November 9, 2026',
  summary:
    'While SpySocial is being tested, Intel is given to the developer\'s accounts and to every tester who signs in to a test version before November 13, so the Black Market and trades can be tried for real. All of it is taken back at the pre-launch reset: nobody keeps any of it, and nothing it paid for stays.',
  rule: "Each tester account that signs in to a 2.2 test version before 2026-11-13 03:00 UTC (published as 01:30 UTC; extended on November 10, 2026, to 10 PM Eastern on November 12): 100,000 Intel, once (published as 50,000; raised to 100,000 on November 10, 2026, when item values went up, and testers already given 50,000 got the other 50,000). The developer's accounts: what the owner sets. At the launch reset each account gives back what it was given, never below 0, after the Black Market's and trades' undo; test accounts' Black Market and trade Intel since this incident is undone too.",
}

/**
 * I-3, Beta Black Market sales undone (app server market_beta_players_unwind, WP Mon Nov 16; published 2026-11-16 14:00:21
 * UTC): word for word the economy_incidents row (title, summary, rule_text). Shown always (published). THU-SITE-TEXT-1202: the
 * summary stays the published row word for word after the reset too (frozen in the database).
 */
const I3: PublishedIncident = {
  id: 'I-3',
  kind: 'reset',
  title: 'Beta Black Market sales undone',
  published: 'November 16, 2026',
  summary:
    'While SpySocial was being tested, every adult tester could buy and sell on the Black Market, on the understanding that it would all be reset before launch. Every one of those sales was undone: buyers got back everything they paid, sellers gave back what they received, and items went back to their sellers or were wiped with the pre-launch reset. No Intel was earned or lost through them.',
  rule: 'Per account: the sum of its Black Market Intel rows is reversed, so its wallet stands as if it had never used the market; never below 0. What a wallet could not pay at once is taken after the pre-launch refunds.',
}

/**
 * B1's incident "Launch fresh start" (app server 20261201958100_prelaunch_intel_zero, D1 zero; its id is the next
 * economy_incident_no, so I-4 if nothing else was published first): word for word the economy_incidents row. Shown with I-1
 * (LIVE.launchResetIncident). THU-SITE-TEXT-1202: on Thursday set id and published from the row; drop it if B1 wrote no row.
 */
const LAUNCH_FRESH_START: PublishedIncident = {
  id: 'I-4',
  kind: 'reset',
  title: 'Launch fresh start',
  published: 'December 4, 2026',
  summary:
    'Right before launch, every account\'s Intel was set to 0, so that testers and new players start launch day equal. This includes the Intel earned by playing while SpySocial was being tested (games, daily rewards and streaks). Streaks start again from day 0, and streak milestones can be earned again. Intel was never sold.',
  rule: 'Per account: one reset row takes its Intel to 0 (never below); the streak goes back to day 0 (the best streak is kept); streak milestone claims are archived; unclaimed daily rewards from before launch pay no Intel.',
}

/** Newest first. */
export const PUBLISHED_INCIDENTS: PublishedIncident[] = [
  ...(LIVE.launchResetIncident ? [LAUNCH_FRESH_START, I1] : []),
  I3,
  ...(LIVE.coverage1110 ? [I2] : []),
]

/**
 * Uniques rarer (owner 2026-10-30; app server 20261202450000_unique_rarity): shown once LIVE.uniquesRarer is on (set
 * `day` to the day the server file is applied). Before launch: no Unique made under the old odds survives the reset.
 */
const UNIQUES_RARER: { day: string; what: string; from: string; to: string }[] = [
  { day: 'October 31, 2026', what: "a Top Secret Intercept's chance of a Unique", from: '0.1%', to: 'none' },
  { day: 'October 31, 2026', what: "a Top Secret Intercept's chance of a Legendary", from: '4%', to: '3%' },
  { day: 'October 31, 2026', what: "a Top Secret Intercept's chance of a Mythic", from: '16.9%', to: '18%' },
  { day: 'October 31, 2026', what: "an Enigma Intercept's chance of a Unique", from: '1%', to: '0.5%' },
  { day: 'October 31, 2026', what: "an Enigma Intercept's chance of a Legendary", from: '15.5%', to: '10%' },
  { day: 'October 31, 2026', what: "an Enigma Intercept's chance of a Mythic", from: '18.5%', to: '24.5%' },
  { day: 'October 31, 2026', what: 'the spare Legendaries a trade-up into a Unique takes', from: '5', to: '10' },
]

/**
 * Gifted copies tradable at once (owner 2026-11-01; app server 20261101213455_market_rules_1101, switch
 * app_config.economy.gift_copies_tradable): always shown; GIFTS_BOUND_DEC7 below is the reverse change.
 */
const GIFTS_TRADABLE: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 1, 2026', what: 'when items we give as gifts, items from a code and the Beta set can be traded', from: 'after 3 real games (gifts: never)', to: 'at once' },
]

/**
 * The test phase's end (owner 2026-11-06, "tethered to that account", and 2026-11-08, gift-rules-1108; WG, December 7, 2026,
 * website U0; app server 20261222100000_gift_rules_1108, Window W step WR): what we or our staff give (a Developer's Pick
 * included) and what comes from a code stays with the account, opened or not, with what is traded up from it; Intel we add
 * (a bug refund to one player, an outage make-good) is no longer locked. The Beta set trades at once, as since November 1:
 * no row. Shown once LIVE.giftsTradable is off, with the line above kept as history.
 */
const GIFTS_BOUND_DEC7: { day: string; what: string; from: string; to: string }[] = [
  // stale-help-1118: no Developer's Pick once LIVE.gnRewardsRules is on (row 83 ends the developer's bonus title).
  { day: 'November 26, 2026', what: `when items we or our staff give${LIVE.gnRewardsRules ? '' : " (a Developer's Pick included)"} and items from a code can be traded (opened or not, with what comes out of them)`, from: 'at once', to: `never: they stay with the account (for new gifts and codes from this day; ${RESET_DONE ? 'copies from before it could be traded until the pre-launch reset, which removed them' : 'copies from before it can still be traded until the pre-launch reset, which removes them'})` },
  { day: 'November 26, 2026', what: 'when Intel we add ourselves (a bug refund to one player, an outage make-good) can be traded', from: 'never: it was locked', to: 'like any other Intel' },
]

/**
 * Trading's gates (owner 2026-11-02; app server app_config.trading.min_friend_days 0 and 20261102002603
 * trade_games_not_level): shown while LIVE.tradeGatesNov2 is on. When a gate changes again, add the change with its
 * own day instead of removing these.
 */
const TRADE_GATES_NOV2: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 2, 2026', what: 'how long two players must be friends before they can trade (friends can trade right away; under-18s still only with friends added in person by Friend Code)', from: '3 days', to: 'right away' },
  { day: 'November 2, 2026', what: 'how old an account must be to trade or use the Black Market', from: '14 days', to: '7 days' },
  { day: 'November 2, 2026', what: 'the play needed to trade or use the Black Market', from: 'level 20', to: '3 counted games' },
]

/**
 * No trade volume limits (owner 2026-11-02; app server app_config.trading, 20261207640000): shown while
 * LIVE.tradeNoLimits is on.
 */
const TRADE_NO_LIMITS: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 2, 2026', what: 'how many trades a player can make in a day (players under 18 still trade only with friends added in person by Friend Code)', from: '5 (players under 18: 3)', to: 'no limit' },
  { day: 'November 2, 2026', what: 'how many items and how much Intel a player can receive by trade in a week', from: 'a weekly limit', to: 'no limit' },
]

/**
 * Unopened Intercepts in friend trades (the app update that offers it; the server's trade_set_intercepts has been live since
 * November 1, with no app calling it): shown while LIVE.interceptsInTrades is on.
 */
const INTERCEPTS_IN_TRADES: { day: string; what: string; from: string; to: string }[] = [
  { day: INTERCEPTS_IN_TRADES_DAY, what: 'whether adults can trade unopened Intercepts with friends (players under 18: never; each counts as one item, and stays sealed through the 7-day protection)', from: 'no', to: 'yes' },
]

/**
 * Unopened Intercepts on the Black Market (owner 2026-11-01; app server 20261101233357_intercepts_market, live
 * 23:33 UTC, i.e. November 1 in New York): shown while LIVE.interceptsMarket is on.
 */
const INTERCEPTS_MARKET: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 1, 2026', what: 'whether adults can buy and sell unopened Intercepts on the Black Market, for Intel only (players under 18: never; minimum prices from the lowest tier to the highest: 8, 15, 50, 113 and 168 Intel)', from: 'no', to: 'yes' },
]

/**
 * What keeps a game from counting toward trading's 3 counted games (decided Nov 3, To-Do code T7, vetoable; app server
 * decided_t7_1103, live 20261103175037): shown while LIVE.audit1103b is on. If he reverses it, add the reverse change with its own day.
 */
const COUNTED_GAMES_NOV3: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 3, 2026', what: 'which other players keep a game from counting toward the 3 counted games needed to trade or use the Black Market', from: 'another account on the same phone or the same sign-up network', to: 'another account on the same phone only' },
]

/**
 * Decided Nov 3, vetoable (To-Do codes T5 and T8; app server decided3_t5_1103, decided3_t8_1103, streak_began_1103): shown while LIVE.audit1103b is on.
 * If one is reversed, add the reverse change with its own day.
 */
const ECONOMY_NOV3: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 3, 2026', what: 'how much Intel one trade between adults can carry', from: '10,000', to: '1,000,000' },
  { day: 'November 3, 2026', what: 'whether a first copy someone bought or got in a trade can be shredded or traded up', from: 'never', to: 'yes, when the player holds another copy of that item' },
  { day: 'November 3, 2026', what: 'which day counts for a streak when a game begins before the daily reset and ends after it', from: 'the day it ended', to: 'the day it began, when that keeps the streak going' },
]

/**
 * The test phase (owner Nov 4 and Nov 6; app server trade_test_phase, trade_intel_test_phase): until the pre-launch reset (owner Nov 26: "cutoff at reset"; was December 7).
 * WT's incident gets its own entry the day it's published. When the phase ends, add the reverse changes with their day.
 */
const TESTED = RESET_DONE ? 'was' : 'is'
const TEST_PHASE_NOV: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 6, 2026', what: `whether adults can trade Intel while SpySocial ${TESTED} being tested (every amount traded goes back at the pre-launch reset)`, from: 'only from the launch', to: 'yes, until the pre-launch reset' },
  { day: 'November 4, 2026', what: `the account-age, counted-games, new-device and sign-in-change rules for trades and the Black Market while SpySocial ${TESTED} being tested`, from: 'on', to: 'off, until the pre-launch reset' },
]

/**
 * site-stale-1204: the test phase's end, the reverse changes of TEST_PHASE_NOV (app server, checked live Dec 4 after the
 * reset: _trade_test_phase() false, get_mint_chain() 'main', trading min_account_days 7 and min_games 3). Shown with RESET_DONE.
 */
const TEST_PHASE_END: { day: string; what: string; from: string; to: string }[] = [
  { day: RESET_DONE_DAY, what: 'whether adults can trade Intel', from: 'yes, until the pre-launch reset (test Intel, taken back at the reset)', to: 'yes' },
  { day: RESET_DONE_DAY, what: 'the account-age, counted-games, new-device and sign-in-change rules for trades and the Black Market', from: 'off, while SpySocial was being tested', to: 'on' },
]

/** The owner's economy calls of Nov 6 (app server market_own_lock, market_min_fee). */
const MARKET_NOV6: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 6, 2026', what: 'the fee on a Black Market sale under 50 Intel', from: 'none', to: '1 Intel' },
  { day: 'November 6, 2026', what: 'what closes open Black Market offers and listings', from: 'a trading pause we set, or a change of email we make', to: 'also your own lock, the pause after a reversal, a new device or a change of sign-in, a ban, a suspension and a fair-play hold' },
]

/**
 * Item values up, ladder L (owner 2026-11-09; app server 20261225200000_economy_values, live 20261111040938 = Nov 10 ET):
 * shown while LIVE.economyValuesL is on.
 * The November 1 row's Intercept minimums stay as history; the new ones are in this row.
 */
const ECONOMY_VALUES_L: { day: string; what: string; from: string; to: string }[] = [
  { day: ECONOMY_VALUES_L_DAY, what: 'what an item shreds for, which is also its lowest Black Market price (Common, Uncommon, Rare, Epic, Mythic, Legendary; a Unique\'s lowest price is its Legendary\'s)', from: '5, 15, 40, 100, 250 and 600 Intel', to: '40, 100, 250, 650, 1,800 and 5,000 Intel' },
  { day: ECONOMY_VALUES_L_DAY, what: 'the lowest Black Market price of an unopened Intercept, from the lowest tier to the highest (what its items shred for, on average)', from: '8, 15, 50, 113 and 168 Intel', to: '63, 107, 340, 799 and 1,248 Intel' },
]

/**
 * Game Night's four tiers (gn-tiers4-1120; app server 20261231999719_gn_tiers4_1120): shown once LIVE.gnTiers4_1120 is on, dated
 * its apply day. Rarity odds are the server's (crate_rarities, the app shows the same).
 */
const GN_TIERS4: { day: string; what: string; from: string; to: string }[] = [
  { day: 'November 22, 2026', what: "a Game Night Tier 4 Intercept's chances (Epic, Mythic, Legendary, Unique)", from: 'Epic 58.8%, Mythic 32%, Legendary 7.5%, Unique 1.7%', to: 'Epic 57.5%, Mythic 32%, Legendary 10%, Unique 0.5%' },
  { day: GN_TIERS4_1120_DAY, what: 'the price of a Game Night Tier 3 Intercept', from: '10,000 Game Night Intel', to: '1,600 Game Night Intel' },
  { day: GN_TIERS4_1120_DAY, what: "a Game Night Tier 3 Intercept's chances (Rare, Epic, Mythic, Legendary, Unique)", from: 'Epic 65.7%, Mythic 28.8%, Legendary 5%, Unique 0.5%', to: 'Rare 45%, Epic 33%, Mythic 17.7%, Legendary 4.3%, no Unique' },
  { day: GN_TIERS4_1120_DAY, what: 'a Game Night Tier 4 Intercept (the old Tier 3 contents; the Unique is only here)', from: 'none', to: '3,200 Game Night Intel: Epic 58.8%, Mythic 32%, Legendary 7.5%, Unique 1.7%' },
  { day: GN_TIERS4_1120_DAY, what: 'what a spare After Hours item shreds for, however you got it (Common, Uncommon, Rare, Epic, Mythic, Legendary; a Unique never)', from: 'Intel: 40, 100, 250, 650, 1,800 and 5,000', to: 'Game Night Intel: the same 40, 100, 250, 650, 1,800 and 5,000' },
  { day: GN_TIERS4_1120_DAY, what: 'what a Game Night game pays in Game Night Intel', from: '500 for a win, 200 for a loss, 0 with no winner', to: '500 for a win in which you took at least half of your own turns; 0 for a loss, with no winner, or after sitting out the win' },
]

/** Earn-rate, price and odds changes, newest first: the day, what changed, from and to. */
export const RULE_CHANGES: { day: string; what: string; from: string; to: string }[] = [
  ...(RESET_DONE ? TEST_PHASE_END : []),
  ...(LIVE.gnTiers4_1120 ? GN_TIERS4 : []),
  ...(LIVE.giftsTradable ? [] : GIFTS_BOUND_DEC7),
  ...(LIVE.economyValuesL ? ECONOMY_VALUES_L : []),
  ...(LIVE.interceptsInTrades ? INTERCEPTS_IN_TRADES : []),
  ...MARKET_NOV6,
  ...TEST_PHASE_NOV,
  ...(LIVE.audit1103b ? ECONOMY_NOV3 : []),
  ...(LIVE.audit1103b ? COUNTED_GAMES_NOV3 : []),
  ...(LIVE.tradeNoLimits ? TRADE_NO_LIMITS : []),
  ...(LIVE.tradeGatesNov2 ? TRADE_GATES_NOV2 : []),
  ...(LIVE.interceptsMarket ? INTERCEPTS_MARKET : []),
  ...GIFTS_TRADABLE,
  ...(LIVE.uniquesRarer ? UNIQUES_RARER : []),
]
