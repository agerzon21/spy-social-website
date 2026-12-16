/**
 * Numbers for /admin?mock (dev server only: lib/adminOps loads this file only when import.meta.env.DEV, so a production
 * build leaves it out). The real counts and prices of Mon Dec 14, ~16:15 ET, last 30 days (the function's own queries, read-only).
 * The range buttons do not change it. ?mock=<anything> answers like a server without the function.
 */
import type { OwnerOps } from './adminOps'

const OPS: OwnerOps = {
 "version": "admin-hub-more-1214",
 "days": 30,
 "today": "2026-12-14",
 "from": "2026-11-15",
 "money": {
  "days": [
   {
    "day": "2026-12-01",
    "other": 2.36,
    "total": 6.73,
    "openai": 0,
    "supabase": 4.37
   },
   {
    "day": "2026-12-02",
    "other": 2.36,
    "total": 6.74,
    "openai": 0.01,
    "supabase": 4.37
   },
   {
    "day": "2026-12-03",
    "other": 2.36,
    "total": 17.19,
    "openai": 0.02,
    "supabase": 14.81
   },
   {
    "day": "2026-12-04",
    "other": 2.36,
    "total": 17.19,
    "openai": 0.021,
    "supabase": 14.81
   },
   {
    "day": "2026-12-05",
    "other": 2.36,
    "total": 17.26,
    "openai": 0.09,
    "supabase": 14.81
   },
   {
    "day": "2026-12-06",
    "other": 2.36,
    "total": 17.27,
    "openai": 0.103,
    "supabase": 14.81
   },
   {
    "day": "2026-12-07",
    "other": 2.36,
    "total": 17.22,
    "openai": 0.046,
    "supabase": 14.81
   },
   {
    "day": "2026-12-08",
    "other": 2.36,
    "total": 17.18,
    "openai": 0.008,
    "supabase": 14.81
   },
   {
    "day": "2026-12-09",
    "other": 2.36,
    "total": 6.84,
    "openai": 0.109,
    "supabase": 4.37
   },
   {
    "day": "2026-12-10",
    "other": 2.36,
    "total": 6.75,
    "openai": 0.016,
    "supabase": 4.37
   },
   {
    "day": "2026-12-11",
    "other": 2.36,
    "total": 6.8,
    "openai": 0.066,
    "supabase": 4.37
   },
   {
    "day": "2026-12-12",
    "other": 2.36,
    "total": 6.75,
    "openai": 0.02,
    "supabase": 4.37
   },
   {
    "day": "2026-12-13",
    "other": 2.36,
    "total": 6.73,
    "openai": 0,
    "supabase": 4.37
   },
   {
    "day": "2026-12-14",
    "other": 1.6,
    "total": 4.57,
    "openai": 0,
    "supabase": 2.97
   }
  ],
  "size": {
   "at": "2026-12-14T20:11:11.921497+00:00",
   "name": "Large",
   "usd_day": 3.86
  },
  "lines": [
   {
    "line": "Supabase database",
    "note": "its size each day x the price list, the rest of the month at today's size",
    "basis": "measured",
    "so_far": 115.42,
    "service": "supabase",
    "month_end": 182.26
   },
   {
    "line": "OpenAI: players",
    "note": "our own meters: translation, drawing checks, packs, the rest of the month at the same pace",
    "basis": "measured",
    "so_far": 0.51,
    "service": "openai",
    "month_end": 1.15
   },
   {
    "line": "Supabase plan",
    "note": "Pro $25 less the $10 compute credit",
    "basis": "estimate",
    "so_far": 7.02,
    "service": "supabase",
    "month_end": 15.9
   },
   {
    "line": "Vercel",
    "note": "website: one Pro seat",
    "basis": "estimate",
    "so_far": 9.35,
    "service": "vercel",
    "month_end": 21.2
   },
   {
    "line": "Expo EAS",
    "note": "app updates: Starter plan",
    "basis": "estimate",
    "so_far": 8.89,
    "service": "expo",
    "month_end": 20.14
   },
   {
    "line": "Resend",
    "note": "emails: Pro plan",
    "basis": "estimate",
    "so_far": 9.35,
    "service": "resend",
    "month_end": 21.2
   },
   {
    "line": "Apple developer",
    "note": "$99 a year, spread, renewal date not read",
    "basis": "estimate",
    "so_far": 3.86,
    "service": "stores",
    "month_end": 8.75
   },
   {
    "line": "Domains",
    "note": "about $22 a year, spread, renewal date not read",
    "basis": "estimate",
    "so_far": 0.82,
    "service": "domains",
    "month_end": 1.86
   },
   {
    "line": "OpenAI: Spybots testing",
    "note": "our own test games, Dec 2-9, stopped",
    "basis": "once",
    "so_far": 66.57,
    "service": "openai",
    "month_end": 66.57
   },
   {
    "line": "Supabase: load tests and disk",
    "note": "load-test project (deleted Dec 10), one traffic peak, disk",
    "basis": "once",
    "so_far": 17.7,
    "service": "supabase",
    "month_end": 17.7
   },
   {
    "line": "Sentry, RevenueCat, UptimeRobot, Google Play",
    "note": "free plans, Google Play was paid once",
    "basis": "free",
    "so_far": 0,
    "service": "free",
    "month_end": 0
   }
  ],
  "month": "2026-12-01",
  "today": "2026-12-14",
  "income": {
   "gross": 0,
   "sales": 0,
   "proceeds": 0
  },
  "so_far": 239.49,
  "ceiling": 300,
  "outside": [
   {
    "usd": 750,
    "line": "Creator video",
    "note": "paid, one time"
   },
   {
    "usd": 100,
    "line": "Steam app fee",
    "note": "one time, planned Dec 14, payment not confirmed here"
   }
  ],
  "month_end": 356.74,
  "prices_read": "2026-12-12",
  "days_in_month": 31
 },
 "online": {
  "all": {
   "total": {
    "now": 0,
    "games": 136,
    "night": 148,
    "people": 188,
    "dropped": 259,
    "gave_up": 605,
    "matched": 563,
    "searches": 1427,
    "wait_quit": 49,
    "wait_match": 32,
    "matched_people": 72
   },
   "by_day": {
    "2026-11-15": {
     "now": 0,
     "peak": 11,
     "games": 10,
     "night": 0,
     "people": 15,
     "dropped": 15,
     "gave_up": 19,
     "matched": 47,
     "searches": 81,
     "wait_quit": 25,
     "wait_match": 16,
     "matched_people": 11
    },
    "2026-11-16": {
     "now": 0,
     "peak": 4,
     "games": 3,
     "night": 0,
     "people": 11,
     "dropped": 4,
     "gave_up": 7,
     "matched": 12,
     "searches": 23,
     "wait_quit": 142,
     "wait_match": 21,
     "matched_people": 8
    },
    "2026-11-17": {
     "now": 0,
     "peak": 14,
     "games": 3,
     "night": 0,
     "people": 16,
     "dropped": 0,
     "gave_up": 14,
     "matched": 20,
     "searches": 34,
     "wait_quit": 73,
     "wait_match": 40,
     "matched_people": 16
    },
    "2026-11-18": {
     "now": 0,
     "peak": 4,
     "games": 8,
     "night": 0,
     "people": 6,
     "dropped": 0,
     "gave_up": 5,
     "matched": 32,
     "searches": 37,
     "wait_quit": 40,
     "wait_match": 7,
     "matched_people": 4
    },
    "2026-11-19": {
     "now": 0,
     "peak": 8,
     "games": 8,
     "night": 0,
     "people": 12,
     "dropped": 2,
     "gave_up": 25,
     "matched": 48,
     "searches": 75,
     "wait_quit": 34,
     "wait_match": 56,
     "matched_people": 12
    },
    "2026-11-20": {
     "now": 0,
     "peak": 4,
     "games": 1,
     "night": 0,
     "people": 7,
     "dropped": 0,
     "gave_up": 10,
     "matched": 4,
     "searches": 14,
     "wait_quit": 9,
     "wait_match": 39,
     "matched_people": 4
    },
    "2026-11-21": {
     "now": 0,
     "peak": 4,
     "games": 3,
     "night": 0,
     "people": 5,
     "dropped": 2,
     "gave_up": 0,
     "matched": 9,
     "searches": 11,
     "wait_quit": 44,
     "wait_match": 606,
     "matched_people": 5
    },
    "2026-11-22": {
     "now": 0,
     "peak": 4,
     "games": 1,
     "night": 0,
     "people": 7,
     "dropped": 1,
     "gave_up": 7,
     "matched": 4,
     "searches": 12,
     "wait_quit": 42,
     "wait_match": 407,
     "matched_people": 4
    },
    "2026-11-23": {
     "now": 0,
     "peak": 4,
     "games": 2,
     "night": 0,
     "people": 5,
     "dropped": 0,
     "gave_up": 7,
     "matched": 5,
     "searches": 12,
     "wait_quit": 118,
     "wait_match": 55,
     "matched_people": 4
    },
    "2026-11-24": {
     "now": 0,
     "peak": 17,
     "games": 52,
     "night": 142,
     "people": 39,
     "dropped": 88,
     "gave_up": 110,
     "matched": 221,
     "searches": 419,
     "wait_quit": 29,
     "wait_match": 42,
     "matched_people": 37
    },
    "2026-11-25": {
     "now": 0,
     "peak": 4,
     "games": 2,
     "night": 0,
     "people": 8,
     "dropped": 2,
     "gave_up": 6,
     "matched": 8,
     "searches": 16,
     "wait_quit": 80,
     "wait_match": 10,
     "matched_people": 4
    },
    "2026-11-26": {
     "now": 0,
     "peak": 5,
     "games": 1,
     "night": 0,
     "people": 7,
     "dropped": 1,
     "gave_up": 11,
     "matched": 1,
     "searches": 13,
     "wait_quit": 10,
     "wait_match": 3,
     "matched_people": 1
    },
    "2026-11-28": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 1,
     "matched": 0,
     "searches": 1,
     "wait_quit": 6,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-30": {
     "now": 0,
     "peak": 4,
     "games": 1,
     "night": 0,
     "people": 4,
     "dropped": 0,
     "gave_up": 3,
     "matched": 4,
     "searches": 7,
     "wait_quit": 7045,
     "wait_match": 8,
     "matched_people": 4
    },
    "2026-12-01": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 2,
     "dropped": 2,
     "gave_up": 2,
     "matched": 0,
     "searches": 4,
     "wait_quit": 187,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-02": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 2,
     "matched": 0,
     "searches": 2,
     "wait_quit": 12,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-03": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 5,
     "dropped": 1,
     "gave_up": 5,
     "matched": 0,
     "searches": 6,
     "wait_quit": 20,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-04": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 3,
     "matched": 0,
     "searches": 3,
     "wait_quit": 41,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-05": {
     "now": 0,
     "peak": 6,
     "games": 16,
     "night": 0,
     "people": 21,
     "dropped": 7,
     "gave_up": 46,
     "matched": 54,
     "searches": 107,
     "wait_quit": 60,
     "wait_match": 18,
     "matched_people": 18
    },
    "2026-12-06": {
     "now": 0,
     "peak": 4,
     "games": 15,
     "night": 0,
     "people": 17,
     "dropped": 4,
     "gave_up": 37,
     "matched": 57,
     "searches": 98,
     "wait_quit": 34,
     "wait_match": 20,
     "matched_people": 11
    },
    "2026-12-07": {
     "now": 0,
     "peak": 5,
     "games": 0,
     "night": 0,
     "people": 7,
     "dropped": 3,
     "gave_up": 8,
     "matched": 0,
     "searches": 11,
     "wait_quit": 124,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-08": {
     "now": 0,
     "peak": 4,
     "games": 4,
     "night": 0,
     "people": 41,
     "dropped": 34,
     "gave_up": 98,
     "matched": 13,
     "searches": 145,
     "wait_quit": 58,
     "wait_match": 59,
     "matched_people": 9
    },
    "2026-12-09": {
     "now": 0,
     "peak": 4,
     "games": 2,
     "night": 0,
     "people": 48,
     "dropped": 34,
     "gave_up": 98,
     "matched": 8,
     "searches": 140,
     "wait_quit": 46,
     "wait_match": 43,
     "matched_people": 5
    },
    "2026-12-10": {
     "now": 0,
     "peak": 4,
     "games": 3,
     "night": 0,
     "people": 36,
     "dropped": 19,
     "gave_up": 21,
     "matched": 12,
     "searches": 52,
     "wait_quit": 91,
     "wait_match": 32,
     "matched_people": 8
    },
    "2026-12-11": {
     "now": 0,
     "peak": 4,
     "games": 1,
     "night": 6,
     "people": 22,
     "dropped": 13,
     "gave_up": 29,
     "matched": 4,
     "searches": 46,
     "wait_quit": 46,
     "wait_match": 98,
     "matched_people": 4
    },
    "2026-12-12": {
     "now": 0,
     "peak": 2,
     "games": 0,
     "night": 0,
     "people": 18,
     "dropped": 15,
     "gave_up": 16,
     "matched": 0,
     "searches": 31,
     "wait_quit": 100,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-13": {
     "now": 0,
     "peak": 2,
     "games": 0,
     "night": 0,
     "people": 12,
     "dropped": 11,
     "gave_up": 14,
     "matched": 0,
     "searches": 25,
     "wait_quit": 108,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-14": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 2,
     "dropped": 1,
     "gave_up": 1,
     "matched": 0,
     "searches": 2,
     "wait_quit": 72,
     "wait_match": null,
     "matched_people": 0
    }
   },
   "by_game": {
    "either": {
     "matched": 41,
     "searches": 262
    },
    "Spy Talk": {
     "matched": 244,
     "searches": 630
    },
    "Spy Sketch": {
     "matched": 278,
     "searches": 535
    }
   },
   "by_hour": {
    "0": 21,
    "1": 82,
    "2": 53,
    "3": 49,
    "4": 19,
    "5": 17,
    "6": 14,
    "7": 83,
    "8": 36,
    "9": 36,
    "10": 48,
    "11": 64,
    "12": 39,
    "13": 52,
    "14": 37,
    "15": 80,
    "16": 57,
    "17": 54,
    "18": 47,
    "19": 32,
    "20": 348,
    "21": 99,
    "22": 43,
    "23": 17
   },
   "code_claims": 9,
   "code_intercepts": 27
  },
  "real": {
   "total": {
    "now": 0,
    "games": 56,
    "night": 123,
    "people": 152,
    "dropped": 202,
    "gave_up": 365,
    "matched": 213,
    "searches": 780,
    "wait_quit": 54,
    "wait_match": 44,
    "matched_people": 39
   },
   "by_day": {
    "2026-11-15": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 1,
     "matched": 0,
     "searches": 1,
     "wait_quit": 7,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-22": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 3,
     "dropped": 0,
     "gave_up": 4,
     "matched": 0,
     "searches": 4,
     "wait_quit": 27,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-23": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 1,
     "matched": 0,
     "searches": 1,
     "wait_quit": 8,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-24": {
     "now": 0,
     "peak": 17,
     "games": 52,
     "night": 120,
     "people": 37,
     "dropped": 70,
     "gave_up": 95,
     "matched": 209,
     "searches": 374,
     "wait_quit": 33,
     "wait_match": 44,
     "matched_people": 35
    },
    "2026-11-25": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 4,
     "dropped": 2,
     "gave_up": 6,
     "matched": 0,
     "searches": 8,
     "wait_quit": 80,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-26": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 2,
     "dropped": 1,
     "gave_up": 2,
     "matched": 0,
     "searches": 3,
     "wait_quit": 47,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-11-28": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 1,
     "matched": 0,
     "searches": 1,
     "wait_quit": 6,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-01": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 2,
     "gave_up": 1,
     "matched": 0,
     "searches": 3,
     "wait_quit": 152,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-04": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 3,
     "matched": 0,
     "searches": 3,
     "wait_quit": 41,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-05": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 2,
     "dropped": 1,
     "gave_up": 1,
     "matched": 0,
     "searches": 2,
     "wait_quit": 221,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-06": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 1,
     "dropped": 0,
     "gave_up": 2,
     "matched": 0,
     "searches": 2,
     "wait_quit": 46,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-08": {
     "now": 0,
     "peak": 3,
     "games": 1,
     "night": 0,
     "people": 33,
     "dropped": 34,
     "gave_up": 95,
     "matched": 1,
     "searches": 130,
     "wait_quit": 58,
     "wait_match": 166,
     "matched_people": 1
    },
    "2026-12-09": {
     "now": 0,
     "peak": 2,
     "games": 2,
     "night": 0,
     "people": 44,
     "dropped": 34,
     "gave_up": 86,
     "matched": 2,
     "searches": 122,
     "wait_quit": 46,
     "wait_match": 54,
     "matched_people": 2
    },
    "2026-12-10": {
     "now": 0,
     "peak": 2,
     "games": 0,
     "night": 0,
     "people": 26,
     "dropped": 19,
     "gave_up": 17,
     "matched": 0,
     "searches": 36,
     "wait_quit": 100,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-11": {
     "now": 0,
     "peak": 2,
     "games": 1,
     "night": 3,
     "people": 19,
     "dropped": 12,
     "gave_up": 20,
     "matched": 1,
     "searches": 33,
     "wait_quit": 76,
     "wait_match": 1984,
     "matched_people": 1
    },
    "2026-12-12": {
     "now": 0,
     "peak": 2,
     "games": 0,
     "night": 0,
     "people": 17,
     "dropped": 15,
     "gave_up": 15,
     "matched": 0,
     "searches": 30,
     "wait_quit": 101,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-13": {
     "now": 0,
     "peak": 2,
     "games": 0,
     "night": 0,
     "people": 12,
     "dropped": 11,
     "gave_up": 14,
     "matched": 0,
     "searches": 25,
     "wait_quit": 108,
     "wait_match": null,
     "matched_people": 0
    },
    "2026-12-14": {
     "now": 0,
     "peak": 1,
     "games": 0,
     "night": 0,
     "people": 2,
     "dropped": 1,
     "gave_up": 1,
     "matched": 0,
     "searches": 2,
     "wait_quit": 72,
     "wait_match": null,
     "matched_people": 0
    }
   },
   "by_game": {
    "either": {
     "matched": 27,
     "searches": 229
    },
    "Spy Talk": {
     "matched": 70,
     "searches": 240
    },
    "Spy Sketch": {
     "matched": 116,
     "searches": 311
    }
   },
   "by_hour": {
    "0": 5,
    "1": 19,
    "2": 30,
    "3": 4,
    "4": 5,
    "5": 15,
    "6": 4,
    "7": 20,
    "8": 6,
    "9": 23,
    "10": 26,
    "11": 5,
    "12": 27,
    "13": 34,
    "14": 17,
    "15": 27,
    "16": 39,
    "17": 41,
    "18": 4,
    "19": 29,
    "20": 300,
    "21": 79,
    "22": 9,
    "23": 12
   },
   "code_claims": 9,
   "code_intercepts": 27
  },
  "first": "2026-11-14"
 },
 "safety": {
  "cases": {
   "open": 0,
   "child": 0,
   "closed": 37,
   "opened": 37,
   "urgent": 0,
   "overdue": 0,
   "actioned": 1,
   "all_time": 83,
   "oldest_open": null,
   "median_hours": 21.2
  },
  "holds": {
   "night": 0,
   "integrity": 0,
   "night_ever": 0,
   "integrity_ever": 0
  },
  "alerts": [
   {
    "n": 7,
    "code": "CSEA",
    "last": "2026-12-10T15:30:00.397591+00:00",
    "open": 0,
    "level": "P1"
   },
   {
    "n": 5,
    "code": "BOOKS",
    "last": "2026-12-01T06:41:02.80237+00:00",
    "open": 0,
    "level": "P1"
   },
   {
    "n": 2,
    "code": "A0",
    "last": "2026-12-04T16:58:00.252469+00:00",
    "open": 0,
    "level": "P1"
   },
   {
    "n": 64,
    "code": "launch_watch",
    "last": "2026-12-10T16:15:07.88395+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 15,
    "code": "CRON",
    "last": "2026-12-04T16:53:00.224265+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 9,
    "code": "CREATOR",
    "last": "2026-12-03T15:50:34.264015+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 6,
    "code": "LOAD",
    "last": "2026-12-08T00:21:42.509741+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 4,
    "code": "A4",
    "last": "2026-12-04T16:55:00.256566+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 4,
    "code": "flag_flip",
    "last": "2026-12-08T14:09:17.771482+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 1,
    "code": "auth",
    "last": "2026-11-18T05:17:00.317408+00:00",
    "open": 0,
    "level": "P2"
   },
   {
    "n": 18,
    "code": "digest",
    "last": "2026-12-14T14:00:00.771469+00:00",
    "open": 0,
    "level": "P3"
   },
   {
    "n": 6,
    "code": "D16",
    "last": "2026-12-14T06:11:04.423593+00:00",
    "open": 0,
    "level": "P3"
   }
  ],
  "by_day": {
   "2026-11-15": {
    "cases": 3,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 152
   },
   "2026-11-16": {
    "cases": 0,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 307
   },
   "2026-11-17": {
    "cases": 0,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 64
   },
   "2026-11-18": {
    "cases": 0,
    "alerts": 13,
    "flagged": 0,
    "reports": 0,
    "drawings": 177
   },
   "2026-11-19": {
    "cases": 3,
    "alerts": 1,
    "flagged": 0,
    "reports": 3,
    "drawings": 423
   },
   "2026-11-20": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 7
   },
   "2026-11-21": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-22": {
    "cases": 0,
    "alerts": 3,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-24": {
    "cases": 0,
    "alerts": 6,
    "flagged": 0,
    "reports": 0,
    "drawings": 254
   },
   "2026-11-25": {
    "cases": 0,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 20
   },
   "2026-11-26": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-27": {
    "cases": 0,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-28": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-29": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-11-30": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 15
   },
   "2026-12-01": {
    "cases": 0,
    "alerts": 2,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-12-02": {
    "cases": 0,
    "alerts": 0,
    "flagged": 0,
    "reports": 0,
    "drawings": 6
   },
   "2026-12-03": {
    "cases": 0,
    "alerts": 3,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-12-04": {
    "cases": 0,
    "alerts": 4,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-12-05": {
    "cases": 5,
    "alerts": 5,
    "flagged": 0,
    "reports": 5,
    "drawings": 11
   },
   "2026-12-06": {
    "cases": 4,
    "alerts": 5,
    "flagged": 0,
    "reports": 5,
    "drawings": 103
   },
   "2026-12-07": {
    "cases": 0,
    "alerts": 14,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-12-08": {
    "cases": 0,
    "alerts": 16,
    "flagged": 0,
    "reports": 0,
    "drawings": 30
   },
   "2026-12-09": {
    "cases": 20,
    "alerts": 22,
    "flagged": 0,
    "reports": 0,
    "drawings": 203
   },
   "2026-12-10": {
    "cases": 2,
    "alerts": 24,
    "flagged": 1,
    "reports": 1,
    "drawings": 327
   },
   "2026-12-11": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 265
   },
   "2026-12-12": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 199
   },
   "2026-12-13": {
    "cases": 0,
    "alerts": 1,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   },
   "2026-12-14": {
    "cases": 0,
    "alerts": 4,
    "flagged": 0,
    "reports": 0,
    "drawings": 0
   }
  },
  "reports": {
   "all_time": 56,
   "in_range": 14
  },
  "waiting": {
   "party_flags": 0,
   "trade_flags": 0,
   "pack_reports": 0,
   "social_flags": 0,
   "problem_reports": 1,
   "review_requests": 0,
   "auto_suspensions": 0
  },
  "drawings": {
   "ai": 484,
   "free": 2079,
   "failed": 0,
   "queued": 0,
   "strike": 1,
   "checked": 2563,
   "serious": 0,
   "skipped": 0,
   "overturned": 0,
   "taken_down": 1,
   "median_secs": 0.7,
   "oldest_queued": null
  },
  "case_types": {
   "spam": 8,
   "other": 1,
   "drawing": 25,
   "self_harm": 1,
   "name_avatar": 1,
   "personal_info": 1
  },
  "alerts_open": 0,
  "sanctions_on": {
   "public_suspend": 1
  }
 },
 "funnel": {
  "all": {
   "total": {
    "taps": 0,
    "views": 76,
    "app_ok": 2,
    "people": 51,
    "starts": 3,
    "cancels": 2,
    "no_store": 4
   },
   "active": 2427,
   "bought": 0,
   "by_day": {
    "2026-11-18": {
     "taps": 0,
     "views": 4,
     "app_ok": 1,
     "people": 2,
     "starts": 1,
     "cancels": 0,
     "no_store": 0
    },
    "2026-11-20": {
     "taps": 0,
     "views": 3,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-11-24": {
     "taps": 0,
     "views": 21,
     "app_ok": 1,
     "people": 15,
     "starts": 2,
     "cancels": 2,
     "no_store": 0
    },
    "2026-12-06": {
     "taps": 0,
     "views": 4,
     "app_ok": 0,
     "people": 3,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-07": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-08": {
     "taps": 0,
     "views": 12,
     "app_ok": 0,
     "people": 10,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-09": {
     "taps": 0,
     "views": 13,
     "app_ok": 0,
     "people": 9,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-10": {
     "taps": 0,
     "views": 7,
     "app_ok": 0,
     "people": 4,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-11": {
     "taps": 0,
     "views": 7,
     "app_ok": 0,
     "people": 4,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-12": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    },
    "2026-12-13": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    }
   },
   "by_source": {
    "unknown": {
     "taps": 0,
     "views": 0,
     "app_ok": 0,
     "people": 0,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    },
    "translate": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "vault_tab": {
     "taps": 0,
     "views": 23,
     "app_ok": 0,
     "people": 17,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    },
    "deep_stats": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "custom_pack": {
     "taps": 0,
     "views": 4,
     "app_ok": 0,
     "people": 3,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "account_card": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "not_recorded": {
     "taps": 0,
     "views": 32,
     "app_ok": 2,
     "people": 20,
     "starts": 3,
     "cancels": 2,
     "no_store": 0
    },
    "party_invite": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "practice_tab": {
     "taps": 0,
     "views": 8,
     "app_ok": 0,
     "people": 7,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "locker_border": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "tutorial_end_line": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "tutorial_end_practice": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    }
   }
  },
  "real": {
   "total": {
    "taps": 0,
    "views": 54,
    "app_ok": 2,
    "people": 40,
    "starts": 3,
    "cancels": 2,
    "no_store": 2
   },
   "active": 508,
   "bought": 0,
   "by_day": {
    "2026-11-18": {
     "taps": 0,
     "views": 1,
     "app_ok": 1,
     "people": 1,
     "starts": 1,
     "cancels": 0,
     "no_store": 0
    },
    "2026-11-24": {
     "taps": 0,
     "views": 18,
     "app_ok": 1,
     "people": 13,
     "starts": 2,
     "cancels": 2,
     "no_store": 0
    },
    "2026-12-08": {
     "taps": 0,
     "views": 12,
     "app_ok": 0,
     "people": 10,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-09": {
     "taps": 0,
     "views": 13,
     "app_ok": 0,
     "people": 9,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-10": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-11": {
     "taps": 0,
     "views": 5,
     "app_ok": 0,
     "people": 3,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-12": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "2026-12-13": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    }
   },
   "by_source": {
    "unknown": {
     "taps": 0,
     "views": 0,
     "app_ok": 0,
     "people": 0,
     "starts": 0,
     "cancels": 0,
     "no_store": 2
    },
    "translate": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "vault_tab": {
     "taps": 0,
     "views": 16,
     "app_ok": 0,
     "people": 13,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "deep_stats": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "custom_pack": {
     "taps": 0,
     "views": 4,
     "app_ok": 0,
     "people": 3,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "account_card": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "not_recorded": {
     "taps": 0,
     "views": 19,
     "app_ok": 2,
     "people": 14,
     "starts": 3,
     "cancels": 2,
     "no_store": 0
    },
    "party_invite": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "practice_tab": {
     "taps": 0,
     "views": 7,
     "app_ok": 0,
     "people": 6,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "locker_border": {
     "taps": 0,
     "views": 2,
     "app_ok": 0,
     "people": 2,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    },
    "tutorial_end_line": {
     "taps": 0,
     "views": 1,
     "app_ok": 0,
     "people": 1,
     "starts": 0,
     "cancels": 0,
     "no_store": 0
    }
   }
  }
 },
 "ms": 106
}

export const mockOps = (): OwnerOps => OPS
