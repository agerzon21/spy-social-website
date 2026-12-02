import { useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Navigate, useParams } from 'react-router-dom'
import Link from '../../components/SiteLink'
import { sitePath } from '../../lib/siteHost'
import DisplayHeading from '../../components/ui/DisplayHeading'
import Eyebrow from '../../components/ui/Eyebrow'
import { CATEGORIES, categoryOf, itemChange, type Category, type MarketItem } from '../../lib/market'
import { ItemTable, MarketPage, MarketSearch, MarketState, RarityTip } from './MarketBits'
import { useMarketLines, useMarketList, useMarketWords } from './useMarket'
import { CATEGORY_ICON } from './icons'
import a from '../archive/archive.module.css'
import s from './market.module.css'

const SHOWN = 100
const RARITIES = ['common', 'uncommon', 'rare', 'epic', 'mythic', 'legendary'] as const

/** An item's 30-day change, unsigned, or -1 without one (sorts last). */
const absChange = (it: MarketItem) => {
  const c = itemChange(it, '30d')
  return c == null ? -1 : Math.abs(c)
}
type Sort = 'traded' | 'price' | 'change' | 'name'

/** Every shelf with its count (/market/catalogue), or one shelf's items (/market/catalogue/:cat): at most 100 shown. */
const MarketCatalogue = () => {
  const { w } = useMarketWords()
  const lines = useMarketLines()
  const { cat } = useParams()
  const { list, state, retry } = useMarketList()
  const items = useMemo(() => list?.items ?? [], [list])
  const [q, setQ] = useState('')
  const [rar, setRar] = useState<string>('all')
  const [sort, setSort] = useState<Sort>('traded')
  const shelf = cat && (CATEGORIES as readonly string[]).includes(cat) ? (cat as Category) : null
  const onShelf = useMemo(() => (shelf ? items.filter((it) => categoryOf(it) === shelf) : []), [items, shelf])
  const rows = useMemo(() => {
    const by: Record<Sort, (x: MarketItem, y: MarketItem) => number> = {
      traded: (x, y) => (y.v?.[2] ?? -1) - (x.v?.[2] ?? -1),
      price: (x, y) => (y.p ?? -1) - (x.p ?? -1),
      // An item with no change (no price at one end) goes last, never as a 100% change (market-acc-1115).
      change: (x, y) => absChange(y) - absChange(x),
      name: () => 0,
    }
    return onShelf
      .filter((it) => rar === 'all' || it.r === rar)
      // A sample item (the beta's example history) after every real one, as in Market Movers (market-acc-1115).
      .sort((x, y) => Number(!!x.demo) - Number(!!y.demo) || by[sort](x, y) || x.nm.localeCompare(y.nm))
  }, [onShelf, rar, sort])
  if (cat && !shelf) return <Navigate to={sitePath('/market/catalogue')} replace />

  if (!shelf) {
    return (
      <MarketPage head={list}>
      {/* Each page its own title (WCAG 2.4.2, a11y-1111), as the item page has. */}
      <Helmet>
        <title>{`${shelf ? w.categories[shelf] : w.catalogue.title} · ${w.name} · SpySocial`}</title>
      </Helmet>
        <ol className={a.crumbs}>
          <li><Link to="/market">{w.nav.market}</Link></li>
          <li>{w.catalogue.title}</li>
        </ol>
        <header className={s.pageHead}>
          <Eyebrow>{w.name}</Eyebrow>
          <DisplayHeading as="h1" size={2}>{w.catalogue.title}</DisplayHeading>
          <p className={a.sectionLede}>{w.catalogue.lede}</p>
        </header>
        {state === 'loading' ? <div className={a.loading} aria-busy="true" /> : null}
        {state === 'soon' || state === 'busy' ? <MarketState kind={state} onRetry={retry} /> : null}
        {state === 'ok' ? (
          <>
            <div className={s.toolbar}>
              <MarketSearch items={items} q={q} onQ={setQ} limit={50} />
            </div>
            <ul className={s.shelves}>
              {CATEGORIES.map((c) => {
                const on = items.filter((it) => categoryOf(it) === c)
                if (!on.length) return null
                const Icon = CATEGORY_ICON[c]
                return (
                  <li key={c}>
                    <Link to={`/market/catalogue/${c}`} className={s.shelf}>
                      <Icon className={s.shelfIcon} aria-hidden focusable={false} />
                      <span className={s.shelfName}>{w.categories[c]}</span>
                      <span className={s.shelfCount}>{w.catalogue.shelf(on.length, on.filter((it) => it.p != null && !it.demo).length)}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </>
        ) : null}
      </MarketPage>
    )
  }

  const Icon = CATEGORY_ICON[shelf]
  const rarities = RARITIES.filter((r) => onShelf.some((it) => it.r === r))
  return (
    <MarketPage head={list}>
      {/* Each page its own title (WCAG 2.4.2, a11y-1111), as the item page has. */}
      <Helmet>
        <title>{`${shelf ? w.categories[shelf] : w.catalogue.title} · ${w.name} · SpySocial`}</title>
      </Helmet>
      <ol className={a.crumbs}>
        <li><Link to="/market">{w.nav.market}</Link></li>
        <li><Link to="/market/catalogue">{w.catalogue.title}</Link></li>
        <li>{w.categories[shelf]}</li>
      </ol>
      <header className={`${s.pageHead} ${s.shelfHead}`}>
        <Icon className={s.shelfHeadIcon} aria-hidden focusable={false} />
        <div>
          <Eyebrow>{w.catalogue.title}</Eyebrow>
          <DisplayHeading as="h1" size={2}>{w.categories[shelf]}</DisplayHeading>
          {state === 'ok' ? <p className={a.sectionLede}>{w.catalogue.shelf(onShelf.length, onShelf.filter((it) => it.p != null && !it.demo).length)}</p> : null}
        </div>
      </header>
      {state === 'loading' ? <div className={a.loading} aria-busy="true" /> : null}
      {state === 'soon' || state === 'busy' ? <MarketState kind={state} onRetry={retry} /> : null}
      {state === 'ok' ? (
        <>
          <div className={s.toolbar}>
            <MarketSearch items={onShelf} q={q} onQ={setQ} limit={50} showShelf={false} />
            {q.trim().length < 2 ? (
              <div className={s.filterRow}>
                {rarities.length > 1 ? (
                  <div className={s.chips} role="group" aria-label={w.catalogue.filter}>
                    {/* What a rarity means (market-info-1202): the group's own word, before the chips. */}
                    <span className={s.chipsLabel}>{shelf === 'intercepts' ? w.catalogue.filter : <RarityTip r="common">{w.catalogue.filter}</RarityTip>}</span>
                    <button type="button" className={`${a.chip} ss-hit`} aria-pressed={rar === 'all'} onClick={() => setRar('all')}>{w.catalogue.all}</button>
                    {rarities.map((r) => (
                      <button key={r} type="button" className={`${a.chip} ss-hit`} aria-pressed={rar === r} onClick={() => setRar(r)}>{w.rarity[r]}</button>
                    ))}
                  </div>
                ) : <span />}
                <label className={s.sortLabel}>
                  <span className={a.fieldLabel}>{w.catalogue.sort}</span>
                  <select className={a.select} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                    {(Object.keys(w.catalogue.sorts) as Sort[]).map((k) => (
                      <option key={k} value={k}>{w.catalogue.sorts[k]}</option>
                    ))}
                  </select>
                </label>
              </div>
            ) : null}
          </div>
          {q.trim().length < 2 ? (
            <>
              <ItemTable items={rows.slice(0, SHOWN)} list="traded" win="30d" showShelf={false} lines={lines} minTrades={list?.min_trades} />
              {rows.length > SHOWN ? <p className={s.searchCount}>{w.catalogue.showing(SHOWN, rows.length)}</p> : null}
            </>
          ) : null}
        </>
      ) : null}
    </MarketPage>
  )
}

export default MarketCatalogue
