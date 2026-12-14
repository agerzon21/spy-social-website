/**
 * The guides' example drawings (site-guides-1214): made by this code, no player's drawing and nobody else's picture.
 * Strokes on a 0-1000 board in the game's four seat colours; scripts/guides/make.mjs writes them as SVG and puts them
 * in the PDFs. The primitives are our own clip kit's (app repo, launch-1208/sketch-clips-1209/drawings.mjs).
 */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let R = rng(1214);
function reseed(s) { R = rng(s); }
const rand = (a, b) => a + (b - a) * R();

// A smooth wobble along a stroke (low-frequency, so it reads as a hand, not as noise).
function wobble(amp) {
  const p1 = rand(0, 6.3), p2 = rand(0, 6.3), f1 = rand(1.2, 2.2), f2 = rand(3, 5);
  return (u) => amp * (0.7 * Math.sin(f1 * 6.283 * u + p1) + 0.3 * Math.sin(f2 * 6.283 * u + p2));
}
const q = (v) => Math.round(v * 10) / 10; // the app keeps a tenth (quantizePoint)

// ---------------------------------------------------------------- primitives (points in 0-1000)
function line(a, b, { amp = 4, step = 14 } = {}) {
  const [x0, y0] = a, [x1, y1] = b;
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(2, Math.round(len / step));
  const nx = -(y1 - y0) / (len || 1), ny = (x1 - x0) / (len || 1);
  const w = wobble(amp), bow = rand(-1, 1) * amp * 1.5;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const off = w(u) * Math.sin(Math.PI * u) + bow * Math.sin(Math.PI * u);
    pts.push([q(x0 + (x1 - x0) * u + nx * off), q(y0 + (y1 - y0) * u + ny * off)]);
  }
  return pts;
}

function poly(points, opts = {}) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const seg = line(points[i], points[i + 1], opts);
    out.push(...(i ? seg.slice(1) : seg));
  }
  return out;
}

// An ellipse drawn in one go, overshooting its start a little (as a hand does).
function ellipse(cx, cy, rx, ry, { start = rand(0, 6.28), sweep = 6.28 + rand(0.15, 0.45), rot = 0, amp = 0.05, step = 14 } = {}) {
  const w = wobble(amp);
  const circ = Math.PI * (rx + ry);
  const n = Math.max(10, Math.round((circ * sweep) / 6.283 / step));
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, t = start + sweep * u;
    const k = 1 + w(u);
    const ex = Math.cos(t) * rx * k, ey = Math.sin(t) * ry * k;
    pts.push([q(cx + ex * Math.cos(rot) - ey * Math.sin(rot)), q(cy + ex * Math.sin(rot) + ey * Math.cos(rot))]);
  }
  return pts;
}

function arc(cx, cy, r, from, to, opts = {}) {
  return ellipse(cx, cy, r, r, { start: from, sweep: to - from, ...opts });
}

function wave(x0, x1, y, amp, waves, { step = 12, jitter = 3 } = {}) {
  const n = Math.max(8, Math.round((x1 - x0) / step));
  const w = wobble(jitter);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    pts.push([q(x0 + (x1 - x0) * u), q(y + amp * Math.sin(u * waves * 6.283) + w(u))]);
  }
  return pts;
}

// A small irregular closed blob (spots, pepperoni).
function blob(cx, cy, r) {
  return ellipse(cx, cy, r * rand(0.85, 1.15), r * rand(0.75, 1.05), { rot: rand(0, 3), amp: 0.12, step: 8 });
}


const C = { blue: '#3375FD', pink: '#EE1B85', green: '#3CB057', orange: '#FE9207' }
const S = (who, points, width = 11) => ({ color: C[who], width, points })
const dot = (who, x, y, r = 6, w = 12) => S(who, ellipse(x, y, r, r, { amp: 0, step: 4 }), w)

/** Waves first. Blue, the imposter, sees only water and adds a fish. The word: lighthouse. */
export function lighthouse() {
  reseed(1401)
  return [
    { who: 'green', strokes: [S('green', wave(60, 940, 740, 16, 6)), S('green', wave(90, 910, 910, 16, 5.5))] },
    { who: 'blue', strokes: [
      S('blue', ellipse(240, 826, 92, 42, { rot: -0.1, amp: 0.03 })),
      S('blue', poly([[326, 818], [392, 772], [386, 864], [326, 818]], { amp: 2, step: 10 })),
      dot('blue', 186, 818), S('blue', arc(234, 830, 24, -0.9, 0.9, { amp: 0.01 }), 8) ] },
    { who: 'orange', strokes: [
      S('orange', poly([[478, 726], [528, 330]], { amp: 4 })), S('orange', poly([[762, 726], [712, 330]], { amp: 4 })),
      S('orange', poly([[496, 330], [744, 330]], { amp: 3 })),
      S('orange', poly([[512, 452], [728, 478]], { amp: 4 })), S('orange', poly([[498, 572], [742, 600]], { amp: 4 })) ] },
    { who: 'pink', strokes: [
      S('pink', poly([[552, 326], [552, 226], [688, 226], [688, 326]], { amp: 3 })),
      S('pink', poly([[530, 224], [620, 138], [710, 224], [530, 224]], { amp: 3 })),
      S('pink', poly([[536, 262], [300, 196]], { amp: 4 })), S('pink', poly([[536, 292], [296, 330]], { amp: 4 })),
      S('pink', poly([[704, 262], [936, 196]], { amp: 4 })), S('pink', poly([[704, 292], [940, 330]], { amp: 4 })) ] },
  ]
}

/** Four papers on a video call. Roof, chimney with smoke; the imposter thinks of a tent and draws the campfire; a door. The word: house. */
export function house() {
  reseed(1402)
  return [
    { who: 'orange', strokes: [S('orange', poly([[180, 470], [500, 190], [820, 470], [180, 470]], { amp: 5 }), 16)] },
    { who: 'green', strokes: [
      S('green', poly([[600, 420], [600, 270], [710, 270], [710, 500]], { amp: 4 }), 16),
      S('green', [...arc(650, 210, 34, 1.4, 5.6, { amp: 0.03 }), ...arc(700, 140, 46, 2.2, 6.6, { amp: 0.03 }), ...arc(790, 90, 40, 2.6, 6.4, { amp: 0.03 })], 16) ] },
    { who: 'blue', strokes: [
      S('blue', poly([[300, 860], [700, 760]], { amp: 4 }), 16), S('blue', poly([[300, 760], [700, 860]], { amp: 4 }), 16),
      S('blue', poly([[370, 740], [340, 600], [420, 640], [440, 480], [520, 380], [550, 520], [600, 560], [650, 500], [660, 640], [630, 740]], { amp: 5 }), 16),
      S('blue', poly([[460, 740], [450, 660], [510, 570], [560, 660], [548, 740]], { amp: 4 }), 16) ] },
    { who: 'pink', strokes: [
      S('pink', poly([[400, 860], [400, 560], [600, 560], [600, 860], [400, 860]], { amp: 5 }), 16),
      dot('pink', 560, 716, 10, 16) ] },
  ]
}

/** The folded person: a cat's head, a robot's body and a bird's legs, drawn by three people who didn't see each other's part. */
export function folded() {
  reseed(1403)
  return [
    { who: 'pink', strokes: [
      S('pink', ellipse(500, 190, 128, 108, { amp: 0.02 })),
      S('pink', poly([[396, 124], [388, 28], [466, 88]], { amp: 3 })), S('pink', poly([[534, 88], [612, 28], [604, 124]], { amp: 3 })),
      dot('pink', 452, 172), dot('pink', 548, 172),
      S('pink', poly([[488, 206], [512, 206], [500, 220], [488, 206]], { amp: 1, step: 6 })),
      S('pink', poly([[430, 214], [318, 196]], { amp: 2 }), 8), S('pink', poly([[430, 230], [322, 246]], { amp: 2 }), 8),
      S('pink', poly([[570, 214], [682, 196]], { amp: 2 }), 8), S('pink', poly([[570, 230], [678, 246]], { amp: 2 }), 8),
      S('pink', poly([[470, 296], [470, 336]], { amp: 1 })), S('pink', poly([[530, 296], [530, 336]], { amp: 1 })) ] },
    { who: 'blue', strokes: [
      S('blue', poly([[368, 350], [632, 350], [632, 624], [368, 624], [368, 350]], { amp: 4 })),
      S('blue', poly([[366, 410], [250, 470], [226, 560]], { amp: 4 })), S('blue', arc(222, 590, 30, -1.0, 4.0, { amp: 0.02 })),
      S('blue', poly([[634, 410], [750, 470], [774, 560]], { amp: 4 })), S('blue', arc(778, 590, 30, -0.9, 4.1, { amp: 0.02 })),
      S('blue', poly([[420, 400], [580, 400], [580, 480], [420, 480], [420, 400]], { amp: 2 })),
      dot('blue', 440, 550, 10), dot('blue', 500, 550, 10), dot('blue', 560, 550, 10),
      S('blue', poly([[452, 626], [452, 664]], { amp: 1 })), S('blue', poly([[548, 626], [548, 664]], { amp: 1 })) ] },
    { who: 'green', strokes: [
      S('green', poly([[452, 674], [440, 780], [448, 900]], { amp: 5 })), S('green', poly([[548, 674], [560, 780], [552, 900]], { amp: 5 })),
      S('green', poly([[448, 900], [380, 940]], { amp: 2 })), S('green', poly([[448, 900], [446, 956]], { amp: 2 })), S('green', poly([[448, 900], [500, 936]], { amp: 2 })),
      S('green', poly([[552, 900], [512, 946]], { amp: 2 })), S('green', poly([[552, 900], [562, 956]], { amp: 2 })), S('green', poly([[552, 900], [624, 936]], { amp: 2 })) ] },
  ]
}

const path = (p) => {
  let s = `M${p[0].map(Math.round)}`
  for (let i = 1; i < p.length - 1; i++) s += `Q${p[i].map(Math.round)} ${Math.round((p[i][0] + p[i + 1][0]) / 2)},${Math.round((p[i][1] + p[i + 1][1]) / 2)}`
  return `${s}L${p[p.length - 1].map(Math.round)}`
}
/** The turns as an SVG picture on white paper; `only` picks the turns by index, `extra` adds SVG under them. */
export const svg = (turns, { only, box = '0 0 1000 1000', extra = '', paper = true } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${paper ? `<rect x="-20" y="-20" width="1040" height="1040" fill="#fff"/>` : ''}${extra}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${turns
    .filter((_, i) => !only || only.includes(i))
    .flatMap((t) => t.strokes)
    .map((s) => `<path d="${path(s.points)}" stroke="${s.color}" stroke-width="${s.width}"/>`)
    .join('')}</g></svg>`
