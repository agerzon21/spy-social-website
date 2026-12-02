import { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Link from '../../components/SiteLink'
import { Helmet } from 'react-helmet-async'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import ui from '../../components/ui/ui.module.css'
import {
  ArchiveBusy,
  lookOf,
  attributesOf,
  codenameOf,
  copyNameOf,
  fetchUnique,
  holderOf,
  nameOf,
  ownArtOf,
  serialText,
  swatchOf,
  uniquePath,
  type ArchiveUnique,
  type HistoryEvent,
} from '../../lib/archive'
import { ArchiveState, BetaNotice, FloatDigits, OriginsSeal, Piece } from './ArchiveBits'
import { originsWords, showsOrigins } from './origins'
import { AboutUnique, AnimButtons, TraitList, type Trait } from './ItemPlus'
import { fetchOrigin, ORIGIN_ORDER, plusWords, scaleOf, specialOf, VAULT_EFFECTS, vaultEffectOf, type OriginRead } from './plusRules'
import p from './itemPlus.module.css'
import { dayText, fmt, setText, useArchive } from './useArchive'
import { howLine } from './serverWords'
import s from './archive.module.css'
import hs from './holder.module.css'
import { LIVE } from '../../lib/legalRelease'
import { asRemoval, removalWords } from '../../lib/ledgerReasons'
import { lineOf, useItemLines } from '../../lib/marketArt'

const ITEM = /^[a-z0-9][a-z0-9_.]{0,127}$/
const SERIAL = /^[1-9]\d{0,8}$/

const EVENT_CLASS: Record<string, string | undefined> = { minted: s.evMinted, sold: s.evSold, sale_undone: s.evUndone, burned: s.evBurned }

/**
 * One Unique's own page (archive.spysocial.app/u/<item>/<serial>, which the app's "View in the Archive" button
 * opens): its picture, number, codename, set and season, its
 * certificate (the float and what each digit picks), how it was minted, whether it's for sale, and its ledger history
 * with sale prices in Intel. Past holders are numbered, nothing more; the holder today is named by @username, linked to
 * their profile, only when the server names them (LIVE.archiveHolders, lib/archive holderOf), else "Held privately".
 */
const ArchiveItem = () => {
  const { item = '', serial: serialParam = '' } = useParams()
  const { w, data, art, looks, lang, locale } = useArchive()
  const t = w.item
  const valid = ITEM.test(item) && SERIAL.test(serialParam)
  const serial = Number(serialParam)
  const [u, setU] = useState<ArchiveUnique | null>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'missing' | 'busy' | 'soon'>(valid ? 'loading' : 'missing')

  const load = useCallback(() => {
    if (!valid) return
    setState('loading')
    fetchUnique(item, serial)
      .then((r) => {
        setU(r)
        setState(r ? 'ok' : 'missing')
      })
      .catch((e) => setState(e instanceof ArchiveBusy && /archive 400/.test(e.message) ? 'soon' : 'busy'))
  }, [item, serial, valid])
  useEffect(load, [load])
  // The copy's origin (archive-item-plus-1202): the server's own read, separate from op unique; nothing shown without it.
  const [origin, setOrigin] = useState<OriginRead | null>(null)
  useEffect(() => {
    setOrigin(null)
    if (!valid) return
    let live = true
    fetchOrigin(item, serial).then((o) => live && setOrigin(o))
    return () => {
      live = false
    }
  }, [item, serial, valid])
  const [activePlace, setActivePlace] = useState<number | null>(null)

  const name = nameOf(data, item)
  const code = codenameOf(data, item, serial)
  // The item's own line from the app (its card's description, owner Nov 11), in the reader's language.
  const lines = useItemLines()
  const line = lineOf(lines, { k: u?.item_kind ?? (lines?.d[`avatar:${item}`] ? 'avatar' : 'title'), i: item, t: false })
  // Its own name leads (owner Nov 15: "exactly what they're called"), the Legendary it was minted from after it with the
  // number, as the app writes it (codename-1118, app 62.15.2 lib/unique/codename uniqueFullName: "Onyx Dispatch · Paper Plane #37").
  const title = copyNameOf(data, item, serial)

  if (state === 'missing') {
    return (
      <div className={`${s.page} ${s.foil}`}>
        {/* No such copy: answered with 200 like every route, so kept out of search (site sweep Nov 12). */}
        <Helmet>
          <meta name="robots" content="noindex" />
        </Helmet>
        <div className={ui.wrap}>
          <div className={s.state}>
            <DisplayHeading as="h1" size={3}>
              {t.notFound}
            </DisplayHeading>
            <p>{t.notFoundText}</p>
            <ActionLink to="/archive/uniques">{t.back}</ActionLink>
          </div>
        </div>
      </div>
    )
  }

  // Its own picture only (owner Nov 15: never its plain Legendary's); not drawn yet: its colour on a plain card.
  const pic = ownArtOf(art, item, serial)
  const look = pic ? lookOf(looks, item, serial, false, u ? { float: u.float, pattern: u.pattern, serial } : null) : null
  const attrs = u ? attributesOf(data, item, u.float) : []
  const glow = u ? swatchOf(data, item, u.float) : null
  const pending = !pic && art.size > 0 && u ? { colour: glow, text: t.drawing } : null
  const st = setText(u?.set, lang)
  const sales = (u?.history ?? []).filter((e) => e.event === 'sold' && e.price != null && e.sale_state !== 'undone')
  const high = sales.reduce<number | null>((m, e) => (m == null || (e.price ?? 0) > m ? e.price : m), null)
  const last = sales.length ? sales[sales.length - 1] : null
  const how = !u
    ? ''
    : u.source === 'intercept' && u.tier
      ? t.fromIntercept(data?.words.tiers[u.tier - 1] ?? `tier ${u.tier}`)
      : u.source === 'trade_up' && u.inputs
        ? t.fromTradeUp(fmt(u.inputs, locale))
        : t.fromOther
  // The rule's line in the reader's language: the server's where it has it (all ten once archive_words_1111 is applied;
  // English and Russian before it), else the same line on the site's side (serverWords), never another language's.
  const rule = u ? howLine(u.how, u.set, lang) : ''
  // The holder today (archive-holder-1110): only with the switch on and a server that sends the holder keys.
  const holder = u && LIVE.archiveHolders ? holderOf(u) : ({ kind: 'unknown' } as const)
  const namesHolders = !!u && LIVE.archiveHolders && u.holder_handle !== undefined
  // Taken away for integrity (ledger-reasons-1111): the reason in plain words, its date and case, and the supply as
  // minted / removed / in circulation. Only with the switch on and a server that sends the removal keys.
  const rw = removalWords(lang)
  const removal = u && LIVE.ledgerReasons && u.status === 'burned' ? asRemoval(u.removed) : null
  const removedAt = removal && u?.removed?.at ? u.removed.at : u?.status_at ?? null
  const supplyParts = u && LIVE.ledgerReasons && typeof u.item.removed === 'number'
    ? rw.supply(fmt(u.item.minted, locale), fmt(u.item.removed, locale), fmt(u.item.held, locale))
    : null
  // The certificate's traits, each with its whole scale (archive-item-plus-1202), and the fifth number: an Intercepted
  // copy's Vault effect, only when the server's read says Intercepted (never guessed from `source`).
  const pw = plusWords(lang)
  const specs = data?.items[item]?.attrs ?? []
  const special = u ? specialOf(item, u.float, lang) : null
  const traits: Trait[] = attrs.map((a) => {
    const spec = specs.find((x) => x.id === a.id)
    const values = scaleOf(spec?.values ?? [])
    // Blackout's light, eyes and exit (digits 1, 3, 4) also make its Eclipse: their scales say how.
    const foot = special && (a.place === 1 || a.place === 3 || a.place === 4) ? special.rule : undefined
    return { key: a.id, label: a.label, place: a.place, value: a.value, hex: a.hex, values, at: values.length ? a.digit % values.length : -1, foot }
  })
  // The special code where this copy is one (the app's fifth certificate line: "Special  Eclipse"), its rule on hover.
  if (special?.is && traits.length) {
    traits.push({ key: 'special', label: special.label, place: null, value: special.value, hex: null, values: [{ name: special.value, hex: null, digits: [] }], at: 0, descs: [special.rule], wide: true })
  }
  const fx = u && LIVE.archiveVaultEffect && origin?.intercepted && traits.length ? vaultEffectOf(data, item, u.float) : null
  if (fx) {
    traits.push({
      key: 'vault_effect',
      label: pw.effectLabel,
      place: fx.place,
      value: pw.effects[fx.effect],
      hex: null,
      values: scaleOf(VAULT_EFFECTS.map((e) => ({ name: pw.effects[e] }))),
      at: fx.digit,
      note: pw.effectNote,
      wide: true,
      fifth: true,
    })
  }
  // The origin, once the server's read names it: what it means on hover, all four behind "All origin types" (owner Dec 2).
  if (u && origin?.origin) {
    const all = ORIGIN_ORDER
    traits.push({
      key: 'origin',
      label: pw.originLabel,
      place: null,
      value: pw.origins[origin.origin],
      hex: null,
      values: all.map((o) => ({ name: pw.origins[o], hex: null, digits: [] })),
      at: all.indexOf(origin.origin),
      descs: all.map((o) => (o === 'intercepted' && LIVE.archiveVaultEffect ? `${pw.originMeans.intercepted} ${pw.originMeans.interceptedFx}` : pw.originMeans[o])),
      allLabel: pw.allOrigins,
      allIntro: pw.originIntro,
      wide: true,
    })
  }
  // The certificate's other rows; an odd one out runs the whole width.
  const rows: { k: string; label: string; value: React.ReactNode }[] = u
    ? [
        ...(code ? [{ k: 'codename', label: t.codename, value: code }] : []),
        ...(u.pattern != null ? [{ k: 'pattern', label: t.pattern, value: u.pattern }] : []),
        { k: 'minted', label: t.minted, value: dayText(u.minted_at, locale) },
        { k: 'season', label: t.season, value: (u.set && (u.set.season_names[lang] ?? u.set.season_names.en)) || t.preSeason },
      ]
    : []
  const setLine = showsOrigins(u?.set?.code) ? originsWords(lang).name : [st.set, st.season].filter(Boolean).join(' · ')

  return (
    <div className={`${s.page} ${s.foil}`}>
      <Helmet>
        <title>{`${title} · ${t.crumbs} · SpySocial`}</title>
      </Helmet>
      <div className={ui.wrap}>
        <ol className={s.crumbs}>
          <li><Link to="/archive">{t.crumbs}</Link></li>
          <li><Link to={`/archive/uniques?item=${encodeURIComponent(item)}`}>{name}</Link></li>
          <li aria-current="page">{serialText(serial)}</li>
        </ol>
        <BetaNotice chain={u?.chain} />

        {state === 'busy' || state === 'soon' ? <ArchiveState kind={state} onRetry={load} /> : null}

        <div className={`${s.itemGrid} ${p.grid}`}>
          <div className={p.artCol}>
            <div className={s.stage} style={glow ? ({ '--glow': `${glow}66` } as React.CSSProperties) : undefined}>
              <div className={s.stagePiece}>
                <Piece src={pic?.src ?? null} alt={title} eager look={look} wear pending={pending} />
              </div>
              <div className={s.plinth} aria-hidden />
            </div>
            {u ? <AnimButtons item={item} serial={serial} lang={lang} title={title} /> : null}
          </div>

          <div className={p.mainCol}>
            <div className={s.kicker}>
              <span className={s.uniqueTag}>{data?.words.unique ?? 'Unique'}</span>
              {/* A Season 1 copy: the seal beside its UNIQUE tag, in place of the set's words (LIVE.archiveOrigins; the app's item sheet, 43C). */}
              {showsOrigins(u?.set?.code) ? (
                <OriginsSeal page />
              ) : (
                <>
                  {st.set ? <span>{st.set}</span> : null}
                  {st.season && st.season !== st.set ? <span>{st.season}</span> : null}
                </>
              )}
            </div>
            {/* The Unique's own name is the title; the Legendary it was minted from under it (owner Nov 15). Before the
                words load, a blank title of the same height (no base name flashing in its place). */}
            <h1 className={s.itemTitle}>{code ?? (data ? name : '\u00a0')}</h1>
            {code || !data ? <p className={s.baseName}>{data ? name : '\u00a0'}</p> : null}
            {/* Two lines kept for the item's line while its words load (every Unique's runs about two lines), so the
                serial, the status and the certificate don't jump down when it arrives (archive-qa-1114: CLS up to 0.12 at 1440). */}
            {line ? <p className={s.itemLine}>{line}</p> : lines ? null : <p className={s.itemLine} style={{ minHeight: '3em' }} aria-hidden />}
            <span className={s.bigSerial}>{serialText(serial)}</span>

            {u ? (
              <div className={s.statusBox}>
                <div className={s.statusTop}>
                  {/* Held, with the holder known (archive-holder-1110): "Held by @name" or "Held privately" is the status itself. */}
                  {u.status === 'held' && holder.kind === 'named' ? (
                    <span className={hs.top}>
                      <span className={s.statusPill}>
                        <i aria-hidden />
                        {t.heldBy}
                      </span>
                      <a className={`${hs.handle} ${hs.big}`} href={holder.url} rel="nofollow" aria-label={t.profileOf(`@${holder.handle}`)}>
                        @{holder.handle}
                      </a>
                    </span>
                  ) : (
                    <span className={`${s.statusPill} ${u.status === 'listed' ? s.listed : u.status === 'burned' ? s.burned : ''}`}>
                      <i aria-hidden />
                      {removal ? rw.removed : u.status === 'held' && holder.kind === 'private' ? t.heldPrivately : t.status[u.status]}
                    </span>
                  )}
                  {u.status === 'listed' && u.listing ? (
                    <span className={s.price}>
                      {fmt(u.listing.price, locale)}
                      <small>{w.card.intel}</small>
                    </span>
                  ) : null}
                </div>
                {u.status === 'listed' ? <p>{t.buyHow}</p> : null}
                {/* For sale: who is selling it, under the price. */}
                {u.status === 'listed' && holder.kind === 'named' ? (
                  <div className={hs.line}>
                    <span className={hs.label}>{t.heldBy}</span>
                    <a className={hs.handle} href={holder.url} rel="nofollow" aria-label={t.profileOf(`@${holder.handle}`)}>
                      @{holder.handle}
                    </a>
                  </div>
                ) : u.status === 'listed' && holder.kind === 'private' ? (
                  <div className={`${hs.line} ${hs.private}`}>{t.heldPrivately}</div>
                ) : null}
                {removal ? (
                  <div data-testid="archive-removed">
                    <p>
                      <strong>{rw.line(rw.why[removal.code], removedAt ? dayText(removedAt, locale) : '—')}</strong>
                      {removal.ref ? <> · <span>{rw.case(removal.ref)}</span></> : null}
                    </p>
                    <p className={s.historyNote}>{rw.note}</p>
                  </div>
                ) : u.status === 'burned' ? (
                  <p>{t.retiredHow(t.burnWhy[(u.history.find((e) => e.event === 'burned')?.burn ?? 'other') as 'trade_up' | 'shred' | 'other'])}</p>
                ) : null}
              </div>
            ) : (
              <div className={`${s.statusBox} ${s.skeleton}`} style={{ height: 70 }} aria-hidden />
            )}

            {u ? (
              <section className={s.cert} aria-labelledby="cert-title">
                <div className={s.certHead}>
                  <span id="cert-title">{t.certificate}</span>
                  <span>{serialText(serial)}</span>
                </div>
                <div className={s.certFloat}>
                  <div className={s.floatLabel}>{t.float}</div>
                  <FloatDigits float={u.float} fifth={fx?.place ?? null} active={activePlace} />
                  {traits.length ? <p className={p.hint}>{pw.hint}</p> : null}
                </div>
                <TraitList traits={traits} lang={lang} onActive={setActivePlace}>
                  {rows.map((r, i) => (
                    <div key={r.k} className={`${s.attr} ${rows.length % 2 === 1 && i === rows.length - 1 ? s.wide : ''}`}>
                      <dt>{r.label}</dt>
                      <dd>{r.value}</dd>
                    </div>
                  ))}
                  <div className={`${s.attr} ${s.wide}`}>
                    <dt>{t.how}</dt>
                    {/* The notes sit inside the <dd> (a <dl>'s groups hold only <dt> and <dd>), set back to the page's own text. */}
                    <dd style={{ display: 'block', textTransform: 'none', fontFamily: 'var(--ss-font-body)', fontSize: 17, fontWeight: 700 }}>
                      {how}
                      {rule ? <p className={s.historyNote} style={{ marginTop: 6, fontWeight: 500, lineHeight: 1.6 }}>{rule}</p> : null}
                      {u.history[0]?.retro ? <p className={s.historyNote} style={{ marginTop: 4, fontWeight: 500, lineHeight: 1.6 }}>{t.recordedLater}</p> : null}
                    </dd>
                  </div>
                </TraitList>
                <div className={s.supply}>
                  {t.supply(name, fmt(u.item.minted, locale), u.item.minted)}
                  {supplyParts ? <div data-testid="archive-supply">{supplyParts.join(' · ')}</div> : null}
                  {u.item.serials.length > 1 ? (
                    <div className={s.serials} aria-label={t.others}>
                      {u.item.serials.map((n) =>
                        n === serial ? (
                          <span key={n} aria-current="true">{serialText(n)}</span>
                        ) : (
                          <Link key={n} to={uniquePath(item, n)}>
                            {serialText(n)}
                          </Link>
                        ),
                      )}
                    </div>
                  ) : null}
                </div>
              </section>
            ) : state === 'loading' ? (
              // The certificate's room while the copy loads (archive-qa-1114: the back link below jumped away on arrival).
              <div className={`${s.cert} ${s.skeleton}`} style={{ height: 600 }} aria-hidden />
            ) : null}
          </div>

          {u ? (
            <div className={p.aboutCol}>
              <AboutUnique
                u={u}
                item={item}
                name={name}
                set={setLine}
                setLabel={t.set}
                uniqueWord={data?.words.unique ?? 'Unique'}
                legendaryWord={data?.words.legendary ?? 'Legendary'}
                origin={origin?.origin ?? null}
                lang={lang}
                locale={locale}
                others={t.others}
              />
            </div>
          ) : null}
        </div>

        {u ? (
          <section className={s.historyWrap} aria-labelledby="history-title">
            <DisplayHeading id="history-title" size={3}>
              {t.history}
            </DisplayHeading>
            <p className={s.historyNote}>{namesHolders ? t.historyNoteNamed : t.historyNote}</p>
            <div className={s.summary}>
              <div><b>{fmt(u.holders, locale)}</b><span>{t.holders}</span></div>
              <div><b>{fmt(sales.length, locale)}</b><span>{t.sales}</span></div>
              <div><b>{high != null ? fmt(high, locale) : '—'}</b><span>{t.highest}</span></div>
              <div><b>{last?.price != null ? fmt(last.price, locale) : '—'}</b><span>{t.lastSale}</span></div>
            </div>
            <ol className={s.timeline}>
              {[...u.history].reverse().map((e) => (
                <HistoryLine key={e.seq} e={e} />
              ))}
            </ol>

            <div className={s.verify}>
              <h3>{t.verify}</h3>
              <p>{t.verifyText.replace('{seq}', fmt(u.ledger_seq, locale))}</p>
              <code className={s.hash}>{u.evidence_sha256}</code>
              <p style={{ marginTop: 12 }}>
                <Link to="/ledger" className={s.seeAll}>
                  {t.openLedger}
                </Link>
              </p>
            </div>
          </section>
        ) : null}

        <p style={{ marginTop: 40 }}>
          <Link to="/archive/uniques" className={s.seeAll}>
            <span className={s.backArrow} aria-hidden>←</span> {t.back}
          </Link>
        </p>
      </div>
    </div>
  )
}

function HistoryLine({ e }: { e: HistoryEvent }) {
  const { w, locale, lang } = useArchive()
  const t = w.item
  // A removal's line says why, with its case (ledger-reasons-1111).
  const removal = LIVE.ledgerReasons && e.event === 'burned' ? asRemoval(e.removal) : null
  const rw = removalWords(lang)
  const label = removal ? rw.removed : (t.events as Record<string, string>)[e.event] ?? e.event
  const who =
    e.from != null && e.to != null
      ? `${t.holder(fmt(e.from, locale))} ${lang === 'ar' ? '←' : '→'} ${t.holder(fmt(e.to, locale))}`
      : e.to != null && e.event === 'minted'
        ? t.holder(fmt(e.to, locale))
        : null
  return (
    <li className={`${s.event} ${EVENT_CLASS[e.event] ?? ''}`}>
      <div className={s.evTop}>
        <span className={s.evName}>{label}</span>
        {e.event === 'sold' && e.price != null ? (
          <span className={s.evPrice}>
            {e.sale_state === 'undone' ? <s>{fmt(e.price, locale)}</s> : fmt(e.price, locale)} <small style={{ fontSize: 13, color: 'var(--ss-muted)' }}>{w.card.intel}</small>
          </span>
        ) : null}
      </div>
      <div className={s.evMeta}>
        {dayText(e.at, locale)}
        {e.sale_state === 'undone' ? ` · ${t.undone}` : ''}
        {removal ? ` · ${rw.why[removal.code]}${removal.ref ? ` · ${rw.case(removal.ref)}` : ''}` : ''}
      </div>
      {who ? <span className={s.evWho}>{who}</span> : null}
    </li>
  )
}

export default ArchiveItem
