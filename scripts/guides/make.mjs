#!/usr/bin/env node
/**
 * The guides' files (site-guides-1214): the example drawings, the printable PDFs with a picture of each page, and the
 * link-preview cards. Run it after a change to their words; the output is committed.
 *
 *   node scripts/guides/make.mjs <launch module> [lang,lang]     (only those languages' files; all without it)
 *   (the app repo's .claude/handoff/scratchpad/tools/qa-browser/launch.js)
 *
 * Spanish, Portuguese, French and Indonesian: src/guides/locales and print-l10n.mjs (site-guides-l10n-1214).
 *
 * <launch module> exports launchQA(options), a headless browser context (Playwright's); the site has no such dependency.
 * Writes public/images/guides/*, public/print/*.pdf and public/images/share/guide-*.jpg.
 */
import { createRequire } from 'node:module'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { transform } from 'esbuild'
import { folded, house, lighthouse, svg } from './drawings.mjs'
import { PRINT_L10N } from './print-l10n.mjs'

if (!process.argv[2]) throw new Error('usage: node scripts/guides/make.mjs <launch module>')
const { launchQA } = createRequire(import.meta.url)(resolve(process.argv[2]))
const only = process.argv[3]?.split(',')
const wanted = (lang) => !only || only.includes(lang)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const out = (p) => resolve(root, 'public', p)
const siteModule = async (file) => {
  const { code } = await transform(await readFile(resolve(root, file), 'utf8'), { loader: 'ts', format: 'esm' })
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`)
}
const { WORDS } = await siteModule('src/guides/words.ts')
const LOCAL = {}
for (const lang of Object.keys(PRINT_L10N)) LOCAL[lang] = (await siteModule(`src/guides/locales/${lang}.ts`)).default
for (const [lang, g] of Object.entries(LOCAL)) WORDS[lang] = g.levels
const data = async (file, type) => `data:${type};base64,${(await readFile(resolve(root, file))).toString('base64')}`
for (const dir of ['images/guides', 'print', 'images/share']) await mkdir(out(dir), { recursive: true })

// ---- the drawings ----
const folds = [338, 668].map((y) => `<path d="M20 ${y}H980" stroke="#9aa3ad" stroke-width="5" stroke-dasharray="18 16"/>`).join('')
await writeFile(out('images/guides/lighthouse.svg'), svg(lighthouse()))
await writeFile(out('images/guides/folded-person.svg'), svg(folded(), { extra: folds }))
for (const i of [0, 1, 2, 3]) await writeFile(out(`images/guides/house-${i + 1}.svg`), svg(house(), { only: [i] }))

// ---- the printables: US Letter, also fine on A4 ----
const pick = (lang, level, hints, n) => WORDS[lang].find((l) => l.id === level).groups.filter((g) => !hints || hints.includes(g.hint)).flatMap((g) => g.words.slice(0, n))
const LISTS = {
  en: { 'Winter holidays': pick('en', 'winter', null, 12), 'Easy, good with kids': pick('en', 'easy', ['Animals', 'Food', 'Outside'], 4), Harder: pick('en', 'medium', ['People', 'Buildings and places', 'Objects'], 4) },
  ru: { 'Новый год': pick('ru', 'winter', null, 12), 'Простые, для детей тоже': pick('ru', 'easy', null, 4), Посложнее: pick('ru', 'medium', null, 4) },
}
for (const [lang, p] of Object.entries(PRINT_L10N)) LISTS[lang] = Object.fromEntries(p.lists.map(([title, level, groups, n]) => [title, pick(lang, level, groups, n)]))
const lists = (lang) => `<div class="words">${Object.entries(LISTS[lang]).map(([h, w]) => `<div><h3>${h}</h3><p>${w.join(', ')}</p></div>`).join('')}</div>`
const PRINT = `*{box-sizing:border-box}html,body{margin:0;background:#fff;color:#141414;font-family:system-ui,-apple-system,sans-serif}h1,h2,h3,p,ol,ul{margin:0}b{font-weight:800}
@page{size:8.5in 11in;margin:0}
.pg{width:8.5in;height:11in;padding:.55in .65in .5in;position:relative;page-break-after:always;font-size:12pt;line-height:1.4;overflow:hidden}.pg:last-child{page-break-after:auto}
h1{font-size:29pt;font-weight:900;line-height:1.08;letter-spacing:-.01em}h2{font-size:14.5pt;font-weight:900;margin:.18in 0 .06in}h3{font-size:12.5pt;font-weight:900;margin:0 0 .03in}
.lead{font-size:13pt;margin-top:.1in;max-width:6.7in}ol{padding-left:.32in}ol li{margin:0 0 .065in;padding-left:.05in}ol li::marker{font-weight:900}ul{padding-left:.22in}ul li{margin:0 0 .04in}
.two{display:grid;grid-template-columns:1fr 2.35in;gap:.3in;align-items:start}.four{display:grid;grid-template-columns:1fr 1fr;gap:.1in}.four div,.box{border:1.6pt solid #161616}.four svg,.box svg{display:block;width:100%}
.cap{font-size:11.5pt;line-height:1.35;margin-top:.08in}.words{display:grid;grid-template-columns:repeat(3,1fr);gap:.25in}.words p{font-size:12pt;line-height:1.42}
.slips{display:grid;grid-template-columns:repeat(3,1fr);border-top:1pt dashed #555;border-left:1pt dashed #555;margin-top:.1in}
.slips div{border-right:1pt dashed #555;border-bottom:1pt dashed #555;height:1.02in;padding:.12in .14in;font-size:10.5pt;font-weight:700;display:flex;flex-direction:column;justify-content:space-between}.slips i,.lines i{display:block;border-bottom:1.2pt solid #161616;height:.3in}
.msg{border:1.4pt solid #161616;padding:.09in .15in;margin:.06in 0}.msg small{display:block;font-size:10.5pt;font-weight:700;color:#444;margin-bottom:.02in}
.time{display:grid;grid-template-columns:1.3in 1fr;gap:.1in .2in;margin:.06in 0 0}.time dt{font-weight:900}.time dd{margin:0}
.foot{position:absolute;left:.65in;right:.65in;bottom:.42in;border-top:1pt solid #999;padding-top:.08in;font-size:10.5pt;line-height:1.4;color:#333}
.tape{display:inline-block;background:#ffd166;color:#111;font-weight:900;font-size:15pt;padding:.28em .55em;line-height:1.15}
.sheet{border:2pt solid #161616;height:7.05in;margin-top:.18in}.lines{display:grid;grid-template-columns:repeat(4,1fr);gap:.2in .25in;margin-top:.2in;font-size:11pt;font-weight:700}`
// A4 (a little narrower and longer than Letter): the drawing sheet takes the extra length.
const A4 = '@page{size:210mm 297mm;margin:0}.pg{width:210mm;height:297mm}.sheet{height:7.7in}'
const doc = (lang, title, body, a4 = false) => `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title><style>${PRINT}${a4 ? A4 : ''}</style></head><body>${body}</body></html>`
const li = (items) => items.map((x) => `<li>${x}</li>`).join('')

const paper = ({ lang, a4, title, lead, how, steps, cap, wins, winners, know, tips, foot1, host, hostLead, words, slips, slipsText, keep, foot2, sheet, player, word, spy }) =>
  doc(lang, title, `<section class="pg"><h1>${title}</h1><p class="lead">${lead}</p>
<div class="two"><div><h2>${how}</h2><ol>${li(steps)}</ol></div><div style="margin-top:.28in"><div class="box">${svg(lighthouse())}</div><p class="cap">${cap}</p></div></div>
<h2>${wins}</h2><ul>${li(winners)}</ul><h2>${know}</h2><ul>${li(tips)}</ul><p class="foot">${foot1}</p></section>
<section class="pg"><h1>${host}</h1><p class="lead">${hostLead}</p><h2>${words}</h2>${lists(lang)}<h2>${slips}</h2><p>${slipsText}</p><div class="slips">${`<div>${keep}<i></i></div>`.repeat(15)}</div><p class="foot">${foot2}</p></section>
<section class="pg"><span class="tape">${sheet}</span><div class="sheet"></div><div class="lines">${`<div>${player}<i></i></div>`.repeat(8)}</div><div class="lines" style="grid-template-columns:1fr 1fr"><div>${word}<i></i></div><div>${spy}<i></i></div></div></section>`, a4)

const PDFS = {
  'imposter-drawing-game': paper({
    lang: 'en',
    title: 'The imposter drawing game',
    lead: 'Everybody draws the same secret word together. One of you never saw it and has to fake it. For 4 or more people, with one sheet of paper per round and one pen each, in different colors if you have them.',
    how: 'How to play',
    steps: [
      '<b>Choose a host for this round.</b> The host runs the round and does not draw.',
      'The host takes one slip per player and writes the same word on all of them, <b>except one. That slip says IMPOSTER.</b>',
      'Fold, shuffle, hand out. Read yours and show nobody.',
      'One sheet goes around the table. On your turn, <b>add one small part in your own color.</b> Go around twice, without talking about the word.',
      'The host counts to three. Everybody <b>points at the person they think is the imposter.</b>',
      'The person with the most fingers opens their slip. If it is the imposter, the imposter gets <b>one guess at the word.</b>',
    ],
    cap: 'The word was lighthouse. Blue had only seen the waves, so blue drew a fish.',
    wins: 'Who wins',
    winners: ['<b>The group,</b> if it finds the imposter and the imposter’s guess is wrong.', '<b>The imposter,</b> if the group points at somebody else, if there is a tie, or if the guess is right.'],
    know: 'Good to know',
    tips: ['<b>If you know the word:</b> draw the tail, not the whole cat. Too clear, and the imposter can guess it.', '<b>If you are the imposter:</b> look at what is on the paper and add something that could belong to it.', 'Only one pen? Put your first letter next to your lines.', 'The next person is the host in the next round, so everybody gets to play.'],
    foot1: 'Print page 2 once, and page 3 once per round. Plain paper works too. You may copy this for family, friends, classes and clubs. From the makers of SpySocial. More free games: www.spysocial.app/guides',
    host: 'For the host',
    hostLead: 'Pick a word and don’t say it out loud. Then cut out one slip per player.',
    words: 'Words',
    slips: 'Slips',
    slipsText: 'Write the word on every slip except one. On that one, write IMPOSTER.',
    keep: 'Keep this secret',
    foot2: 'Ran out of slips? Any scraps of paper of the same size will do. Use paper you can’t see through, or fold it twice. 200 more words: www.spysocial.app/imposter-game-words',
    sheet: 'One small part each, two times around',
    player: 'Player and color',
    word: 'Fill in at the end. The word was',
    spy: 'The imposter was',
  }),
  'igra-shpion-na-bumage': paper({
    lang: 'ru',
    title: 'Игра «Шпион» на бумаге',
    lead: 'Все вместе рисуют одно секретное слово. Один из вас его не видел и притворяется, что знает. Нужны 4 человека или больше, один лист бумаги на раунд и ручка у каждого, лучше разных цветов.',
    how: 'Как играть',
    steps: [
      '<b>Выберите ведущего на этот раунд.</b> Он ведёт игру и не рисует.',
      'Ведущий берёт по карточке на игрока и пишет на всех одно и то же слово, <b>кроме одной. На ней он пишет ШПИОН.</b>',
      'Сложите карточки, перемешайте и раздайте. Прочитайте свою и никому не показывайте.',
      'Лист идёт по кругу. В свой ход <b>добавьте одну небольшую деталь своим цветом.</b> Два круга, слово вслух не обсуждать.',
      'Ведущий считает до трёх, и все <b>показывают пальцем на того, кого считают шпионом.</b>',
      'Тот, на кого показало больше всего людей, открывает карточку. Если это шпион, у него есть <b>одна попытка назвать слово.</b>',
    ],
    cap: 'Слово было «маяк». Синий видел только волны и нарисовал рыбу.',
    wins: 'Кто победил',
    winners: ['<b>Команда,</b> если нашла шпиона и он не угадал слово.', '<b>Шпион,</b> если показали на другого, если голоса разделились поровну или если он угадал слово.'],
    know: 'Полезно знать',
    tips: ['<b>Вы знаете слово:</b> рисуйте хвост, а не всю кошку. Слишком понятно, и шпион угадает.', '<b>Вы шпион:</b> посмотрите, что уже есть на листе, и добавьте то, что могло бы там быть.', 'Ручка только одна? Ставьте рядом со своими линиями первую букву имени.', 'В следующем раунде ведёт другой человек, так что поиграют все.'],
    foot1: 'Страницу 2 напечатайте один раз, страницу 3 на каждый раунд. Подойдёт и обычный лист. Можно копировать для семьи, друзей, класса и кружка. От создателей SpySocial. Другие игры: www.spysocial.app/guides',
    host: 'Для ведущего',
    hostLead: 'Выберите слово и не произносите его вслух. Вырежьте по карточке на каждого игрока.',
    words: 'Слова',
    slips: 'Карточки',
    slipsText: 'Напишите слово на всех карточках, кроме одной. На ней напишите ШПИОН.',
    keep: 'Никому не показывать',
    foot2: 'Карточки закончились? Подойдут любые одинаковые листочки. Берите плотную бумагу или складывайте вдвое два раза.',
    sheet: 'По одной детали за ход, два круга',
    player: 'Игрок и цвет',
    word: 'Заполните в конце. Слово было',
    spy: 'Шпион',
  }),
  'video-call-game': doc('en', 'A 10-minute spy game for a video call', `<section class="pg"><h1>A 10-minute spy game<br>for a video call</h1>
<p class="lead">No app and nothing to install. Everybody gets the same secret word, except one person. You draw, you hold it up to the camera, and you find out who is bluffing.</p>
<div class="two"><div><h2>You need</h2><ul>${li(['4 to 10 people on the call. One of them is the host.', 'Paper and a thick, dark pen for everybody.', 'A way for the host to message each person alone: text messages, WhatsApp, or the private chat of the call.'])}</ul><h2>What makes it work</h2><ul>${li(['Two people on one camera play as one player. Small kids play with a grown-up.', 'The host writes the messages before the call, so nobody waits.', 'Stop after the second round, or when people ask for one more.'])}</ul></div>
<div style="margin-top:.28in"><div class="four">${[0, 1, 2, 3].map((i) => `<div>${svg(house(), { only: [i] })}</div>`).join('')}</div><p class="cap">Four people, four papers. The word was house. Who thought of a tent and a campfire?</p></div></div>
<h2>The ten minutes</h2><dl class="time">
<dt>Minute 1</dt><dd><b>Explain.</b> Read this out: “I’m sending all of you the same secret word, except one. That person is the spy. Everybody draws one small part of the thing and holds it up. Then we vote.”</dd>
<dt>Minute 2</dt><dd><b>Send the word</b> to each person alone. One of them gets “You are the spy” instead.</dd>
<dt>Minutes 3, 4</dt><dd><b>Draw.</b> The host calls one name at a time. Ten seconds, one small part, on your own paper, then up to the camera. Draw something nobody has shown yet. Go around twice if you are five or fewer.</dd>
<dt>Minute 5</dt><dd><b>Vote.</b> The host counts to three and everybody says one name. The person with the most votes tells the truth. A spy who was caught gets one guess at the word. Right guess, spy wins.</dd>
<dt>Minutes 6 to 10</dt><dd><b>Once more,</b> with a new host. This time nobody needs the rules.</dd></dl>
<p class="foot">You may copy this for family, friends, classes and clubs. From the makers of SpySocial. More free games: www.spysocial.app/guides</p></section>
<section class="pg"><h1>For the host: ready to send</h1><h2>Messages</h2>
<div class="msg"><small>The evening before, to the group</small>Bring paper and a thick pen to the call tomorrow. We’re playing a ten-minute game and one of you will be lying to us.</div>
<div class="msg"><small>To everybody except one, each person alone</small>The word is HOUSE. One of us doesn’t know it. Draw one small part of it, but don’t make it too easy.</div>
<div class="msg"><small>To one person, alone</small>You are the spy. You don’t know the word. Watch what the others draw, add something that fits, and look relaxed.</div>
<h2>Words everybody knows</h2>${lists('en')}
<h2>No pens around? Ask instead of draw</h2><p>Send a place instead of a word, for example beach, school, airport, farm, hospital, circus, library or train. Take turns: each person asks somebody one question about the place, such as “Would you take your shoes off there?” Then vote in the same way. A caught spy gets one guess at the place.</p>
<h2>If something goes wrong</h2><ul>${li(['<b>The spy had to start, with nothing to copy.</b> The host calls the names, so call the spy second or third.', '<b>Somebody drew the whole thing.</b> Remind everybody: one part, the spy is watching.', '<b>You sent the spy message to the wrong person.</b> Take a new word and start again.'])}</ul>
<p class="foot">200 more words: www.spysocial.app/imposter-game-words</p></section>`),
}

const NAMES = { 'imposter-drawing-game': 'en', 'igra-shpion-na-bumage': 'ru', 'video-call-game': 'en' }
for (const [lang, p] of Object.entries(PRINT_L10N)) {
  const g = LOCAL[lang].paper
  NAMES[g.pdf] = lang
  PDFS[g.pdf] = paper({ ...p, lang, a4: g.a4, title: g.title, how: g.how.title, steps: g.how.steps, cap: g.how.caption, wins: g.wins.title, winners: g.wins.list })
}

// ---- the link-preview cards: the site's own night-city card (scripts/share-cards.mjs), a paper where the line-up stands ----
const fonts = (
  await Promise.all(
    [['Big Shoulders Display', '100 900', 'big-shoulders-display-latin.woff2'], ['Barlow', '700', 'barlow-700-latin.woff2'], ['Oswald', '500 700', 'oswald-cyrillic.woff2']].map(
      async ([f, w, file]) => `@font-face{font-family:'${f}';font-weight:${w};src:url(${await data(`src/assets/fonts/${file}`, 'font/woff2')}) format('woff2')${f === 'Oswald' ? ';unicode-range:U+0301,U+0400-045F,U+0490-0491' : ''}}`,
    ),
  )
).join('')
const wordmark = await data('src/assets/brand/wordmark-cream-outline.svg', 'image/svg+xml')
const sheet = (art, style = '') => `<div class="paper" style="${style}">${art}</div>`
const slip = (text, style) => `<div class="slip" style="${style}">${text}</div>`
const slips = ([a, b, c, d]) => slip(a, 'right:150px;top:78px;transform:rotate(-4deg)') + slip(b, 'right:96px;top:206px;transform:rotate(3deg)') + slip(c, 'right:190px;top:330px;transform:rotate(-3deg);background:#ff9500') + slip(d, 'right:88px;top:452px;transform:rotate(2deg)')
const ART = {
  lighthouse: sheet(svg(lighthouse())),
  folded: sheet(svg(folded(), { extra: folds })),
  both: sheet(svg(folded(), { extra: folds }), 'right:250px;top:60px;width:350px;transform:rotate(-5deg)') + sheet(svg(lighthouse()), 'right:56px;top:196px;width:370px;transform:rotate(4deg)'),
  house: `<div class="four">${[0, 1, 2, 3].map((i) => `<div>${svg(house(), { only: [i] })}</div>`).join('')}</div>`,
  slips: slips(['water tower', 'snail', 'imposter', 'jet lag']),
  screen: `<div class="paper" style="width:640px;right:-70px;top:124px;transform:rotate(-2deg);padding:0;border:8px solid #05080d"><img src="${await data('public/images/guides/browser-sketch.webp', 'image/webp').catch(() => '')}" style="display:block;width:100%"></div>`,
}
const CARDS = [
  ['hub', 'en', 'Free guides', 'Party games, no app needed', ART.both, 94],
  ['words', 'en', 'Free word list', '200 imposter game words', ART.slips, 94],
  ['paper', 'en', 'Free printable', 'The imposter drawing game', ART.lighthouse, 92],
  ['three', 'en', 'Nothing to buy', '10 games for 3 people', ART.folded, 124],
  ['call', 'en', 'Paper and pens', 'A 10-minute video call game', ART.house, 104],
  ['browser', 'en', 'Nothing to download', 'Draw together, in your browser', ART.screen, 92],
  ['hub', 'ru', 'Бесплатно', 'Игры для компании', ART.both, 84],
  ['paper', 'ru', 'Карточки для печати', 'Игра «Шпион» на бумаге', ART.lighthouse, 88],
  ['three', 'ru', 'Ничего не покупать', '10 игр для троих', ART.folded, 104],
  ...Object.entries(PRINT_L10N).flatMap(([lang, { cards, cardSlips }]) => [
    ['hub', lang, cards.hub[0], cards.hub[1], ART.both, cards.hub[2]],
    ['words', lang, cards.words[0], cards.words[1], slips(cardSlips), cards.words[2]],
    ['paper', lang, cards.paper[0], cards.paper[1], ART.lighthouse, cards.paper[2]],
  ]),
]
const card = (lang, eyebrow, poster, art, size) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${fonts}*{box-sizing:border-box}
body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:radial-gradient(90% 75% at 72% -12%,rgba(255,240,205,.28),transparent 62%),linear-gradient(180deg,#0a111c 0%,#0c1726 62%,#0e1a2b 100%)}
.copy{position:absolute;inset:54px auto 50px 64px;width:530px;display:flex;flex-direction:column}.copy img{width:236px;margin-left:-4px}.mid{margin:auto 0}
.eyebrow{display:flex;align-items:center;gap:14px;margin:0 0 18px;font:700 19px/1.3 Barlow,system-ui;letter-spacing:.18em;text-transform:uppercase;color:#ffd166}.eyebrow::before{content:'';width:34px;height:2px;background:currentColor}
.poster{margin:0;font:900 ${size}px/${lang === 'ru' ? 1.02 : lang === 'en' ? 0.9 : 1} 'Big Shoulders Display',Oswald,sans-serif;text-transform:uppercase;color:#fefaea;text-wrap:balance}.poster i{font-style:normal;color:#ff9500}
.url{margin:0;font:700 19px/1 Barlow,system-ui;letter-spacing:.14em;color:rgba(254,250,234,.75)}
.paper{position:absolute;right:84px;top:78px;width:474px;padding:14px;background:#fff;box-shadow:0 26px 50px rgba(0,0,0,.5);transform:rotate(2.5deg)}.paper svg{display:block;width:100%}
.four{position:absolute;right:70px;top:66px;width:496px;display:grid;grid-template-columns:1fr 1fr;gap:16px}.four div{background:#fff;box-shadow:0 14px 30px rgba(0,0,0,.45);padding:6px}.four svg{display:block}.four div:nth-child(odd){transform:rotate(-2deg)}.four div:nth-child(even){transform:rotate(2deg)}
.slip{position:absolute;padding:22px 38px;background:#fefaea;color:#0a0a0a;font:900 58px/1 'Big Shoulders Display';text-transform:uppercase;box-shadow:0 18px 34px rgba(0,0,0,.45)}</style>
<body><div class="copy"><img src="${wordmark}" alt=""><div class="mid"><p class="eyebrow">${eyebrow}</p><p class="poster">${poster}<i>.</i></p></div><p class="url">www.spysocial.app</p></div>${art}</body></html>`

const ctx = await launchQA({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 })
try {
  const page = await ctx.newPage()
  for (const [kind, lang, eyebrow, poster, art, size] of CARDS.filter((c) => wanted(c[1]))) {
    await page.setContent(card(lang, eyebrow, poster, art, size))
    await page.evaluate(() => document.fonts.ready)
    const tall = await page.evaluate(() => document.querySelector('.mid').getBoundingClientRect().height)
    if (tall > 400) console.log(`card ${kind}-${lang}: the poster is ${Math.round(tall)} px tall`)
    await page.screenshot({ path: out(`images/share/guide-${kind}-${lang}.jpg`), type: 'jpeg', quality: 78 })
  }
  for (const [name, html] of Object.entries(PDFS).filter(([n]) => wanted(NAMES[n]))) {
    await page.setViewportSize({ width: 816, height: html.includes('297mm') ? 1123 : 1056 })
    await page.setContent(html)
    // What's left above each page's foot line: under 0, something is cut off.
    console.log(name, await page.evaluate(() => [...document.querySelectorAll('.pg')].map((p) => { const f = p.querySelector('.foot'); const last = f ? f.previousElementSibling : p.lastElementChild; return Math.round((f ? f.getBoundingClientRect().top : p.getBoundingClientRect().bottom - 30) - last.getBoundingClientRect().bottom) })), 'px free per page')
    await page.pdf({ path: out(`print/${name}.pdf`), preferCSSPageSize: true, printBackground: true })
    // A small picture of each page, for the guide itself.
    const shots = []
    for (const el of await page.$$('.pg')) shots.push((await el.screenshot()).toString('base64'))
    for (const [i, shot] of shots.entries()) {
      await page.setContent(`<style>body{margin:0}img{display:block;width:330px}</style><img src="data:image/png;base64,${shot}">`)
      await page.locator('img').screenshot({ path: out(`images/guides/${name}-${i + 1}.jpg`), type: 'jpeg', quality: 76 })
    }
  }
} finally {
  await ctx.close()
}
