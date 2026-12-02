/**
 * The Market's notes (market-info-1202, owner Dec 2): what a word on the Market means, shown when a reader hovers,
 * taps or focuses it (../InfoTip), and the item page's "About this item" panels. Only what the app and the help center
 * already say (the app's Black Market, Intercepts, Trade Up and trading rules: help/locales #black-market-fees,
 * #trade-protection, #who-can-trade, #intercepts, #earn-intercepts, #game-night-intercepts, #duplicates; the price
 * rules: lib/market), in each language's own words for the app's names (the help center's). No money, no buying with
 * money, no launch date. English and Russian here, the other eight in ./locales.
 */
import type { LangCode } from '../../../i18n'
import { pageTable } from '../../../i18n/pageTable'

const en = {
  /** The four figures at the top of the Market's home page. */
  stats: {
    priced: (n: number) => `Items that have a Black Market price now. An item gets one once at least ${n} trades between at least 3 different pairs of players make it.`,
    trades1d: 'Black Market sales so far today. A day starts at midnight UTC.',
    trades30d: 'Black Market sales in the last 30 days.',
    intel30d: 'The Intel players paid in Black Market sales in the last 30 days. Intel is the game’s own currency, earned by playing. It has no cash value.',
  },
  /** Market Movers' four lists (a board's title, a list's number column). */
  lists: {
    rises: 'How much the price went up in the time you pick: the price now against the price at the start. Only an item with a price at both ends is listed.',
    falls: 'How much the price went down in the time you pick: the price now against the price at the start. Only an item with a price at both ends is listed.',
    traded: 'How many times the item sold on the Black Market in the time you pick.',
    valuable: 'The Intel players paid for the item in the time you pick, all its sales added up.',
  },
  /** The window chips' own word, before them, and what they mean. */
  windowLabel: 'Time',
  windows: 'Today compares the price with yesterday’s; 7, 30, 90 and 180 days compare it with the price that many days ago. Sales and Intel count over the same days.',
  /** A table's Price column. */
  price: (n: number) => `The middle (median) Intel paid in the last 7 days of sales, or 30 or 90 days when there are few. A dash: fewer than ${n} trades in 90 days, so no price yet.`,
  /** The rarity ladder, most common first: `ladder` is the six names joined by `join`. */
  rarity: (ladder: string) => `Rarity, most common first: ${ladder}. The rarer an item, the less often it comes out of an Intercept. 5 spare copies of one rarity trade up into 1 random item of the next.`,
  join: ', ',
  /** An unopened Intercept's tag ("Unopened"). */
  sealed: 'A sealed Intercept, sold by tier. It opens into one random item, and the higher the tier, the better the odds. The app shows the exact odds before you open one.',
  item: {
    price: (n: number) => `The middle (median) of what players paid in the last 7 days, each pair of accounts counted once a day, so one odd sale can’t move it. With fewer than ${n} trades or 3 pairs in 7 days, the last 30, then 90 days. Trades between linked accounts never count.`,
    guide: 'The guide price the app shows for this item on the Black Market.',
    floor: 'What one spare copy shreds for in the app. No Black Market offer can go below it.',
    floorSealed: 'The average its tier shreds for. No Black Market offer can go below it.',
    changes: {
      today: 'The price now against yesterday’s. The smaller number is the change in Intel.',
      m1: 'The price now against the price 30 days ago. The smaller number is the change in Intel.',
      m3: 'The price now against the price 90 days ago. The smaller number is the change in Intel.',
      m6: 'The price now against the price 180 days ago. The smaller number is the change in Intel.',
    },
    chart: (n: number) => `The line is the item’s price each day. A dot is that day’s own middle price, on days with at least ${n} trades from 3 pairs of players. The bars count each day’s sales. Days are UTC.`,
    stats: {
      trades7: 'Black Market sales of this item in the last 7 days.',
      trades30: 'Black Market sales of this item in the last 30 days.',
      value30: 'The Intel paid for this item in the last 30 days, all its sales added up.',
      trades180: 'Black Market sales of this item in the last 180 days.',
    },
  },
  about: {
    title: 'About this item',
    titleSealed: 'About this Intercept',
    set: 'Set',
    setName: { series: 'Series 1', gn: 'After Hours' },
    setTip: {
      series: 'The Intercepts set this item is in. It comes out of the five Intercept tiers, from Restricted to Enigma.',
      gn: 'Game Night’s own set: 14 card-room items for your agent that no other Intercept holds.',
    },
    get: 'How to get it',
    getSeries: [
      'Open an Intercept. You earn them by playing: every 10 Play Online wins give you 5, and your first Play Online game of the day gives you one.',
      'The higher the tier, the better the odds. The app shows the exact odds before you open one.',
    ],
    getGn: [
      'Open a Game Night Intercept. Get them with Game Night Intel, which your Game Night games earn, on the Game Night tab in Compete.',
      'No other Intercept holds this item. The app shows the exact odds before you open one.',
    ],
    /** `below`: the rarity under this one, by name. */
    tradeUp: (below: string) => `Trade Up, in the Vault: 5 spare copies of the rarity below (${below}) give you 1 random item of this rarity.`,
    tradeUpGn: (below: string) => `Trade Up, on the Game Night tab: 5 spare After Hours copies of the rarity below (${below}) give you 1 random After Hours item of this rarity.`,
    buy: 'Buy it on the Black Market, in the app’s Vault, for Intel. The Black Market is for adults only.',
    trade: 'Trading',
    tradeLines: [
      'Adults who can trade sell it on the Black Market, and players who can trade swap it with friends.',
      'Copies from a code, a gift or the welcome Intercept stay with the account: they carry a gift mark and can’t be traded or sold.',
      'What you get in a trade is protected for 7 days: you can wear it at once, but you can’t trade it, shred it or trade it up yet. A Black Market sale is final at once.',
      'Each item sold on the Black Market costs a 2% fee (at least 1 Intel, at most 5,000 Intel), which is removed from the game.',
    ],
    uniques: 'Uniques',
    uniqueLines: [
      '10 spare Legendary copies trade up into a Unique: one of the 10 becomes a one-of-one copy, with its own colour, pattern and serial number.',
      'Each Unique sells on its own in Rare Finds, so it has no market price.',
    ],
    uniqueLink: 'See its Uniques in the Archive',
    sealedWhat: 'What it is',
    sealedSeries: [
      'A sealed Intercept of this tier. It opens into one random item for your agent or your profile.',
      'The higher the tier, the better the odds. The app shows the exact odds before you open one.',
    ],
    sealedGn: [
      'A Game Night Intercept. It opens into one random item of After Hours, Game Night’s own set.',
      'The app shows the exact odds before you open one.',
    ],
    sealedGetSeries: [
      'Earn them by playing: every 10 Play Online wins give you 5, your first Play Online game of the day gives you one, and every 7th day in a row adds one Secret or better.',
      'Private rooms don’t give Intercepts.',
    ],
    sealedGetGn: ['Get them with Game Night Intel, which your Game Night games earn, on the Game Night tab in Compete.'],
    sealedTrade: [
      'Adults can sell unopened Intercepts on the Black Market, by tier, and put them in trades.',
      'One you get in a trade stays sealed for 7 days: you can’t open it, trade it or list it yet.',
      'Intercepts from a code, a gift or the welcome Intercept stay with the account, and so does what comes out of them.',
    ],
  },
}

export type MarketInfo = typeof en

const ru: MarketInfo = {
  stats: {
    priced: (n: number) => `Предметы, у которых сейчас есть цена на Чёрном рынке. Цена появляется, когда наберётся минимум ${n} сделок между хотя бы тремя разными парами игроков.`,
    trades1d: 'Продажи на Чёрном рынке за сегодня. Сутки начинаются в полночь по UTC.',
    trades30d: 'Продажи на Чёрном рынке за последние 30 дней.',
    intel30d: 'Сколько разведданных игроки заплатили на Чёрном рынке за последние 30 дней. Разведданные — внутриигровая валюта, их зарабатывают игрой. Денежной стоимости у них нет.',
  },
  lists: {
    rises: 'На сколько выросла цена за выбранный срок: нынешняя цена против цены в начале срока. В список попадают только предметы, у которых цена есть на обоих концах.',
    falls: 'На сколько упала цена за выбранный срок: нынешняя цена против цены в начале срока. В список попадают только предметы, у которых цена есть на обоих концах.',
    traded: 'Сколько раз предмет продали на Чёрном рынке за выбранный срок.',
    valuable: 'Сколько разведданных игроки заплатили за предмет за выбранный срок — все его продажи вместе.',
  },
  windowLabel: 'Срок',
  windows: '«Сегодня» сравнивает цену со вчерашней; 7, 30, 90 и 180 дней — с ценой столько же дней назад. Продажи и разведданные считаются за те же дни.',
  price: (n: number) => `Медиана (середина) уплаченных разведданных по продажам за последние 7 дней, а если продаж мало — за 30 или 90. Прочерк — меньше ${n} сделок за 90 дней, поэтому цены пока нет.`,
  rarity: (ladder: string) => `Редкость, от самой частой: ${ladder}. Чем реже предмет, тем реже он выпадает из перехвата. 5 дубликатов одной редкости можно улучшить до 1 случайного предмета следующей.`,
  join: ', ',
  sealed: 'Запечатанный перехват; продаётся по грифу. В нём один случайный предмет, и чем выше гриф, тем лучше шансы. Приложение показывает точные шансы до того, как вы его вскроете.',
  item: {
    price: (n: number) => `Медиана (середина) того, что платили игроки за последние 7 дней; каждая пара аккаунтов считается раз в день, поэтому одна необычная сделка цену не сдвинет. Если за 7 дней меньше ${n} сделок или трёх пар — берутся 30, затем 90 дней. Сделки между связанными аккаунтами не учитываются.`,
    guide: 'Ориентир цены, который приложение показывает для этого предмета на Чёрном рынке.',
    floor: 'Сколько разведданных даёт разбор одного дубликата в приложении. Ни одна заявка на Чёрном рынке не может быть ниже.',
    floorSealed: 'Средний разбор предметов его грифа. Ни одна заявка на Чёрном рынке не может быть ниже.',
    changes: {
      today: 'Нынешняя цена против вчерашней. Число поменьше — изменение в разведданных.',
      m1: 'Нынешняя цена против цены 30 дней назад. Число поменьше — изменение в разведданных.',
      m3: 'Нынешняя цена против цены 90 дней назад. Число поменьше — изменение в разведданных.',
      m6: 'Нынешняя цена против цены 180 дней назад. Число поменьше — изменение в разведданных.',
    },
    chart: (n: number) => `Линия — цена предмета по дням. Точка — медиана самого дня, в дни, когда было не меньше ${n} сделок от трёх пар игроков. Столбики — число продаж за день. Дни считаются по UTC.`,
    stats: {
      trades7: 'Продажи этого предмета на Чёрном рынке за последние 7 дней.',
      trades30: 'Продажи этого предмета на Чёрном рынке за последние 30 дней.',
      value30: 'Сколько разведданных заплатили за этот предмет за последние 30 дней — все продажи вместе.',
      trades180: 'Продажи этого предмета на Чёрном рынке за последние 180 дней.',
    },
  },
  about: {
    title: 'Об этом предмете',
    titleSealed: 'Об этом перехвате',
    set: 'Набор',
    setName: { series: 'Серия 1', gn: 'After Hours' },
    setTip: {
      series: 'Набор перехватов, в который входит предмет. Он выпадает из перехватов всех пяти грифов — от «Ограничено» до «Энигмы».',
      gn: 'Собственный набор игрового вечера: 14 предметов в духе карточного зала для вашего агента, которых нет ни в одном другом перехвате.',
    },
    get: 'Как получить',
    getSeries: [
      'Вскрыть перехват. Их зарабатывают игрой: каждые 10 побед в «Играть онлайн» дают 5 перехватов, а первая игра дня в «Играть онлайн» — ещё один.',
      'Чем выше гриф, тем лучше шансы. Приложение показывает точные шансы до того, как вы вскроете перехват.',
    ],
    getGn: [
      'Вскрыть перехват игрового вечера. Их покупают за разведданные игрового вечера, которые приносят партии игрового вечера, — в «Соревнованиях», на вкладке «Игровой вечер».',
      'Ни в одном другом перехвате этого предмета нет. Приложение показывает точные шансы до того, как вы вскроете перехват.',
    ],
    tradeUp: (below: string) => `«Улучшение» в «Тайнике»: 5 дубликатов редкости ниже («${below}») дают 1 случайный предмет этой редкости.`,
    tradeUpGn: (below: string) => `«Улучшение» на вкладке «Игровой вечер»: 5 дубликатов After Hours редкости ниже («${below}») дают 1 случайный предмет After Hours этой редкости.`,
    buy: 'Купить на Чёрном рынке, в «Тайнике» приложения, за разведданные. Чёрный рынок — только для взрослых.',
    trade: 'Обмен и продажа',
    tradeLines: [
      'Взрослые, которым открыт обмен, продают предмет на Чёрном рынке, а игроки, которым открыт обмен, меняются им с друзьями.',
      'Копии из кода, подарка или приветственного перехвата остаются на аккаунте: у них подарочная метка, их нельзя обменять или продать.',
      'Полученное при обмене 7 дней под защитой: предмет можно надеть сразу, но пока нельзя обменять, разобрать или отдать в «Улучшение». Продажа на Чёрном рынке окончательна сразу.',
      'С каждого проданного на Чёрном рынке предмета берётся комиссия 2 % (не меньше 1 и не больше 5000 разведданных), и она уходит из игры.',
    ],
    uniques: 'Уникальные',
    uniqueLines: [
      '10 легендарных дубликатов можно улучшить до уникального предмета: одна из 10 копий становится единственной в своём роде — со своим цветом, узором и серийным номером.',
      'Каждый уникальный предмет продаётся отдельно в «Редких находках», поэтому рыночной цены у него нет.',
    ],
    uniqueLink: 'Его уникальные копии в Архиве',
    sealedWhat: 'Что это',
    sealedSeries: [
      'Запечатанный перехват этого грифа. В нём один случайный предмет для вашего агента или профиля.',
      'Чем выше гриф, тем лучше шансы. Приложение показывает точные шансы до того, как вы его вскроете.',
    ],
    sealedGn: [
      'Перехват игрового вечера. В нём один случайный предмет из After Hours — собственного набора игрового вечера.',
      'Приложение показывает точные шансы до того, как вы его вскроете.',
    ],
    sealedGetSeries: [
      'Их зарабатывают игрой: каждые 10 побед в «Играть онлайн» дают 5 перехватов, первая игра дня в «Играть онлайн» — ещё один, а каждый 7-й день подряд добавляет перехват с грифом «Секретно» или выше.',
      'Приватные комнаты перехватов не дают.',
    ],
    sealedGetGn: ['Их покупают за разведданные игрового вечера, которые приносят партии игрового вечера, — в «Соревнованиях», на вкладке «Игровой вечер».'],
    sealedTrade: [
      'Взрослые могут продавать невскрытые перехваты на Чёрном рынке, по грифу, и добавлять их в обмены.',
      'Перехват, полученный при обмене, 7 дней остаётся запечатанным: его пока нельзя вскрыть, обменять или выставить на продажу.',
      'Перехваты из кода, подарка или приветственный перехват остаются на аккаунте — как и то, что из них выпадет.',
    ],
  },
}

const table = pageTable<MarketInfo>({ en, ru }, import.meta.glob<{ default: MarketInfo }>('./locales/*.ts'))

export function marketInfo(lang: LangCode): MarketInfo {
  return table(lang)
}
