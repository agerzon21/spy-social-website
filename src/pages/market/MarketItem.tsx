import { Suspense, useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useParams } from 'react-router-dom'
import { FaFlask } from 'react-icons/fa6'
import Link from '../../components/SiteLink'
import { categoryOf, changeOf, type MarketDay, type MarketItem as Item } from '../../lib/market'
import { Change, ItemMeta, ItemThumb, MarketPage, MarketState, Price } from './MarketBits'
import { lazyPage } from '../../lib/lazyPage'
import { compact, fmt, useMarketItem, useMarketLines, useMarketWords } from './useMarket'
import { lineOf } from '../../lib/marketArt'
import { fetchUniques } from '../../lib/archive'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { InfoTip } from './InfoTip'
import { isSealed, rarityBelow, setOf } from './facts'
import a from '../archive/archive.module.css'
import s from './market.module.css'

const RANGES = ['30', '90', '180'] as const

// The charts are their own chunk (speed-1111): the picture and the price paint first; the charts follow, in a box their
// own height so nothing below them moves when they arrive. A chunk lost to a deploy reloads the page (lib/lazyPage).
const ItemCharts = lazyPage(() => import('./MarketCharts'))

/**
 * The window's every day, oldest first, ending on the server's today (page.at, UTC): the server's day where it has one,
 * else a day with no trade and no price (a quiet day is a real zero, never a made-up number).
 */
function windowDays(days: MarketDay[], count: number, at: string): MarketDay[] {
  const by = new Map(days.map((d) => [d.d.slice(0, 10), d]))
  const end = Date.parse(`${at.slice(0, 10)}T00:00:00Z`)
  const out: MarketDay[] = []
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(end - i * 86_400_000).toISOString().slice(0, 10)
    out.push(by.get(d) ?? { d, n: 0, a: null, p: null })
  }
  return out
}

/** One item: its price, its changes (today, 1, 3, 6 months), the graph with a 1 / 3 / 6-month switch and its trades. */
const MarketItem = () => {
  const { w, info, locale } = useMarketWords()
  const { code = '' } = useParams()
  const { page, state, retry } = useMarketItem(code)
  const lines = useMarketLines()
  const [range, setRange] = useState<(typeof RANGES)[number]>('90')
  const it: Item | null = page?.item ?? null
  const days = useMemo(() => (page ? windowDays(page.days, Number(range), page.at) : []), [page, range])

  return (
    <MarketPage head={page}>
      {it ? (
        <Helmet>
          <title>{`${it.nm} · ${w.name} · SpySocial`}</title>
        </Helmet>
      ) : null}
      <ol className={a.crumbs}>
        <li><Link to="/market">{w.nav.market}</Link></li>
        {it ? <li><Link to={`/market/catalogue/${categoryOf(it)}`}>{w.categories[categoryOf(it)]}</Link></li> : null}
        {it ? <li>{it.nm}</li> : null}
      </ol>
      {state === 'loading' ? <div className={a.loading} aria-busy="true" /> : null}
      {state === 'soon' || state === 'busy' ? <MarketState kind={state} onRetry={retry} /> : null}
      {state === 'ok' && !it ? (
        <div className={a.empty}>
          {/* No such item: answered with 200 like every route, so kept out of search (site sweep Nov 12). */}
          <Helmet>
            <meta name="robots" content="noindex" />
          </Helmet>
          <p style={{ margin: 0 }}>{w.item.notFound}</p>
          <Link to="/market/catalogue" className={`${a.linkBtn} ${s.notFoundLink}`}>{w.item.notFoundLink}</Link>
        </div>
      ) : null}
      {it ? (
        <>
          {it.demo ? (
            <p className={`${a.notice} ${s.sample}`} role="note">
              <FaFlask aria-hidden focusable={false} />
              <span>{w.demoNote}</span>
            </p>
          ) : null}
          <header className={s.itemHead}>
            <div className={s.itemStage}>
              <ItemThumb it={it} size="lg" />
            </div>
            <div className={s.itemInfo}>
              <ItemMeta it={it} tip />
              <h1 className={s.itemTitle}>{it.nm}</h1>
              {lineOf(lines, it) ? <p className={s.itemLine}>{lineOf(lines, it)}</p> : null}
              <div className={s.priceBox}>
                <span className={s.priceLabel}><InfoTip tip={info.item.price(page?.min_trades ?? 5)}>{w.item.price}</InfoTip></span>
                <Price n={it.p} big />
                {it.p != null ? <span className={s.priceNote}>{w.item.priceNote}</span> : <p className={s.priceNote}>{w.noPriceLong(page?.min_trades ?? 5)}</p>}
              </div>
              <dl className={s.facts}>
                {it.g != null ? (
                  <div>
                    <dt><InfoTip tip={info.item.guide}>{w.item.guide}</InfoTip></dt>
                    <dd>{fmt(it.g, locale)} <small className={s.factUnit}>{w.intel}</small></dd>
                  </div>
                ) : null}
                {it.s != null ? (
                  <div>
                    <dt><InfoTip tip={isSealed(it) ? info.item.floorSealed : info.item.floor}>{w.item.floor}</InfoTip></dt>
                    <dd>{fmt(it.s, locale)} <small className={s.factUnit}>{w.intel}</small></dd>
                  </div>
                ) : null}
                {/* Its set (market-info-1202): Series 1 or Game Night's After Hours, as the app's Trade Up names them. */}
                {!isSealed(it) ? (
                  <div>
                    <dt><InfoTip tip={info.about.setTip[setOf(it)]}>{info.about.set}</InfoTip></dt>
                    <dd>{info.about.setName[setOf(it)]}</dd>
                  </div>
                ) : null}
              </dl>
              <p className={s.tradeIt}>{w.item.tradeIt}</p>
            </div>
          </header>

          {it.p != null ? (
            <dl className={s.changes}>
              {(
                [
                  [w.item.changes.today, it.b?.[0], info.item.changes.today],
                  [w.item.changes.m1, it.b?.[2], info.item.changes.m1],
                  [w.item.changes.m3, it.b?.[3], info.item.changes.m3],
                  [w.item.changes.m6, it.b?.[4], info.item.changes.m6],
                ] as const
              ).map(([label, before, tip]) => {
                const f = changeOf(it.p, before)
                return (
                  <div key={label} className={s.changeCell}>
                    <dt><InfoTip tip={tip}>{label}</InfoTip></dt>
                    <dd>
                      <Change f={f} big />
                      {before != null && it.p != null ? (
                        <span className={s.changeAbs}>
                          {it.p - before > 0 ? '+' : it.p - before < 0 ? '−' : ''}
                          {fmt(Math.abs(it.p - before), locale)}
                        </span>
                      ) : null}
                    </dd>
                  </div>
                )
              })}
            </dl>
          ) : null}

          {page ? (
            <section className={s.chartSection} aria-labelledby="item-chart">
              <h2 id="item-chart" className={s.chartTitleBig}><InfoTip tip={info.item.chart(page.min_trades)}>{w.item.chart}</InfoTip></h2>
              {/* The time switch above both charts, as the Grand Exchange's: 1 month, 3 months, 6 months. */}
              <div className={s.rangeTabs} role="group" aria-label={w.item.chart}>
                {RANGES.map((r) => (
                  <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}>
                    {w.item.chartRanges[r]}
                  </button>
                ))}
              </div>
              <Suspense fallback={<div className={s.chartWait} aria-busy="true" />}>
                <ItemCharts days={days} minTrades={page.min_trades} />
              </Suspense>
            </section>
          ) : null}

          {it.v ? (
            // A grid of figures, as on the Archive's item page (a <dl> may not hold <b> / <span> directly: axe definition-list).
            <div className={`${a.summary} ${s.itemStats}`}>
              {(
                [
                  [it.v[1], w.item.stats.trades7, info.item.stats.trades7],
                  [it.v[2], w.item.stats.trades30, info.item.stats.trades30],
                  [it.x?.[2] ?? null, w.item.stats.value30, info.item.stats.value30],
                  [it.v[4], w.item.stats.trades180, info.item.stats.trades180],
                ] as const
              ).map(([n, label, tip]) => (
                <div key={label}>
                  <b title={n != null ? fmt(n, locale) : undefined}>{n == null ? '—' : n >= 100_000 ? compact(n, locale) : fmt(n, locale)}</b>
                  <span><InfoTip tip={tip}>{label}</InfoTip></span>
                </div>
              ))}
            </div>
          ) : null}

          <ItemAbout it={it} />
        </>
      ) : null}
    </MarketPage>
  )
}

/**
 * "About this item" (market-info-1202, owner Dec 2: "for individual items, show more ... take what's already in the
 * game"): how it comes (its set's Intercepts, a Trade Up, the Black Market), how it trades, and a Legendary's Uniques
 * with a link to them in the Archive (only when the Archive has some). An unopened Intercept: what it is, how it comes,
 * how it trades. The app's rules only (./info).
 */
function ItemAbout({ it }: { it: Item }) {
  const { w, info } = useMarketWords()
  const A = info.about
  const sealed = isSealed(it)
  const set = setOf(it)
  const below = sealed ? null : rarityBelow(it.r)
  const legendary = !sealed && it.r === 'legendary'
  // The Archive's Uniques of this Legendary (its list is cached a minute and shared with the Archive's pages).
  const [uniques, setUniques] = useState(false)
  useEffect(() => {
    if (!legendary) return
    let live = true
    const kind = it.k === 'title' ? 'title' : 'avatar'
    fetchUniques()
      .then((l) => live && setUniques(!!l?.items.some((u) => u.item_code === it.i && u.item_kind === kind && u.minted > u.burned)))
      .catch(() => undefined)
    return () => {
      live = false
    }
  }, [legendary, it.i, it.k])

  const cards: { key: string; title: string; lines: string[]; link?: { to: string; text: string } }[] = sealed
    ? [
        { key: 'what', title: A.sealedWhat, lines: set === 'gn' ? A.sealedGn : A.sealedSeries },
        { key: 'get', title: A.get, lines: set === 'gn' ? A.sealedGetGn : A.sealedGetSeries },
        { key: 'trade', title: A.trade, lines: A.sealedTrade },
      ]
    : [
        {
          key: 'get',
          title: A.get,
          lines: [
            ...(set === 'gn' ? A.getGn : A.getSeries),
            ...(below ? [(set === 'gn' ? A.tradeUpGn : A.tradeUp)(w.rarity[below] ?? below)] : []),
            A.buy,
          ],
        },
        { key: 'trade', title: A.trade, lines: A.tradeLines },
        ...(legendary
          ? [{ key: 'uniques', title: A.uniques, lines: A.uniqueLines, link: uniques ? { to: `/archive/uniques?item=${encodeURIComponent(it.i)}`, text: A.uniqueLink } : undefined }]
          : []),
      ]

  return (
    <section className={s.about} aria-labelledby="item-about">
      <DisplayHeading id="item-about" size={3}>{sealed ? A.titleSealed : A.title}</DisplayHeading>
      <div className={s.aboutGrid}>
        {cards.map((c) => (
          <div key={c.key} className={s.aboutCard}>
            <h3>{c.title}</h3>
            <ul>
              {c.lines.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            {c.link ? <Link to={c.link.to} className={s.aboutLink}>{c.link.text}</Link> : null}
          </div>
        ))}
      </div>
    </section>
  )
}

export default MarketItem
