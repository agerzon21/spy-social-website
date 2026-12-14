import { Fragment, type ReactNode } from 'react'
import GuidePage from '../../components/guides/GuidePage'
import PrintSheets from '../../components/guides/PrintSheets'
import WordDealer from '../../components/guides/WordDealer'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import type { GuideLocale } from '../../guides/local'
import { bold, rich } from '../../i18n/rich'

const parts = { b: bold, words: (c: ReactNode) => <SiteLink to="/imposter-game-words">{c}</SiteLink> }
const items = (list: string[]) => list.map((item) => <li key={item}>{rich(item, parts)}</li>)

/** /imposter-drawing-game in a language of guides/locales: the rules, the printable in that language and the dealer. */
const LocalPaper = ({ g }: { g: GuideLocale }) => {
  const t = g.paper
  return (
    <GuidePage
      guide="paper"
      title={t.title}
      lede={t.lede}
      facts={t.facts}
      next={
        <>
          <ActionLink href={`/print/${t.pdf}.pdf`}>{t.get}</ActionLink>
          <p className={s.nextNote}>{t.getNote}</p>
        </>
      }
    >
      <DisplayHeading size={3} id="how">{t.how.title}</DisplayHeading>
      <ol>{items(t.how.steps)}</ol>
      <figure className={s.figure}>
        <img className={s.paper} src="/images/guides/lighthouse.svg" alt={t.how.alt} width={420} height={420} />
        <figcaption className={s.caption}>{t.how.caption}</figcaption>
      </figure>

      <DisplayHeading size={3} id="wins">{t.wins.title}</DisplayHeading>
      <ul>{items(t.wins.list)}</ul>

      <DisplayHeading size={3} id="tips">{t.tips.title}</DisplayHeading>
      <ul>{items(t.tips.list)}</ul>

      <DisplayHeading size={3} id="deal">{t.deal.title}</DisplayHeading>
      <p>{t.deal.text}</p>
      <WordDealer local={g} />
      <p>{rich(t.deal.more, parts)}</p>

      <DisplayHeading size={3} id="print">{t.print.title}</DisplayHeading>
      <p>{t.print.text}</p>
      <PrintSheets name={t.pdf} alts={t.sheets} a4={t.a4} />

      <DisplayHeading size={3} id="questions">{t.questions.title}</DisplayHeading>
      {t.questions.list.map(([q, a]) => (
        <Fragment key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </Fragment>
      ))}
    </GuidePage>
  )
}

export default LocalPaper
