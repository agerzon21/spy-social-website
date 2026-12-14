import type { ReactNode } from 'react'
import { Link as RouterHashLink } from 'react-router-dom'
import SiteLink from '../SiteLink'
import DisplayHeading from '../ui/DisplayHeading'
import StoreBadges from '../ui/StoreBadges'
import ui from '../ui/ui.module.css'
import { ENGLISH_CARD, ENGLISH_GUIDE, GUIDES, guideCard, guideDay, guideLang, guideText, guidesOn, type GuideKey, type GuideLang } from '../../guides/meta'
import { useLang } from '../../i18n'
import { LIVE } from '../../lib/legalRelease'
import { PUBLIC_ORIGIN } from '../../lib/siteHost'
import s from './guides.module.css'

const WORDS: Record<GuideLang, { back: string; more: string; appTitle: string; app: string; browser: string }> = {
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
  es: {
    back: 'Todas las guías',
    more: 'Más juegos',
    appTitle: '¿Están en lugares distintos?',
    app: 'Hacemos SpySocial, el mismo juego en el teléfono. La app reparte la palabra secreta, todos dibujan en la misma pizarra y ella cuenta los votos. Se juega gratis, desde 3 jugadores y a partir de los 13 años.',
    browser: '',
  },
  'pt-BR': {
    back: 'Todos os guias',
    more: 'Mais jogos',
    appTitle: 'Cada um em um lugar?',
    app: 'Nós fazemos o SpySocial, o mesmo jogo no celular. O app distribui a palavra secreta, todos desenham no mesmo quadro e ele conta os votos. Dá para jogar de graça, a partir de 3 jogadores e de 13 anos.',
    browser: '',
  },
  fr: {
    back: 'Tous les guides',
    more: 'D’autres jeux',
    appTitle: 'Vous n’êtes pas au même endroit ?',
    app: 'Nous créons SpySocial, le même jeu sur téléphone. L’appli distribue le mot secret, tout le monde dessine sur le même tableau et elle compte les votes. On y joue gratuitement, à partir de 3 joueurs et dès 13 ans.',
    browser: '',
  },
  id: {
    back: 'Semua panduan',
    more: 'Permainan lainnya',
    appTitle: 'Lagi di tempat yang berbeda?',
    app: 'Kami membuat SpySocial, permainan yang sama di HP. Aplikasinya membagikan kata rahasia, semua menggambar di papan yang sama, dan suara dihitung otomatis. Bisa dimainkan gratis, mulai dari 3 pemain, untuk usia 13 tahun ke atas.',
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
      ...(guide === 'hub' ? { name: text.title } : { headline: text.title, datePublished: guideDay(lang), dateModified: guideDay(lang), author: { '@id': `${origin}/#org` }, mainEntityOfPage: url }),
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
              {gl !== lang && ENGLISH_CARD[lang] && <span className={s.cardLang}>{ENGLISH_CARD[lang]}</span>}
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
