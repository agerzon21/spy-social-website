// deno test --no-lock --no-check --allow-read scripts/fromPc_test.ts   (the site has no test runner; Deno or node --test runs it as is)
// Invite links made in the PC app on Steam (?pc=1): the browser and the room code only, never a store (STEAM-0111-1214).
import { deepStrictEqual, match, strictEqual } from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import vm from 'node:vm'
import { fromPc, inviteWays, keepPc, pcVisit } from '../src/lib/fromPc.ts'

const read = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8')

test('only pc=1 marks a link, anywhere in the query', () => {
  for (const q of ['pc=1', 'p=TACO7&pc=1', 'pc=1&lang=ru', 'p=TACO7&lang=ru&pc=1']) strictEqual(fromPc(new URLSearchParams(q)), true, q)
  for (const q of ['', 'pc=', 'pc=0', 'p=pc1', 'p=TACO7', 'xpc=1']) strictEqual(fromPc(new URLSearchParams(q)), false, q)
})

test('a marked link: the browser on a phone and a computer, never the app button or a store', () => {
  for (const mobile of [true, false]) {
    deepStrictEqual(inviteWays({ pc: true, mobile, stores: true, web: 'https://play.spysocial.app/join/KXQPT' }), { browser: true, app: false, stores: false })
    // The browser version closed: nothing to press, still no store.
    deepStrictEqual(inviteWays({ pc: true, mobile, stores: true, web: null }), { browser: false, app: false, stores: false })
  }
})

test('every other link as before', () => {
  const web = 'https://play.spysocial.app/join/KXQPT'
  deepStrictEqual(inviteWays({ pc: false, mobile: false, stores: true, web }), { browser: true, app: false, stores: true })
  deepStrictEqual(inviteWays({ pc: false, mobile: false, stores: true, web: null }), { browser: false, app: false, stores: true })
  deepStrictEqual(inviteWays({ pc: false, mobile: true, stores: true, web }), { browser: false, app: true, stores: true })
})

test('lang.js marks the page before the first paint, for the same links only', () => {
  const src = read('public/lang.js')
  const marked = (search: string) => {
    const attrs: Record<string, string> = {}
    const store = { getItem: () => null, setItem: () => undefined }
    vm.runInNewContext(src, {
      window: { location: { search } },
      localStorage: store,
      navigator: { languages: ['en'] },
      document: { documentElement: { setAttribute: (k: string, v: string) => void (attrs[k] = v) } },
    })
    strictEqual(attrs.lang, 'en')
    return 'data-pc-link' in attrs
  }
  for (const q of ['?pc=1', '?p=TACO7&pc=1', '?pc=1&lang=en']) strictEqual(marked(q), true, q)
  for (const q of ['', '?p=TACO7', '?pc=0', '?pc=12', '?xpc=1']) strictEqual(marked(q), false, q)
  const css = read('src/index.css')
  match(css, /:root\[data-pc-link\] \[data-store-way\]/)
  // Any store link on any page of such a visit, whoever draws it (STEAM-LINKS-1214).
  match(css, /:root\[data-pc-link\] a\[href\*='apps\.apple\.com'\]/)
  match(css, /:root\[data-pc-link\] a\[href\*='play\.google\.com\/store'\]/)
})

test('both invite pages draw the store buttons only where inviteWays says so', () => {
  for (const f of ['src/pages/Join.tsx', 'src/pages/JoinEvent.tsx']) {
    const src = read(f)
    const links = src.match(/href=\{(APP|PLAY)_STORE_URL\}/g) ?? []
    strictEqual(links.length, 2, f)
    strictEqual((src.match(/\{ways\.stores && /g) ?? []).length, 2, f)
    strictEqual((src.match(/\{ways\.app && /g) ?? []).length, 1, f)
  }
})

test('keepPc carries the mark once, before any anchor', () => {
  strictEqual(keepPc('https://play.spysocial.app/join/KXQPT'), 'https://play.spysocial.app/join/KXQPT?pc=1')
  strictEqual(keepPc('https://play.spysocial.app/join/KXQPT?p=TACO7'), 'https://play.spysocial.app/join/KXQPT?p=TACO7&pc=1')
  strictEqual(keepPc('https://www.spysocial.app/privacy#openai'), 'https://www.spysocial.app/privacy?pc=1#openai')
  strictEqual(keepPc('https://spysocial.app/?pc=1&lang=ru'), 'https://spysocial.app/?pc=1&lang=ru')
})

test('pcVisit: no page (the build draws it), an ordinary page, a marked one', () => {
  const g = globalThis as { document?: unknown }
  strictEqual(pcVisit(), false)
  try {
    for (const marked of [false, true]) {
      g.document = { documentElement: { hasAttribute: (k: string) => marked && k === 'data-pc-link' } }
      strictEqual(pcVisit(), marked)
    }
  } finally {
    delete g.document
  }
})

test('the rest of a marked visit: the browser in place of the badges, the next address marked, no store fallback', () => {
  for (const f of ['src/pages/Join.tsx', 'src/pages/JoinEvent.tsx']) match(read(f), /\|\| pcVisit\(\)/)
  match(read('src/pages/Join.tsx'), /keepPc\(playLink\)/)
  match(read('src/pages/JoinEvent.tsx'), /keepPc\(playLink\)/)
  match(read('src/components/ui/StoreBadges.tsx'), /if \(pc\) return <BrowserWays/)
  match(read('src/components/SiteLink.tsx'), /pc \? keepPc\(/)
  // The footer's Play in Your Browser (every page) and What's New's browser link.
  match(read('src/components/Footer.tsx'), /f\.browser, href: pc \? keepPc\(`\$\{PLAY_URL\}\/`\) : PLAY_URL \}/)
  match(read('src/pages/WhatsNew.tsx'), /href=\{pc \? keepPc\(`\$\{card\.href\}\/`\) : card\.href\}/)
  match(read('src/lib/appLink.ts'), /pcVisit\(\) \? keepPc\(`\$\{PLAY_URL\}\/`\) : PLAY_STORE_URL/)
})
