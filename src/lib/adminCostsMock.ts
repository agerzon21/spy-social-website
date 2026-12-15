/**
 * Numbers for /admin?mock (dev server only: lib/adminCosts loads this file only when import.meta.env.DEV, so a production
 * build leaves it out). The answer of public.owner_stats_costs on a local copy filled with live's cost readings of
 * Tue Dec 15 ~06:55 ET (part 3 kit of ADMIN-COSTS-1215 applied there, not on live). ?mock=<anything> answers like a server without it.
 */
import type { OwnerCosts } from './adminCosts'

const COSTS: OwnerCosts = {
 "ms": 17,
 "kept": {
  "days": 44,
  "last": "2026-12-14",
  "first": "2026-11-01",
  "external": false,
  "provider_last": null
 },
 "size": {
  "at": "2026-12-15T08:11:10.049077+00:00",
  "name": "Large",
  "usd_day": 3.86
 },
 "trim": [
  {
   "usd": 101.45,
   "note": "Only while the peak stays at 15 players or fewer (SMALL-GATES); after Medium.",
   "what": "Database down to Small",
   "booked": "2026-12-23T21:40:00+00:00"
  },
  {
   "usd": 53.78,
   "note": "Medium holds today's players with the pool profile (MEDIUM-FIT-1210); bigger only for an event night.",
   "what": "Database down to Medium",
   "booked": "2026-12-16T17:20:00+00:00"
  },
  {
   "usd": 20.0,
   "note": "Only while mail stays under the free limit (100 a day); sign-in codes depend on it.",
   "what": "Resend Pro to free",
   "booked": null
  },
  {
   "usd": 19.0,
   "note": "Only while fewer than about 700 phones install in 30 days (re-read Jan 4-7).",
   "what": "Expo Starter to free",
   "booked": null
  }
 ],
 "lines": [
  {
   "how": "plan",
   "key": "supabase_plan",
   "kind": "fixed",
   "note": "Pro $25 less the $10 compute credit, plus 6% tax",
   "label": "Supabase Pro plan",
   "source": "Supabase billing page, read Dec 15",
   "service": "Supabase",
   "by_month": {
    "2026-11-01": {
     "usd": 15.9,
     "note": null,
     "basis": "plan"
    },
    "2026-12-01": {
     "usd": 5.3,
     "note": "Pro $25 less the $10 credit twice (the cycle restarted Dec 10), plus 6% tax. December has two invoices: $100.91 of Dec 10 and the one of Jan 3; to type the whole invoice, type their sum",
     "basis": "notes"
    }
   },
   "usd_month": 15.9
  },
  {
   "how": "plan",
   "key": "vercel_seat",
   "kind": "fixed",
   "note": "website; $20 plus tax, start date not read",
   "label": "Vercel Pro seat",
   "source": "Vercel invoice of Nov 17",
   "service": "Vercel",
   "by_month": {
    "2026-11-01": {
     "usd": 21.2,
     "note": null,
     "basis": "plan"
    },
    "2026-12-01": {
     "usd": 21.2,
     "note": null,
     "basis": "plan"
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
   "source": "Expo invoice of Dec 8",
   "service": "Expo",
   "by_month": {
    "2026-11-01": {
     "usd": 19.0,
     "note": null,
     "basis": "plan"
    },
    "2026-12-01": {
     "usd": 19.0,
     "note": null,
     "basis": "plan"
    }
   },
   "usd_month": 19.0
  },
  {
   "how": "plan",
   "key": "resend_plan",
   "kind": "fixed",
   "note": "emails; Pro from early December",
   "label": "Resend Pro",
   "source": "Resend invoice of Dec 6",
   "service": "Resend",
   "by_month": {
    "2026-12-01": {
     "usd": 20.0,
     "note": null,
     "basis": "plan"
    }
   },
   "usd_month": 20.0
  },
  {
   "how": "plan",
   "key": "apple_program",
   "kind": "fixed",
   "note": "$99 a year, spread; renews May 17, 2027",
   "label": "Apple developer program",
   "source": "Apple membership page, read Dec 15",
   "service": "Apple",
   "by_month": {
    "2026-11-01": {
     "usd": 8.25,
     "note": null,
     "basis": "plan"
    },
    "2026-12-01": {
     "usd": 8.25,
     "note": null,
     "basis": "plan"
    }
   },
   "usd_month": 8.25
  },
  {
   "how": "plan",
   "key": "domains",
   "kind": "fixed",
   "note": "about $22 a year, spread; renewal date not read",
   "label": "Domains",
   "source": "Our estimate: the bill was never read",
   "service": "Domains",
   "by_month": {
    "2026-11-01": {
     "usd": 1.86,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 1.86,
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
   "note": "each size by the hour, plus 6% tax",
   "label": "Supabase database size",
   "source": "Our size readings and the resize times x Supabase's price list",
   "service": "Supabase",
   "by_month": {
    "2026-11-01": {
     "usd": 115.94,
     "note": null,
     "basis": "mixed"
    },
    "2026-12-01": {
     "usd": 119.41,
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
   "note": "disk over 8 GB; traffic and connections are inside the plan",
   "label": "Supabase use over the plan",
   "source": "Our estimate from the Supabase billing page, read Dec 15",
   "service": "Supabase",
   "by_month": {
    "2026-11-01": {
     "usd": 0.64,
     "note": null,
     "basis": "estimate"
    },
    "2026-12-01": {
     "usd": 0.29,
     "note": null,
     "basis": "estimate"
    }
   },
   "usd_month": 0.64
  },
  {
   "how": "manual",
   "key": "supabase_extra",
   "kind": "variable",
   "note": "load tests, a connection peak, an extra project",
   "label": "Supabase one-off use",
   "source": "Supabase invoice of Dec 10, split by our notes",
   "service": "Supabase",
   "by_month": {
    "2026-12-01": {
     "usd": 17.17,
     "note": "Dec 10 invoice: load-test project 6.20 + one connection peak 10.00, plus 6% tax",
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
   "source": "Our own meter, per day",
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
   "source": "Our own meter, per day",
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
   "source": "Our own meter, per month",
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
   "source": "OpenAI usage page, read Dec 15",
   "service": "OpenAI",
   "by_month": {
    "2026-12-01": {
     "usd": 66.14,
     "note": "Spybots testing Dec 2-9, OpenAI page read Dec 15",
     "basis": "notes"
    }
   },
   "usd_month": null
  },
  {
   "how": "provider",
   "key": "openai_other",
   "kind": "variable",
   "note": "any other project of ours",
   "label": "OpenAI: other",
   "source": "OpenAI usage page, read Dec 15",
   "service": "OpenAI",
   "by_month": {
    "2026-12-01": {
     "usd": 0.13,
     "note": "OpenAI default project, page read Dec 15",
     "basis": "notes"
    }
   },
   "usd_month": null
  },
  {
   "how": "provider",
   "key": "vercel_usage",
   "kind": "variable",
   "note": "traffic and functions past the $20 the seat includes",
   "label": "Vercel use over the seat",
   "source": "Vercel billing, once its key is added; $0 over on Dec 15",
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
   "source": "Expo billing page: 369 of 3,000 on Dec 15",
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
   "source": "No payment on record",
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
   "source": "Our notes",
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
   "source": "Our notes",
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
   "source": "Our notes",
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
 "today": "2026-12-15",
 "booked": [
  {
   "at": "2026-12-16T17:20:00+00:00",
   "size": "Medium",
   "usd_day": 2.09,
   "waiting": false
  },
  {
   "at": "2026-12-23T21:40:00+00:00",
   "size": "Small",
   "usd_day": 0.52,
   "waiting": false
  }
 ],
 "months": [
  {
   "net": -221.88,
   "fixed": 50.31,
   "gross": 0.0,
   "month": "2026-11-01",
   "sales": 0,
   "running": 221.88,
   "invoiced": 168.91,
   "one_time": 750.0,
   "proceeds": 0.0,
   "services": {
    "Expo": {
     "usd": 19.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 19.0
    },
    "Apple": {
     "usd": 8.25,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 8.25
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
     "lines_usd": 132.48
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
   "net_all_in": -971.88,
   "cut_estimated": false
  },
  {
   "net": -279.26,
   "fixed": 75.61,
   "gross": 0.0,
   "month": "2026-12-01",
   "sales": 0,
   "running": 279.26,
   "invoiced": 0.0,
   "one_time": 750.0,
   "proceeds": 0.0,
   "services": {
    "Expo": {
     "usd": 19.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 19.0
    },
    "Apple": {
     "usd": 8.25,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 8.25
    },
    "OpenAI": {
     "usd": 66.78,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 66.78
    },
    "Resend": {
     "usd": 20.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 20.0
    },
    "Vercel": {
     "usd": 21.2,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 21.2
    },
    "Domains": {
     "usd": 1.86,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 1.86
    },
    "Supabase": {
     "usd": 142.17,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 142.17
    },
    "Marketing": {
     "usd": 750.0,
     "note": null,
     "basis": null,
     "total": false,
     "lines_usd": 750.0
    }
   },
   "variable": 203.65,
   "net_all_in": -1029.26,
   "cut_estimated": false
  }
 ],
 "ceiling": 300,
 "entries": [
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 125.0,
   "item": "company",
   "note": "LLC filing Nov 2",
   "month": "2026-11-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 750.0,
   "item": "creator_video",
   "note": "Levvis, final payment: about $625 + $100 embed + wire fee",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 625.0,
   "item": "creator_video",
   "note": "Levvis, first payment Nov 6",
   "month": "2026-11-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 0.13,
   "item": "openai_other",
   "note": "OpenAI default project, page read Dec 15",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 66.14,
   "item": "openai_devtools",
   "note": "Spybots testing Dec 2-9, OpenAI page read Dec 15",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 17.17,
   "item": "supabase_extra",
   "note": "Dec 10 invoice: load-test project 6.20 + one connection peak 10.00, plus 6% tax",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 5.3,
   "item": "supabase_plan",
   "note": "Pro $25 less the $10 credit twice (the cycle restarted Dec 10), plus 6% tax. December has two invoices: $100.91 of Dec 10 and the one of Jan 3; to type the whole invoice, type their sum",
   "month": "2026-12-01",
   "source": "notes"
  },
  {
   "at": "2026-12-15T11:54:04.171594+00:00",
   "usd": 168.91,
   "item": "supabase:total",
   "note": "Supabase invoice of Dec 2 (use Nov 3 - Dec 3), from the owner's invoice list read Dec 10",
   "month": "2026-11-01",
   "source": "notes"
  }
 ],
 "version": "admin-costs-1215",
 "booked_bad": 0,
 "this_month": {
  "rest": 24.97,
  "so_far": 279.26,
  "one_time": 750.0,
  "rest_lines": {
   "openai_drawing": 0.52,
   "supabase_usage": 0.35,
   "supabase_compute": 24.1,
   "openai_translation": 0.01
  },
  "rest_same_size": 65.37
 },
 "days_in_month": 31
}

/** No sale yet, as part 4 answers it. */
const NONE = { sold: 0, refunds: 0, refunds_usd: 0, unpriced: 0, creators_earned: 0, creators_paid: 0, creators_due: 0 }
export const mockCosts = (): OwnerCosts => ({
  ...COSTS,
  version: 'admin-costs-p4-1215',
  months: COSTS.months.map((m) => ({ ...m, ...NONE })),
  creators: { due: 0, due_on: null, overdue: false, later: 0, earned: 0, paid: 0, min: 25, rows: [] },
})

/** ?mock=money: made-up sales, refunds and creators, to see those lines filled in. */
export const mockCostsMoney = (): OwnerCosts => {
  const sales = [
    { sales: 96, gross: 479.04, sold: 407.18, refunds: 2, refunds_usd: 8.48, unpriced: 0, creators_earned: 31.2, creators_paid: 0, creators_due: 41.2 },
    { sales: 41, gross: 204.59, sold: 173.9, refunds: 5, refunds_usd: 21.21, unpriced: 1, creators_earned: 12.15, creators_paid: 0, creators_due: 0 },
  ]
  const months = COSTS.months.map((m, i) => {
    const x = sales[i] ?? sales[0]
    const proceeds = x.sold - x.refunds_usd
    const net = proceeds - x.creators_earned - m.running
    return { ...m, ...x, proceeds, cut_estimated: true, net, net_all_in: net - m.one_time }
  })
  const [a, b] = months.map((m) => m.month)
  return {
    ...COSTS,
    version: 'admin-costs-p4-1215',
    months,
    creators: {
      due: 41.2, due_on: '2026-12-15', overdue: false, later: 12.15, earned: 53.35, paid: 0, min: 25,
      rows: [
        { code: 'SAMPLEONE', due: 41.2, due_on: '2026-12-15', overdue: false, later: 3.9, earned: 45.1, paid: 0, by_month: { '2026-10-01': { earned: 10, paid: 0, due: 0, status: 'below_min' }, [a]: { earned: 31.2, paid: 0, due: 41.2, status: 'due' }, [b]: { earned: 3.9, paid: 0, due: 0, status: 'open' } } },
        { code: 'SAMPLETWO', due: 0, due_on: null, overdue: false, later: 8.25, earned: 8.25, paid: 0, by_month: { [b]: { earned: 8.25, paid: 0, due: 0, status: 'open' } } },
      ],
    },
  }
}
