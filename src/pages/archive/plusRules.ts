/**
 * archive-item-plus-1202 (owner Wed Dec 2 ~12:45): what a Unique's page adds beside its picture and certificate.
 *
 *   trait scales   hovering, tapping or focusing a certificate trait (LIGHT, COLOR, EYES, EXIT...) shows every value its
 *                  digit can pick, this copy's marked: the app's own lists (public/archive/data, lib/archive AttrSpec),
 *                  read as the app reads them (lib/unique/attributes: values[digit % values.length]). The server draws
 *                  the hue at random in [0, 1) (app lib/unique/seed), so each digit is 0..9 alike and every value of a
 *                  ten-value list is 1 in 10.
 *   origin         Intercepted / Forged / Commissioned / Earned (app lib/unique/origin, words localization/translations/
 *                  uniqueOrigin.ts): shown only when the server's read says it (unique_origin_public, ARCHIVE-ORIGIN-RPC-1202).
 *                  Never guessed from `source` (a gift's Intercept is Commissioned, not Intercepted).
 *   vault effect   the fifth number (app lib/unique/vaultEffect): only an Intercepted copy has one, the first digit after
 *                  the ones its look reads (5 for every Archive item: their looks read 1..4; 7 for an item whose colour
 *                  runs to digit 6) picks one of ten VAULT_EFFECTS, read from the server's 16-digit float text.
 *   animations     Watch Reveal / Play Celebration / Play Effect: the app's own animations played by play.spysocial.app's
 *                  embed (ARCHIVE-ANIM-EMBED-1202). The buttons show only once the embed answers its anims.json (so
 *                  nothing opens a page that isn't live yet), for the animations that list names for the item.
 */
import type { LangCode } from '../../i18n'
import type { AttrSpec, ArchiveData } from '../../lib/archive'
import { LIVE } from '../../lib/legalRelease'

// ------------------------------------------------------------------ origin

export type CopyOrigin = 'intercepted' | 'forged' | 'commissioned' | 'earned'
const ORIGINS: readonly CopyOrigin[] = ['intercepted', 'forged', 'commissioned', 'earned']
/** The four in the app's filter order (lib/unique/origin UNIQUE_ORIGINS). */
export const ORIGIN_ORDER = ORIGINS

export type OriginRead = { origin: CopyOrigin | null; intercepted: boolean }

/**
 * The copy's origin from the server's own read (unique_origin_public, ARCHIVE-ORIGIN-RPC-1202: anon, POST, the same copy
 * as op unique; no ids, no holder). Only `ok: true` counts: the Origin row only for one of the four words, the fifth
 * number only for `is_intercepted: true`. A server before it (404), any error or anything unexpected: null, nothing shown.
 */
export function parseOrigin(body: unknown): OriginRead | null {
  const b = body as { ok?: unknown; origin?: unknown; is_intercepted?: unknown } | null
  if (!b || b.ok !== true) return null
  const origin = typeof b.origin === 'string' && (ORIGINS as readonly string[]).includes(b.origin) ? (b.origin as CopyOrigin) : null
  // The fifth number only where both agree (an "intercepted" flag with another origin word is not trusted).
  return { origin, intercepted: b.is_intercepted === true && origin === 'intercepted' }
}

const originCache = new Map<string, Promise<OriginRead | null>>()
export function fetchOrigin(item: string, serial: number, kind?: 'avatar' | 'title'): Promise<OriginRead | null> {
  // Not asked before the server has it (a 404 on every page otherwise; LIVE.archiveOriginRead, live QA Dec 2).
  if (!LIVE.archiveOriginRead) return Promise.resolve(null)
  const key = `${item}/${serial}`
  const kept = originCache.get(key)
  if (kept) return kept
  const url = String(import.meta.env.VITE_SUPABASE_URL ?? '').replace(/\/+$/, '')
  const anon = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (!url || !anon) return Promise.resolve(null)
  const p = fetch(`${url}/rest/v1/rpc/unique_origin_public`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: anon, Authorization: `Bearer ${anon}` },
    body: JSON.stringify(kind ? { p_item: item, p_serial: serial, p_kind: kind } : { p_item: item, p_serial: serial }),
  })
    .then((r) => (r.ok ? r.json() : null))
    .then(parseOrigin)
    .catch(() => null)
  // A failed read is asked again on the next visit (not kept).
  p.then((o) => o ?? originCache.delete(key))
  originCache.set(key, p)
  return p
}

// ------------------------------------------------------------------ the vault effect (the fifth number)

/** The app's ten effects, by digit (lib/unique/vaultEffect VAULT_EFFECTS). */
export const VAULT_EFFECTS = ['halo', 'edge', 'sheen', 'corners', 'seal', 'vignette', 'spotlight', 'deco', 'ticks', 'glint'] as const
export type VaultEffect = (typeof VAULT_EFFECTS)[number]

/**
 * The place of the effect's digit: the first from 5 on that the item's look doesn't read (lib/unique/vaultEffect
 * vaultEffectPlace). An item with attributes reads their places; one without (its colour 1..6 or 2..6) reads up to 6.
 */
export function vaultEffectPlace(attrs: Pick<AttrSpec, 'place'>[] | null | undefined): number {
  const used = new Set((attrs ?? []).map((a) => a.place))
  if (!attrs || !attrs.length) for (let p = 1; p <= 6; p++) used.add(p)
  for (let p = 5; p <= 16; p++) if (!used.has(p)) return p
  return 16
}

/** The float text's digit at `place` (1-based), 0 where the text is short (lib/unique/vaultEffect floatTextDigit). */
export function floatTextDigit(float: string, place: number): number {
  const c = float.startsWith('0.') ? float.charAt(1 + place) : ''
  return c >= '0' && c <= '9' ? Number(c) : 0
}

export function vaultEffectOf(data: ArchiveData | null, item: string, float: string): { effect: VaultEffect; place: number; digit: number } {
  const place = vaultEffectPlace(data?.items[item]?.attrs)
  const digit = floatTextDigit(float, place)
  return { effect: VAULT_EFFECTS[digit], place, digit }
}

// ------------------------------------------------------------------ a trait's scale

export type ScaleValue = { digits: number[]; name: string; hex: string | null }

/** Every value an attribute can take, with the digits that pick it (a ten-value list: one digit each). */
export function scaleOf(values: { name: string; hex?: string | null }[]): ScaleValue[] {
  const n = values.length
  return values.map((v, i) => ({ name: v.name, hex: v.hex ?? null, digits: n ? Array.from({ length: 10 }, (_, d) => d).filter((d) => d % n === i) : [] }))
}

// ------------------------------------------------------------------ the animations

export type AnimKind = 'reveal' | 'celebration' | 'effect'
export const EMBED_ORIGIN = 'https://play.spysocial.app'

/** The embed's own lists (anims.json v1). */
export type AnimList = { v: number; reveal: 'all' | string[]; celebration: { prefixes: string[] } | string[]; effect: string[] }

let animCache: Promise<AnimList | null> | null = null
/** The embed's list, or null while it isn't live (no answer in 4 s, a bad answer): then no buttons. */
export function loadAnimList(): Promise<AnimList | null> {
  if (!animCache) {
    const read = fetch(`${EMBED_ORIGIN}/embed/anims.json`, { credentials: 'omit', mode: 'cors' })
      .then((r) => (r.ok ? (r.json() as Promise<AnimList>) : null))
      .then((j) => (j && j.v === 1 && Array.isArray(j.effect) ? j : null))
      .catch(() => null)
    animCache = Promise.race([read, new Promise<null>((ok) => setTimeout(() => ok(null), 4000))])
  }
  return animCache
}

/** The animations an item has, in the buttons' order. */
export function animsOf(list: AnimList | null, item: string): AnimKind[] {
  if (!list) return []
  const out: AnimKind[] = []
  if (list.reveal === 'all' || (Array.isArray(list.reveal) && list.reveal.includes(item))) out.push('reveal')
  const c = list.celebration
  if (Array.isArray(c) ? c.includes(item) : Array.isArray(c?.prefixes) && c.prefixes.some((p) => typeof p === 'string' && p && item.startsWith(p))) out.push('celebration')
  if (list.effect.includes(item)) out.push('effect')
  return out
}

export const embedUrl = (item: string, serial: number, anim: AnimKind, lang: LangCode) =>
  `${EMBED_ORIGIN}/embed/unique?item=${encodeURIComponent(item)}&serial=${serial}&anim=${anim}&lang=${encodeURIComponent(lang)}`

// ------------------------------------------------------------------ words

export type ItemType = 'celebration' | 'wearable' | 'border' | 'backdrop' | 'title'

export type PlusWords = {
  digit: (n: string) => string
  /** Every value of a ten-value list alike. */
  equal: string
  thisOne: string
  hint: string
  seeAll: (label: string) => string
  /** The vault effect (the app's unique_origin.effect_label / effects). */
  effectLabel: string
  effects: Record<VaultEffect, string>
  effectNote: string
  /** The origin (the app's unique_origin.title / names / commissioned_note). */
  originLabel: string
  origins: Record<CopyOrigin, string>
  commissionedNote: string
  /** Each origin's meaning (1-2 sentences; the site's Help #item-origin words, the fifth number's rule). */
  originMeans: Record<CopyOrigin, string> & { interceptedFx: string }
  allOrigins: string
  originIntro: string
  anims: Record<AnimKind, string>
  animsA11y: Record<AnimKind, string>
  close: string
  animError: string
  more: string
  rarity: string
  type: string
  types: Record<ItemType, string>
  supply: string
  inCirculation: (n: string) => string
  lastTraded: string
  never: string
  trading: string
  tradable: string
  notYet: string
  neverTradable: string
  prices: string
}

const en: PlusWords = {
  digit: (n) => `Digit ${n}`,
  equal: 'All ten are equally likely: 1 in 10.',
  thisOne: 'This Unique',
  hint: 'Hover over or tap a trait to see all ten values.',
  seeAll: (label) => `${label}: see all ten values`,
  effectLabel: 'Vault Effect',
  effects: { halo: 'Halo', edge: 'Edge', sheen: 'Sheen', corners: 'Photo Corners', seal: 'Seal', vignette: 'Vignette', spotlight: 'Spotlight', deco: 'Deco', ticks: 'Ticks', glint: 'Glint' },
  effectNote: 'Only Uniques pulled straight from an Intercept have one: a faint extra on the card in the Vault.',
  originLabel: 'Origin',
  origins: { intercepted: 'Intercepted', forged: 'Forged', commissioned: 'Commissioned', earned: 'Earned' },
  commissionedNote: "Commissioned items can't be traded. They were given to a player and stay on that account.",
  originMeans: {
    intercepted: 'Pulled straight from an Intercept, Game Night Intercepts included. It’s the rarer way to get a Unique.',
    interceptedFx: 'Only an Intercepted Unique has a Vault effect: its fifth number.',
    forged: 'Made with a Trade Up from other items.',
    commissioned: 'From a gift, a giveaway or a code, or given by us. It stays with the account it was given to and can never be traded, sold or used in a Trade Up.',
    earned: 'Earned by playing: a reward for an achievement or an event, like a Game Night ★ title or the Beta Pin.',
  },
  allOrigins: 'All origin types',
  originIntro: 'Every copy shows how it came into the game. Its origin is set when it’s made and never changes, even after a trade or a sale.',
  anims: { reveal: 'Watch Reveal', celebration: 'Play Celebration', effect: 'Play Effect' },
  animsA11y: { reveal: 'Watch the Legendary turn into this Unique', celebration: 'Play this celebration', effect: "Play this item's effect" },
  close: 'Close',
  animError: "This animation can't play right now. Try again later.",
  more: 'About this Unique',
  rarity: 'Rarity',
  type: 'Type',
  types: { celebration: 'Celebration', wearable: 'Avatar item', border: 'Border', backdrop: 'Backdrop', title: 'Title' },
  supply: 'Uniques of this Legendary',
  inCirculation: (n) => `${n} in circulation`,
  lastTraded: 'Last traded',
  never: 'Never',
  trading: 'Trading',
  tradable: 'Tradable',
  notYet: 'Not tradable yet',
  neverTradable: 'Never tradable',
  prices: 'Black Market prices',
}

const ru: PlusWords = {
  digit: (n) => `Цифра ${n}`,
  equal: 'Все десять вариантов выпадают одинаково часто: 1 из 10.',
  thisOne: 'Этот экземпляр',
  hint: 'Наведите курсор на свойство или нажмите на него, чтобы увидеть все десять вариантов.',
  seeAll: (label) => `${label}: все десять вариантов`,
  effectLabel: 'Эффект',
  effects: { halo: 'Ореол', edge: 'Кант', sheen: 'Блик', corners: 'Уголки', seal: 'Печать', vignette: 'Виньетка', spotlight: 'Прожектор', deco: 'Ар-деко', ticks: 'Засечки', glint: 'Искра' },
  effectNote: 'Он есть только у уникальных, полученных прямо из перехвата: едва заметная деталь на карточке в Тайнике.',
  originLabel: 'Происхождение',
  origins: { intercepted: 'Перехвачен', forged: 'Выкован', commissioned: 'Пожалован', earned: 'Заработан' },
  commissionedNote: 'Пожалованные предметы нельзя обменять: их выдали игроку, и они остаются на его аккаунте.',
  originMeans: {
    intercepted: 'Выпал прямо из перехвата, в том числе из перехвата игрового вечера. Так уникальные предметы появляются реже.',
    interceptedFx: 'Только у перехваченного уникального есть эффект — его пятая цифра.',
    forged: 'Получен в «Улучшении» из других предметов.',
    commissioned: 'Пришёл из подарка, розыгрыша или кода либо выдан нами. Он остаётся на аккаунте, которому его выдали: его нельзя обменять, продать или отдать в «Улучшение».',
    earned: 'Заработан в игре: награда за достижение или событие, например титул ★ игрового вечера или бета-значок.',
  },
  allOrigins: 'Все виды происхождения',
  originIntro: 'У каждой копии видно, как она появилась в игре. Происхождение записывается при создании копии и больше не меняется, даже после обмена или продажи.',
  anims: { reveal: 'Смотреть превращение', celebration: 'Показать празднование', effect: 'Показать эффект' },
  animsA11y: { reveal: 'Посмотреть, как легендарный предмет превращается в этот уникальный', celebration: 'Показать это празднование', effect: 'Показать эффект этого предмета' },
  close: 'Закрыть',
  animError: 'Эта анимация сейчас недоступна. Попробуйте позже.',
  more: 'Об этом экземпляре',
  rarity: 'Редкость',
  type: 'Тип',
  types: { celebration: 'Празднование', wearable: 'Для аватара', border: 'Рамка', backdrop: 'Фон', title: 'Титул' },
  supply: 'Уникальных копий этого предмета',
  inCirculation: (n) => `в обороте: ${n}`,
  lastTraded: 'Последняя сделка',
  never: 'Никогда',
  trading: 'Обмен',
  tradable: 'Можно обменять',
  notYet: 'Пока нельзя обменять',
  neverTradable: 'Обменять нельзя',
  prices: 'Цены Чёрного рынка',
}

const es: PlusWords = {
  digit: (n) => `Dígito ${n}`,
  equal: 'Los diez son igual de probables: 1 de cada 10.',
  thisOne: 'Este Único',
  hint: 'Pasa el cursor por un rasgo o tócalo para ver sus diez valores.',
  seeAll: (label) => `${label}: ver los diez valores`,
  effectLabel: 'Efecto',
  effects: { halo: 'Halo', edge: 'Borde', sheen: 'Brillo', corners: 'Esquineros', seal: 'Lacre', vignette: 'Viñeta', spotlight: 'Foco', deco: 'Deco', ticks: 'Marcas', glint: 'Chispa' },
  effectNote: 'Solo lo tienen los Únicos sacados directamente de una intercepción: un detalle sutil en la carta de la Bóveda.',
  originLabel: 'Procedencia',
  origins: { intercepted: 'Interceptado', forged: 'Forjado', commissioned: 'Otorgado', earned: 'Ganado' },
  commissionedNote: 'Los objetos otorgados no se pueden intercambiar. Se le dieron a un jugador y se quedan en esa cuenta.',
  originMeans: {
    intercepted: 'Salió directamente de una intercepción, incluidas las de Noche de Juegos. Es la forma más rara de conseguir un Único.',
    interceptedFx: 'Solo un Único Interceptado tiene efecto: su quinto número.',
    forged: 'Se obtuvo por canje de otros objetos.',
    commissioned: 'Viene de un regalo, un sorteo o un código, o se lo dimos nosotros. Se queda en la cuenta a la que se le dio y nunca se puede intercambiar, vender ni usar en un canje.',
    earned: 'Se ganó jugando: un premio por un logro o un evento, como un título ★ de Noche de Juegos o el Pin beta.',
  },
  allOrigins: 'Todas las procedencias',
  originIntro: 'Cada copia muestra cómo llegó al juego. Su procedencia se fija al crearse y nunca cambia, ni con un intercambio ni con una venta.',
  anims: { reveal: 'Ver revelación', celebration: 'Ver celebración', effect: 'Reproducir efecto' },
  animsA11y: { reveal: 'Ver cómo el Legendario se convierte en este Único', celebration: 'Ver esta celebración', effect: 'Reproducir el efecto de este objeto' },
  close: 'Cerrar',
  animError: 'Esta animación no está disponible ahora. Inténtalo más tarde.',
  more: 'Sobre este Único',
  rarity: 'Rareza',
  type: 'Tipo',
  types: { celebration: 'Celebración', wearable: 'Objeto de avatar', border: 'Marco', backdrop: 'Fondo', title: 'Título' },
  supply: 'Únicos de este Legendario',
  inCirculation: (n) => `${n} en circulación`,
  lastTraded: 'Último intercambio',
  never: 'Nunca',
  trading: 'Intercambio',
  tradable: 'Intercambiable',
  notYet: 'Aún no intercambiable',
  neverTradable: 'Nunca intercambiable',
  prices: 'Precios del Mercado Negro',
}

const ptBR: PlusWords = {
  digit: (n) => `Dígito ${n}`,
  equal: 'Os dez têm a mesma chance: 1 em 10.',
  thisOne: 'Este Único',
  hint: 'Passe o cursor sobre uma característica ou toque nela para ver os dez valores.',
  seeAll: (label) => `${label}: ver os dez valores`,
  effectLabel: 'Efeito',
  effects: { halo: 'Halo', edge: 'Borda', sheen: 'Lustro', corners: 'Cantoneiras', seal: 'Lacre', vignette: 'Vinheta', spotlight: 'Holofote', deco: 'Deco', ticks: 'Marcas', glint: 'Lampejo' },
  effectNote: 'Só os Únicos tirados direto de uma Interceptação têm um: um detalhe sutil no card do Cofre.',
  originLabel: 'Procedência',
  origins: { intercepted: 'Interceptado', forged: 'Forjado', commissioned: 'Concedido', earned: 'Conquistado' },
  commissionedNote: 'Itens concedidos não podem ser trocados. Eles foram dados a um jogador e ficam nessa conta.',
  originMeans: {
    intercepted: 'Saiu direto de uma interceptação, incluindo as da Noite de Jogos. É o jeito mais raro de ter um Único.',
    interceptedFx: 'Só um Único Interceptado tem efeito: o seu quinto número.',
    forged: 'Feito por fusão de outros itens.',
    commissioned: 'Veio de um presente, um sorteio ou um código, ou foi dado por nós. Fica na conta que o recebeu e nunca pode ser trocado, vendido ou usado numa fusão.',
    earned: 'Conquistado jogando: um prêmio por uma conquista ou um evento, como um título ★ da Noite de Jogos ou o Pin beta.',
  },
  allOrigins: 'Todas as procedências',
  originIntro: 'Cada cópia mostra como entrou no jogo. A procedência é definida quando ela é criada e nunca muda, nem depois de uma troca ou venda.',
  anims: { reveal: 'Ver revelação', celebration: 'Ver comemoração', effect: 'Ver efeito' },
  animsA11y: { reveal: 'Ver o Lendário virar este Único', celebration: 'Ver esta comemoração', effect: 'Ver o efeito deste item' },
  close: 'Fechar',
  animError: 'Esta animação não está disponível agora. Tente de novo mais tarde.',
  more: 'Sobre este Único',
  rarity: 'Raridade',
  type: 'Tipo',
  types: { celebration: 'Comemoração', wearable: 'Item de avatar', border: 'Moldura', backdrop: 'Fundo', title: 'Título' },
  supply: 'Únicos deste Lendário',
  inCirculation: (n) => `${n} em circulação`,
  lastTraded: 'Última troca',
  never: 'Nunca',
  trading: 'Trocas',
  tradable: 'Pode ser trocado',
  notYet: 'Ainda não pode ser trocado',
  neverTradable: 'Nunca pode ser trocado',
  prices: 'Preços do Mercado Negro',
}

const fr: PlusWords = {
  digit: (n) => `Chiffre ${n}`,
  equal: 'Les dix sont aussi probables les uns que les autres : 1 sur 10.',
  thisOne: 'Cet Unique',
  hint: 'Survole ou touche un trait pour voir ses dix valeurs.',
  seeAll: (label) => `${label} : voir les dix valeurs`,
  effectLabel: 'Effet du Coffre',
  effects: { halo: 'Halo', edge: 'Liseré', sheen: 'Reflet', corners: 'Coins photo', seal: 'Sceau', vignette: 'Vignette', spotlight: 'Projecteur', deco: 'Déco', ticks: 'Repères', glint: 'Étincelle' },
  effectNote: 'Seuls les Uniques tirés directement d’une interception en ont un : une touche discrète sur leur carte du Coffre.',
  originLabel: 'Origine',
  origins: { intercepted: 'Intercepté', forged: 'Forgé', commissioned: 'Attribué', earned: 'Gagné' },
  commissionedNote: 'Les objets attribués ne peuvent pas être échangés. Ils ont été offerts à un joueur et restent sur son compte.',
  originMeans: {
    intercepted: 'Sorti directement d’une interception, y compris celles de la Soirée jeux. C’est la façon la plus rare d’obtenir un Unique.',
    interceptedFx: 'Seul un Unique Intercepté a un effet\xa0: son cinquième chiffre.',
    forged: 'Obtenu par fusion d’autres objets.',
    commissioned: 'Vient d’un cadeau, d’un concours ou d’un code, ou a été offert par nous. Il reste sur le compte qui l’a reçu et ne peut jamais être échangé, vendu ni utilisé dans une fusion.',
    earned: 'Gagné en jouant\xa0: la récompense d’un succès ou d’un événement, comme un titre ★ de la Soirée jeux ou le Pin bêta.',
  },
  allOrigins: 'Toutes les origines',
  originIntro: 'Chaque exemplaire montre comment il est arrivé dans le jeu. Son origine est fixée à sa création et ne change jamais, même après un échange ou une vente.',
  anims: { reveal: 'Voir la révélation', celebration: 'Voir la célébration', effect: 'Lancer l’effet' },
  animsA11y: { reveal: 'Voir l’objet Légendaire devenir cet Unique', celebration: 'Voir cette célébration', effect: 'Lancer l’effet de cet objet' },
  close: 'Fermer',
  animError: 'Cette animation n’est pas disponible pour le moment. Réessaie plus tard.',
  more: 'À propos de cet Unique',
  rarity: 'Rareté',
  type: 'Type',
  types: { celebration: 'Célébration', wearable: 'Objet d’avatar', border: 'Cadre', backdrop: 'Fond', title: 'Titre' },
  supply: 'Uniques de ce Légendaire',
  inCirculation: (n) => `${n} en circulation`,
  lastTraded: 'Dernier échange',
  never: 'Jamais',
  trading: 'Échange',
  tradable: 'Échangeable',
  notYet: 'Pas encore échangeable',
  neverTradable: 'Jamais échangeable',
  prices: 'Prix du Marché noir',
}

const id: PlusWords = {
  digit: (n) => `Digit ke-${n}`,
  equal: 'Kesepuluhnya sama peluangnya: 1 dari 10.',
  thisOne: 'Item Unik ini',
  hint: 'Arahkan kursor ke salah satu ciri atau ketuk untuk melihat kesepuluh nilainya.',
  seeAll: (label) => `${label}: lihat kesepuluh nilai`,
  effectLabel: 'Efek Brankas',
  effects: { halo: 'Halo', edge: 'Tepi', sheen: 'Pendar', corners: 'Sudut Foto', seal: 'Segel', vignette: 'Vinyet', spotlight: 'Sorot', deco: 'Deko', ticks: 'Tanda', glint: 'Kerlip' },
  effectNote: 'Hanya item Unik yang didapat langsung dari Sadapan yang punya: sentuhan halus di kartunya di Brankas.',
  originLabel: 'Asal',
  origins: { intercepted: 'Disadap', forged: 'Ditempa', commissioned: 'Dianugerahkan', earned: 'Diraih' },
  commissionedNote: 'Item yang dianugerahkan tidak bisa ditukar. Item ini diberikan kepada seorang pemain dan tetap di akunnya.',
  originMeans: {
    intercepted: 'Keluar langsung dari Sadapan, termasuk Sadapan Malam Permainan. Ini cara yang lebih langka untuk mendapat item Unik.',
    interceptedFx: 'Hanya item Unik yang Disadap yang punya efek: angka kelimanya.',
    forged: 'Dibuat lewat tukar tambah dari item lain.',
    commissioned: 'Berasal dari hadiah, giveaway, atau kode, atau diberikan oleh kami. Item ini tetap di akun penerimanya dan tidak pernah bisa ditukar, dijual, atau dipakai untuk tukar tambah.',
    earned: 'Diraih dengan bermain: hadiah pencapaian atau acara, seperti gelar ★ Malam Permainan atau Pin Beta.',
  },
  allOrigins: 'Semua jenis asal',
  originIntro: 'Setiap salinan menunjukkan bagaimana ia masuk ke permainan. Asalnya ditetapkan saat dibuat dan tidak pernah berubah, bahkan setelah ditukar atau dijual.',
  anims: { reveal: 'Tonton pengungkapan', celebration: 'Putar selebrasi', effect: 'Putar efek' },
  animsA11y: { reveal: 'Tonton item Legendaris berubah menjadi item Unik ini', celebration: 'Putar selebrasi ini', effect: 'Putar efek item ini' },
  close: 'Tutup',
  animError: 'Animasi ini sedang tidak bisa diputar. Coba lagi nanti.',
  more: 'Tentang item Unik ini',
  rarity: 'Kelangkaan',
  type: 'Jenis',
  types: { celebration: 'Selebrasi', wearable: 'Item avatar', border: 'Bingkai', backdrop: 'Latar', title: 'Gelar' },
  supply: 'Item Unik dari Legendaris ini',
  inCirculation: (n) => `${n} beredar`,
  lastTraded: 'Transaksi terakhir',
  never: 'Belum pernah',
  trading: 'Perdagangan',
  tradable: 'Bisa diperdagangkan',
  notYet: 'Belum bisa diperdagangkan',
  neverTradable: 'Tidak bisa diperdagangkan',
  prices: 'Harga Pasar Gelap',
}

const hi: PlusWords = {
  digit: (n) => `अंक ${n}`,
  equal: 'दसों की संभावना बराबर है: 10 में 1।',
  thisOne: 'यह अद्वितीय',
  hint: 'सभी दस मान देखने के लिए किसी गुण पर कर्सर ले जाएँ या उसे टैप करें।',
  seeAll: (label) => `${label}: सभी दस मान देखें`,
  effectLabel: 'तिजोरी इफ़ेक्ट',
  effects: { halo: 'आभा', edge: 'किनारा', sheen: 'झिलमिल', corners: 'फ़ोटो कोने', seal: 'मुहर', vignette: 'विनेट', spotlight: 'स्पॉटलाइट', deco: 'डेको', ticks: 'निशान', glint: 'चिंगारी' },
  effectNote: 'यह सिर्फ़ उन अद्वितीय चीज़ों में होता है जो सीधे इंटरसेप्ट से मिलीं: तिजोरी के कार्ड पर एक हल्की-सी सजावट।',
  originLabel: 'उत्पत्ति',
  origins: { intercepted: 'इंटरसेप्टेड', forged: 'गढ़ा हुआ', commissioned: 'प्रदत्त', earned: 'अर्जित' },
  commissionedNote: 'प्रदत्त चीज़ें ट्रेड नहीं की जा सकतीं। ये किसी खिलाड़ी को दी गई थीं और उसी अकाउंट में रहती हैं।',
  originMeans: {
    intercepted: 'सीधे किसी इंटरसेप्ट से निकला, गेम नाइट इंटरसेप्ट समेत। अद्वितीय आइटम पाने का यह ज़्यादा दुर्लभ तरीका है।',
    interceptedFx: 'सिर्फ़ इंटरसेप्टेड अद्वितीय में इफ़ेक्ट होता है: उसकी पाँचवीं संख्या।',
    forged: 'दूसरी चीज़ों से ट्रेड-अप करके बनाया गया।',
    commissioned: 'किसी तोहफ़े, गिवअवे या कोड से आया, या हमने दिया। यह उसी अकाउंट में रहता है जिसे दिया गया था और कभी ट्रेड, बेचा या ट्रेड-अप में इस्तेमाल नहीं किया जा सकता।',
    earned: 'खेलकर कमाया: किसी उपलब्धि या इवेंट का इनाम, जैसे गेम नाइट का ★ टाइटल या बीटा पिन।',
  },
  allOrigins: 'सभी तरह की उत्पत्ति',
  originIntro: 'हर कॉपी दिखाती है कि वह गेम में कैसे आई। उसकी उत्पत्ति बनते समय तय होती है और कभी नहीं बदलती, ट्रेड या बिक्री के बाद भी नहीं।',
  anims: { reveal: 'खुलासा देखें', celebration: 'जश्न चलाएँ', effect: 'इफ़ेक्ट चलाएँ' },
  animsA11y: { reveal: 'लेजेंडरी चीज़ का इस अद्वितीय चीज़ में बदलना देखें', celebration: 'यह जश्न चलाएँ', effect: 'इस चीज़ का इफ़ेक्ट चलाएँ' },
  close: 'बंद करें',
  animError: 'यह एनिमेशन अभी नहीं चल सकता। बाद में फिर कोशिश करें।',
  more: 'इस अद्वितीय के बारे में',
  rarity: 'दुर्लभता',
  type: 'प्रकार',
  types: { celebration: 'जश्न', wearable: 'अवतार आइटम', border: 'फ़्रेम', backdrop: 'बैकग्राउंड', title: 'टाइटल' },
  supply: 'इस लेजेंडरी के अद्वितीय',
  inCirculation: (n) => `${n} चलन में`,
  lastTraded: 'आख़िरी ट्रेड',
  never: 'कभी नहीं',
  trading: 'ट्रेड',
  tradable: 'ट्रेड हो सकता है',
  notYet: 'अभी ट्रेड नहीं हो सकता',
  neverTradable: 'कभी ट्रेड नहीं हो सकता',
  prices: 'काले बाज़ार के दाम',
}

const bn: PlusWords = {
  digit: (n) => `অঙ্ক ${n}`,
  equal: 'দশটিরই সম্ভাবনা সমান: 10-এ 1।',
  thisOne: 'এই অনন্যটি',
  hint: 'দশটি মানই দেখতে কোনো বৈশিষ্ট্যের ওপর কার্সর রাখুন বা সেটিতে ট্যাপ করুন।',
  seeAll: (label) => `${label}: দশটি মানই দেখুন`,
  effectLabel: 'ভল্ট ইফেক্ট',
  effects: { halo: 'আভা', edge: 'কিনারা', sheen: 'দ্যুতি', corners: 'ফটো কোণ', seal: 'সিলমোহর', vignette: 'ভিনিয়েট', spotlight: 'স্পটলাইট', deco: 'ডেকো', ticks: 'দাগ', glint: 'ফুলকি' },
  effectNote: 'শুধু সরাসরি ইন্টারসেপ্ট থেকে পাওয়া অনন্যগুলোতেই এটি থাকে: ভল্টের কার্ডে হালকা একটা বাড়তি ছোঁয়া।',
  originLabel: 'উৎপত্তি',
  origins: { intercepted: 'ইন্টারসেপ্টেড', forged: 'গড়া', commissioned: 'প্রদত্ত', earned: 'অর্জিত' },
  commissionedNote: 'প্রদত্ত জিনিস ট্রেড করা যায় না। এগুলো কোনো খেলোয়াড়কে দেওয়া হয়েছে এবং সেই অ্যাকাউন্টেই থাকে।',
  originMeans: {
    intercepted: 'সরাসরি কোনো ইন্টারসেপ্ট থেকে বেরিয়েছে, গেম নাইট ইন্টারসেপ্টসহ। অনন্য পাওয়ার এটাই বিরলতর পথ।',
    interceptedFx: 'শুধু ইন্টারসেপ্টেড অনন্যেরই ইফেক্ট থাকে: তার পঞ্চম সংখ্যা।',
    forged: 'অন্য জিনিস দিয়ে ট্রেড-আপ করে বানানো।',
    commissioned: 'উপহার, গিভঅ্যাওয়ে বা কোড থেকে এসেছে, অথবা আমরা দিয়েছি। যে অ্যাকাউন্টকে দেওয়া হয়েছে সেখানেই থাকে, আর কখনো ট্রেড, বিক্রি বা ট্রেড-আপে ব্যবহার করা যায় না।',
    earned: 'খেলে অর্জিত: কোনো অর্জন বা ইভেন্টের পুরস্কার, যেমন গেম নাইটের ★ খেতাব বা বিটা পিন।',
  },
  allOrigins: 'সব ধরনের উৎপত্তি',
  originIntro: 'প্রতিটি কপি দেখায় সেটি গেমে কীভাবে এসেছে। তৈরির সময় উৎপত্তি ঠিক হয় এবং কখনো বদলায় না, ট্রেড বা বিক্রির পরেও না।',
  anims: { reveal: 'প্রকাশ দেখুন', celebration: 'উদযাপন চালান', effect: 'ইফেক্ট চালান' },
  animsA11y: { reveal: 'লেজেন্ডারি জিনিসটির এই অনন্য জিনিসে বদলে যাওয়া দেখুন', celebration: 'এই উদযাপনটি চালান', effect: 'এই জিনিসটির ইফেক্ট চালান' },
  close: 'বন্ধ করুন',
  animError: 'এই অ্যানিমেশনটি এখন চালানো যাচ্ছে না। পরে আবার চেষ্টা করুন।',
  more: 'এই অনন্যটি সম্পর্কে',
  rarity: 'বিরলতা',
  type: 'ধরন',
  types: { celebration: 'উদযাপন', wearable: 'অ্যাভাটারের আইটেম', border: 'ফ্রেম', backdrop: 'ব্যাকগ্রাউন্ড', title: 'খেতাব' },
  supply: 'এই লেজেন্ডারির অনন্য',
  inCirculation: (n) => `${n}টি চালু আছে`,
  lastTraded: 'শেষ ট্রেড',
  never: 'কখনো না',
  trading: 'ট্রেড',
  tradable: 'ট্রেড করা যায়',
  notYet: 'এখনো ট্রেড করা যায় না',
  neverTradable: 'কখনো ট্রেড করা যায় না',
  prices: 'কালোবাজারের দাম',
}

const RLM = '‏'
const ar: PlusWords = {
  digit: (n) => `الرقم ${n}`,
  equal: 'القيم العشر متساوية الاحتمال: 1 من 10.',
  thisOne: 'هذه القطعة',
  hint: 'مرّر المؤشر فوق سمة أو المسها لرؤية قيمها العشر.',
  seeAll: (label) => `${RLM}${label}: عرض القيم العشر`,
  effectLabel: 'تأثير الخزنة',
  effects: { halo: 'هالة', edge: 'حافة', sheen: 'لمعان', corners: 'زوايا الصور', seal: 'ختم', vignette: 'تظليل', spotlight: 'بقعة ضوء', deco: 'آرت ديكو', ticks: 'علامات', glint: 'شرارة' },
  effectNote: 'لا يوجد إلا في القطع الفريدة المسحوبة مباشرةً من ملف: لمسة خفيفة على بطاقتها في الخزنة.',
  originLabel: 'الأصل',
  origins: { intercepted: 'مُعترَض', forged: 'مُصاغ', commissioned: 'مَمنوح', earned: 'مُكتسَب' },
  commissionedNote: 'لا يمكن مبادلة القطع الممنوحة. لقد أُعطيت لأحد اللاعبين وتبقى في حسابه.',
  originMeans: {
    intercepted: 'خرج مباشرةً من ملف، بما في ذلك ملفات ليلة الألعاب. إنها الطريقة الأندر للحصول على قطعة فريدة.',
    interceptedFx: 'لا يملك تأثيرًا إلا الفريد المُعترَض: رقمه الخامس.',
    forged: 'صُنع بمقايضة قطع أخرى.',
    commissioned: 'جاء من هدية أو سحب أو رمز، أو منحناه نحن. يبقى في الحساب الذي مُنح له، ولا يمكن أبدًا مبادلته أو بيعه أو استخدامه في مقايضة.',
    earned: 'اكتُسب باللعب: مكافأة على إنجاز أو حدث، مثل لقب ★ من ليلة الألعاب أو دبوس بيتا.',
  },
  allOrigins: 'كل أنواع الأصل',
  originIntro: 'تعرض كل نسخة كيف دخلت اللعبة. يُحدَّد أصلها عند صنعها ولا يتغير أبدًا، حتى بعد مبادلتها أو بيعها.',
  anims: { reveal: 'مشاهدة الكشف', celebration: 'تشغيل الاحتفال', effect: 'تشغيل التأثير' },
  animsA11y: { reveal: 'مشاهدة تحوّل القطعة الأسطورية إلى هذه القطعة الفريدة', celebration: 'تشغيل هذا الاحتفال', effect: 'تشغيل تأثير هذه القطعة' },
  close: 'إغلاق',
  animError: 'لا يمكن تشغيل هذه الحركة الآن. حاول مرة أخرى لاحقًا.',
  more: 'عن هذه القطعة الفريدة',
  rarity: 'الندرة',
  type: 'النوع',
  types: { celebration: 'احتفال', wearable: 'عنصر للصورة الرمزية', border: 'إطار', backdrop: 'خلفية', title: 'لقب' },
  supply: 'القطع الفريدة من هذه القطعة الأسطورية',
  inCirculation: (n) => `${n} متداولة`,
  lastTraded: 'آخر مبادلة',
  never: 'لم يحدث',
  trading: 'المبادلة',
  tradable: 'قابلة للمبادلة',
  notYet: 'غير قابلة للمبادلة بعد',
  neverTradable: 'غير قابلة للمبادلة أبدًا',
  prices: 'أسعار السوق السوداء',
}

const zh: PlusWords = {
  digit: (n) => `第 ${n} 位`,
  equal: '十种取值的概率相同：各占 1/10。',
  thisOne: '这一件',
  hint: '将鼠标悬停在某项特征上或轻点它，即可查看全部十种取值。',
  seeAll: (label) => `${label}：查看全部十种取值`,
  effectLabel: '宝库特效',
  effects: { halo: '光晕', edge: '描边', sheen: '光泽', corners: '包角', seal: '火漆印', vignette: '暗角', spotlight: '聚光灯', deco: '装饰艺术', ticks: '刻度', glint: '星芒' },
  effectNote: '只有直接从密函中开出的唯一物品才有：宝库卡面上一抹淡淡的点缀。',
  originLabel: '来历',
  origins: { intercepted: '截获', forged: '锻造', commissioned: '授予', earned: '赢得' },
  commissionedNote: '授予物品无法交易。它们是赠予某位玩家的，会一直留在该账号里。',
  originMeans: {
    intercepted: '直接从密函中开出，包括游戏之夜密函。这是获得唯一物品更稀有的途径。',
    interceptedFx: '只有截获的唯一物品带有特效：它的第五位数字。',
    forged: '用其他物品合成升级而来。',
    commissioned: '来自礼物、赠送活动或兑换码，或由我们发放。它会一直留在获赠的账号里，永远不能交易、出售或用于合成升级。',
    earned: '靠游戏赢得：成就或活动的奖励，比如游戏之夜的 ★ 称号或内测徽章。',
  },
  allOrigins: '全部来历类型',
  originIntro: '每件副本都会显示它是怎么进入游戏的。来历在生成时就定下，之后永不改变，交易或出售后也一样。',
  anims: { reveal: '观看揭晓', celebration: '播放庆祝动画', effect: '播放特效' },
  animsA11y: { reveal: '观看传说物品变成这件唯一物品', celebration: '播放这段庆祝动画', effect: '播放这件物品的特效' },
  close: '关闭',
  animError: '此动画暂时无法播放，请稍后再试。',
  more: '关于这件唯一物品',
  rarity: '稀有度',
  type: '类型',
  types: { celebration: '庆祝', wearable: '头像物品', border: '边框', backdrop: '背景', title: '称号' },
  supply: '此传说物品的唯一物品',
  inCirculation: (n) => `流通中 ${n} 件`,
  lastTraded: '最近一次交易',
  never: '从未',
  trading: '交易',
  tradable: '可交易',
  notYet: '暂不可交易',
  neverTradable: '不可交易',
  prices: '黑市价格',
}

const W: Record<LangCode, PlusWords> = { en, ru, es, 'pt-BR': ptBR, fr, id, hi, bn, ar, 'zh-Hans': zh }

export const plusWords = (lang: LangCode): PlusWords => W[lang] ?? en

// ------------------------------------------------------------------ a special code (Blackout's Eclipse)

/**
 * An item's special code (app lib/unique/backdropAttributes BACKDROP_SPECIALS, lib/unique/attributes uniqueSpecial): a
 * rare reading of several digits with a look of its own, listed on the certificate after the four. Blackout's Eclipse:
 * its first, third and fourth digits match (1 copy in 100). Words: the app's localization/translations/
 * afterHoursBackdrop.ts (unique.attribute.special, unique.values.special.eclipse, and the last sentence of
 * item_glossary.blackout_variants, its rule).
 */
type SpecialWords = { label: string; value: string; rule: string }
const ECLIPSE: Record<LangCode, SpecialWords> = {
  en: { label: 'Special', value: 'Eclipse', rule: 'When the first, third and fourth digits match (1 copy in 100), it is an Eclipse.' },
  es: { label: 'Especial', value: 'Eclipse', rule: 'Si el primer, el tercer y el cuarto dígito coinciden (1 copia de cada 100), es un Eclipse.' },
  ru: { label: 'Особая примета', value: 'Затмение', rule: 'Если первая, третья и четвёртая цифры совпадают (1 копия из 100), это Затмение.' },
  'zh-Hans': { label: '特殊', value: '日食', rule: '第一、第三、第四位相同时（每 100 份中 1 份），就是日食。' },
  hi: { label: 'खास', value: 'ग्रहण', rule: 'जब पहला, तीसरा और चौथा अंक एक जैसे हों (100 में 1 प्रति), तो यह ग्रहण होता है।' },
  ar: { label: 'مميّز', value: 'كسوف', rule: 'إذا تطابق الرقم الأول والثالث والرابع (نسخة واحدة من كل 100) فهو كسوف.' },
  fr: { label: 'Particularité', value: 'Éclipse', rule: "Quand la première, la troisième et la quatrième décimales sont identiques (1 exemplaire sur 100), c'est une Éclipse." },
  bn: { label: 'বিশেষ', value: 'গ্রহণ', rule: 'প্রথম, তৃতীয় আর চতুর্থ অঙ্ক এক হলে (100টিতে 1টি কপি) এটি গ্রহণ।' },
  'pt-BR': { label: 'Especial', value: 'Eclipse', rule: 'Quando o primeiro, o terceiro e o quarto dígitos são iguais (1 cópia em 100), é um Eclipse.' },
  id: { label: 'Spesial', value: 'Gerhana', rule: 'Jika angka pertama, ketiga, dan keempat sama (1 dari 100 salinan), itu Gerhana.' },
}

/** The items with a special code, and the copy test (the float's first six digits, as the look reads them). */
const SPECIALS: Readonly<Record<string, { words: Record<LangCode, SpecialWords>; test: (d: number[]) => boolean }>> = {
  background_back_room: { words: ECLIPSE, test: (d) => d[0] === d[2] && d[0] === d[3] },
}

/** The item's special code's words (null: none), and whether this copy is one. */
export function specialOf(item: string, float: string, lang: LangCode): (SpecialWords & { is: boolean }) | null {
  const s = Object.prototype.hasOwnProperty.call(SPECIALS, item) ? SPECIALS[item] : null
  if (!s) return null
  const d = (float.split('.')[1] ?? '').replace(/\D/g, '').padEnd(6, '0').slice(0, 6).split('').map(Number)
  return { ...(s.words[lang] ?? s.words.en), is: s.test(d) }
}
