import type { ReactNode } from 'react'
import { Link as RouterHashLink } from 'react-router-dom'
import SiteLink from '../SiteLink'
import DisplayHeading from '../ui/DisplayHeading'
import StoreBadges from '../ui/StoreBadges'
import ui from '../ui/ui.module.css'
import { ENGLISH_GUIDE, GUIDES, GUIDES_DAY, guideCard, guideLang, guideText, guidesOn, type GuideKey, type GuideLang } from '../../guides/meta'
import { useLang } from '../../i18n'
import { LIVE } from '../../lib/legalRelease'
import { PUBLIC_ORIGIN } from '../../lib/siteHost'
import s from './guides.module.css'

const WORDS = {
  en: {
    back: 'All guides',
    more: 'More games like this',
    appTitle: 'Playing from different places?',
    app: 'We make SpySocial, the same game on phones. It sends the secret word, everybody draws on one picture, and it counts the votes. Free to play, from 3 players, for ages 13 and up.',
    browser: 'Or play it in your browser',
  },
  ru: {
    back: 'Все гиды',
    more: 'Ещё игры',
    appTitle: 'Вы в разных городах?',
    app: 'Мы делаем SpySocial, ту же игру на телефоне. Она сама раздаёт секретное слово, все рисуют на одном рисунке, а голоса считает приложение. Играть можно бесплатно, от 3 игроков, с 13 лет.',
    browser: '',
  },
}

const metaOf = (key: GuideKey) => GUIDES.find((g) => g.key === key)!

/**
 * The page's structured data: what the page is and where it sits. In the body, where search engines read it as well as
 * in the head; it is data, so the site's script policy has nothing to run.
 */
const Structured = ({ guide, lang }: { guide: GuideKey; lang: GuideLang }) => {
  const meta = metaOf(guide)
  const origin = PUBLIC_ORIGIN.main
  const at = (path: string) => `${origin}${path}${lang === 'en' ? '' : `?lang=${lang}`}`
  const url = at(meta.path)
  const text = guideText(meta, lang)
  const hub = metaOf('hub')
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: guideText(hub, lang).card, item: at(hub.path) },
    ...(guide === 'hub' ? [] : [{ '@type': 'ListItem', position: 2, name: text.card, item: url }]),
  ]
  const graph = [
    {
      '@type': guide === 'hub' ? 'CollectionPage' : 'Article',
      '@id': `${url}#page`,
      url,
      ...(guide === 'hub' ? { name: text.title } : { headline: text.title, datePublished: GUIDES_DAY, dateModified: GUIDES_DAY, author: { '@id': `${origin}/#org` }, mainEntityOfPage: url }),
      description: text.description,
      image: `${origin}${guideCard(meta, lang)}`,
      inLanguage: lang,
      publisher: { '@id': `${origin}/#org` },
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbs },
  ]
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') }} />
}

/** Links to the other guides: the ones written in the reader's language first. */
export const GuideCards = ({ not, limit }: { not?: GuideKey; limit?: number }) => {
  const { lang } = useLang()
  const list = guidesOn(LIVE.webPlayClosed)
    .filter((g) => g.key !== 'hub' && g.key !== not)
    .sort((a, b) => Number(guideLang(b, lang) === lang) - Number(guideLang(a, lang) === lang))
    .slice(0, limit)
  return (
    <ul className={s.cards}>
      {list.map((g) => {
        const gl = guideLang(g, lang)
        const text = guideText(g, lang)
        return (
          <li key={g.key}>
            <SiteLink to={g.path} className={s.card}>
              <span className={s.cardTitle} lang={gl}>{text.card}</span>
              <span className={s.cardLine} lang={gl}>{text.line}</span>
              {lang === 'ru' && gl === 'en' && <span className={s.cardLang}>На английском</span>}
            </SiteLink>
          </li>
        )
      })}
    </ul>
  )
}

/** A link to a place on this page or another guide's (#deal): the router keeps it in the page. */
export const Jump = ({ to, className, children }: { to: string; className?: string; children: ReactNode }) => (
  <RouterHashLink to={to} className={className}>{children}</RouterHashLink>
)

/**
 * A guide: the way back, the title, the facts with the one next step (beside the text on a computer, above it on a
 * phone), the text, the one mention of the app, and the other guides.
 */
const GuidePage = ({
  guide,
  title,
  lede,
  facts,
  next,
  app = true,
  children,
}: {
  guide: GuideKey
  title: ReactNode
  lede: ReactNode
  facts?: [string, ReactNode][]
  next?: ReactNode
  app?: boolean
  children: ReactNode
}) => {
  const { lang } = useLang()
  const gl = guideLang(metaOf(guide), lang)
  const w = WORDS[gl]
  const hub = guide === 'hub'
  return (
    <div className={s.page}>
      <div className={ui.wrap}>
        {!hub && (
          <p className={s.crumb} lang={gl}>
            <SiteLink to="/guides">← {w.back}</SiteLink>
          </p>
        )}
        {gl !== lang && <p className={s.english} role="note">{ENGLISH_GUIDE[lang]}</p>}
        <div lang={gl} dir="ltr">
          <header>
            <h1 lang={gl} className={`${ui.display} ${s.title}`}>{title}</h1>
            <p className={s.lede}>{lede}</p>
          </header>
          {hub ? (
            <div className={s.hub}>{children}</div>
          ) : (
            <div className={s.grid}>
              {(facts || next) && (
                <div className={s.side}>
                  <div className={s.sideIn}>
                    {facts && (
                      <dl className={s.facts}>
                        {facts.map(([label, value]) => (
                          <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {next && <div className={s.next}>{next}</div>}
                  </div>
                </div>
              )}
              <div className={s.main}>
                {children}
                {app && (
                  <section className={s.app} aria-labelledby="guide-app">
                    <DisplayHeading size={4} id="guide-app">{w.appTitle}</DisplayHeading>
                    <p>{w.app}</p>
                    <div className={s.appLinks}>
                      <StoreBadges />
                      {gl === 'en' && !LIVE.webPlayClosed && <SiteLink to="/play-spy-sketch-online">{w.browser}</SiteLink>}
                    </div>
                  </section>
                )}
                <DisplayHeading size={4}>{w.more}</DisplayHeading>
                <GuideCards not={guide} limit={3} />
              </div>
            </div>
          )}
        </div>
      </div>
      <Structured guide={guide} lang={gl} />
    </div>
  )
}

export default GuidePage
