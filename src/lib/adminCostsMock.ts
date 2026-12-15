/**
 * Numbers for /admin?mock (dev server only: lib/adminCosts loads this file only when import.meta.env.DEV, so a production
 * build leaves it out). The answer of public.owner_stats_costs on a local copy filled with live's cost readings of
 * Mon Dec 14 ~21:50 ET (part 3 kit applied there, not on live). ?mock=<anything> answers like a server without it.
 */
import type { OwnerCosts } from './adminCosts'

const COSTS: OwnerCosts = {
 "ms": 13,
 "kept": {
  "days": 43,
  "last": "2026-12-13",
  "first": "2026-11-01",
  "external": false,
  "provider_last": null
 },
 "size": {
  "at": "2026-12-15T00:11:10.655826+00:00",
  "name": "Large",
  "usd_day": 3.86
 },
 "trim": [
  {
   "usd": 101.45,
   "note": "Only while the peak stays at 15 players or fewer (SMALL-GATES); after Medium.",
   "what": "Database down to Small"
  },
  {
   "usd": 53.78,
   "note": "Medium holds today's players with the pool profile (MEDIUM-FIT-1210); bigger only for an event night.",
   "what": "Database down to Medium"
  },
  {
   "usd": 21.2,
   "note": "Only while mail stays under the free limit (100 a day); sign-in codes depend on it.",
   "what": "Resend Pro to free"
  },
  {
   "usd": 20.14,
   "note": "Only while fewer than about 700 phones install in 30 days (re-read Jan 4-7).",
   "what": "Expo Starter to free"
  }
 ],
 "lines": [
  {
   "how": "plan",
   "key": "supabase_plan",
   "kind": "fixed",
   "note": "Pro $25 less the $10 compute credit",
   "label": "Supabase Pro plan",
   "service": "Supabase",
   "by_month": {
    "2026-11-01": {
     "usd": 15.9,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 7.13,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 15.9
  },
  {
   "how": "plan",
   "key": "vercel_seat",
   "kind": "fixed",
   "note": "website; start date not read",
   "label": "Vercel Pro seat",
   "service": "Vercel",
   "by_month": {
    "2026-11-01": {
     "usd": 21.2,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 9.51,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 21.2
  },
  {
   "how": "plan",
   "key": "expo_plan",
   "kind": "fixed",
   "note": "app updates; start date not read",
   "label": "Expo EAS Starter",
   "service": "Expo",
   "by_month": {
    "2026-11-01": {
     "usd": 20.14,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 9.04,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 20.14
  },
  {
   "how": "plan",
   "key": "resend_plan",
   "kind": "fixed",
   "note": "emails; Pro from early December",
   "label": "Resend Pro",
   "service": "Resend",
   "by_month": {
    "2026-12-01": {
     "usd": 9.51,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 21.2
  },
  {
   "how": "plan",
   "key": "apple_program",
   "kind": "fixed",
   "note": "$99 a year, spread; renewal date not read",
   "label": "Apple developer program",
   "service": "Apple",
   "by_month": {
    "2026-11-01": {
     "usd": 8.75,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 3.93,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 8.75
  },
  {
   "how": "plan",
   "key": "domains",
   "kind": "fixed",
   "note": "about $22 a year, spread; renewal date not read",
   "label": "Domains",
   "service": "Domains",
   "by_month": {
    "2026-11-01": {
     "usd": 1.86,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 0.83,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 1.86
  },
  {
   "how": "measured",
   "key": "supabase_compute",
   "kind": "variable",
   "note": "its size each day x the price list",
   "label": "Supabase database size",
   "service": "Supabase",
   "by_month": {
    "2026-11-01": {
     "usd": 115.78,
     "note": null,
     "basis": "mixed"
    },
    "2026-12-01": {
     "usd": 116.31,
     "note": null,
     "basis": "measured"
    }
   },
   "usd_month": null
  },
  {
   "how": "measured",
   "key": "supabase_usage",
   "kind": "variable",
   "note": "traffic, disk, logs; the Spend Cap refuses use over the plan instead of billing it",
   "label": "Supabase use over the plan",
   "service": "Supabase",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "supabase_extra",
   "kind": "variable",
   "note": "load tests, a traffic peak, an extra project",
   "label": "Supabase one-off use",
   "service": "Supabase",
   "by_month": {
    "2026-12-01": {
     "usd": 17.7,
     "note": "Dec 10 invoice: load-test project 6.2 + one traffic peak 10.0 + disk 0.5, plus 6% tax",
     "basis": "notes"
    }
   },
   "usd_month": null
  },
  {
   "how": "measured",
   "key": "openai_translation",
   "kind": "variable",
   "note": "chat translation",
   "label": "OpenAI: translation",
   "service": "OpenAI",
   "by_month": {
    "2026-11-01": {
     "usd": 1.59,
     "note": null,
     "basis": "measured"
    },
    "2026-12-01": {
     "usd": 0.25,
     "note": null,
     "basis": "measured"
    }
   },
   "usd_month": null
  },
  {
   "how": "measured",
   "key": "openai_drawing",
   "kind": "variable",
   "note": "Spy Sketch safety checks",
   "label": "OpenAI: drawing checks",
   "service": "OpenAI",
   "by_month": {
    "2026-11-01": {
     "usd": 1.07,
     "note": null,
     "basis": "measured"
    },
    "2026-12-01": {
     "usd": 0.26,
     "note": null,
     "basis": "measured"
    }
   },
   "usd_month": null
  },
  {
   "how": "measured",
   "key": "openai_packs",
   "kind": "variable",
   "note": "pack review and translation, practice rating",
   "label": "OpenAI: packs and practice",
   "service": "OpenAI",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "openai_devtools",
   "kind": "variable",
   "note": "Spybots and agent tests",
   "label": "OpenAI: our testing",
   "service": "OpenAI",
   "by_month": {
    "2026-12-01": {
     "usd": 66.57,
     "note": "Spybots testing Dec 2-9, OpenAI usage read Dec 10",
     "basis": "notes"
    }
   },
   "usd_month": null
  },
  {
   "how": "provider",
   "key": "openai_other",
   "kind": "variable",
   "note": "any other project",
   "label": "OpenAI: other",
   "service": "OpenAI",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "provider",
   "key": "vercel_usage",
   "kind": "variable",
   "note": "traffic and functions past what the seat includes",
   "label": "Vercel use over the seat",
   "service": "Vercel",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "expo_overage",
   "kind": "variable",
   "note": "$0.005 a player over 3,000",
   "label": "Expo over 3,000 monthly players",
   "service": "Expo",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "steam_fee",
   "kind": "one_time",
   "note": "$100 once a game",
   "label": "Steam app fee",
   "service": "Steam",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "google_play",
   "kind": "one_time",
   "note": "$25 once, paid before November",
   "label": "Google Play developer fee",
   "service": "Google",
   "by_month": null,
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "creator_video",
   "kind": "one_time",
   "note": "paid creators",
   "label": "Creator video",
   "service": "Marketing",
   "by_month": {
    "2026-11-01": {
     "usd": 625.0,
     "note": "Levvis, first payment Nov 6",
     "basis": "notes"
    },
    "2026-12-01": {
     "usd": 750.0,
     "note": "Levvis, final payment: about $625 + $100 embed + wire fee",
     "basis": "notes"
    }
   },
   "usd_month": null
  },
  {
   "how": "manual",
   "key": "company",
   "kind": "one_time",
   "note": "LLC filing and yearly report",
   "label": "Company filings",
   "service": "Company",
   "by_month": {
    "2026-11-01": {
     "usd": 125.0,
     "note": "LLC filing Nov 2",
     "basis": "notes"
    }
   },
   "usd_month": null
  }
 ],
 "month": "2026-12-01",
 "today": "2026-12-14",
 "months": [
  {
   "net": -223.52,
   "fixed": 51.95,
   "gross": 0.0,
   "month": "2026-11-01",
   "sales": 0,
   "running": 223.52,
   "invoiced": 168.91,
   "one_time": 750.0,
   "proceeds": 0.0,
   "services": {
    "Expo": {
     "usd": 20.14,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 20.14
    },
    "Apple": {
     "usd": 8.75,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 8.75
    },
    "OpenAI": {
     "usd": 2.66,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 2.66
    },
    "Vercel": {
     "usd": 21.2,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 21.2
    },
    "Company": {
     "usd": 125.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 125.0
    },
    "Domains": {
     "usd": 1.86,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 1.86
    },
    "Supabase": {
     "usd": 168.91,
     "note": "Supabase invoice of Dec 2 (use Nov 3 - Dec 3), from the owner's invoice list read Dec 10",
     "basis": "notes",
     "total": true,
     "lines_usd": 131.68
    },
    "Marketing": {
     "usd": 625.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 625.0
    }
   },
   "variable": 2.66,
   "net_all_in": -973.52,
   "cut_estimated": false
  },
  {
   "net": -241.05,
   "fixed": 39.96,
   "gross": 0.0,
   "month": "2026-12-01",
   "sales": 0,
   "running": 241.05,
   "invoiced": 0.0,
   "one_time": 750.0,
   "proceeds": 0.0,
   "services": {
    "Expo": {
     "usd": 9.04,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 9.04
    },
    "Apple": {
     "usd": 3.93,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 3.93
    },
    "OpenAI": {
     "usd": 67.08,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 67.08
    },
    "Resend": {
     "usd": 9.51,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 9.51
    },
    "Vercel": {
     "usd": 9.51,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 9.51
    },
    "Domains": {
     "usd": 0.83,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 0.83
    },
    "Supabase": {
     "usd": 141.15,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 141.15
    },
    "Marketing": {
     "usd": 750.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 750.0
    }
   },
   "variable": 201.09,
   "net_all_in": -991.05,
   "cut_estimated": false
  }
 ],
 "ceiling": 300,
 "entries": [
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 125.0,
   "item": "company",
   "note": "LLC filing Nov 2",
   "month": "2026-11-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 750.0,
   "item": "creator_video",
   "note": "Levvis, final payment: about $625 + $100 embed + wire fee",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 625.0,
   "item": "creator_video",
   "note": "Levvis, first payment Nov 6",
   "month": "2026-11-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 17.7,
   "item": "supabase_extra",
   "note": "Dec 10 invoice: load-test project 6.2 + one traffic peak 10.0 + disk 0.5, plus 6% tax",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 66.57,
   "item": "openai_devtools",
   "note": "Spybots testing Dec 2-9, OpenAI usage read Dec 10",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T02:51:16.326065+00:00",
   "usd": 168.91,
   "item": "supabase:total",
   "note": "Supabase invoice of Dec 2 (use Nov 3 - Dec 3), from the owner's invoice list read Dec 10",
   "month": "2026-11-01",
   "source": "notes"
  }
 ],
 "version": "admin-costs-1214",
 "this_month": {
  "rest": 115.69,
  "so_far": 241.05,
  "one_time": 750.0,
  "rest_lines": {
   "domains": 1.03,
   "expo_plan": 11.1,
   "resend_plan": 11.69,
   "vercel_seat": 11.69,
   "apple_program": 4.82,
   "supabase_plan": 8.77,
   "openai_drawing": 0.53,
   "supabase_compute": 65.95,
   "openai_translation": 0.12
  }
 },
 "days_in_month": 31
}

export const mockCosts = (): OwnerCosts => COSTS
