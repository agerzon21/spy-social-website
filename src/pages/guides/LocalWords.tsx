import type { ReactNode } from 'react'
import CopyButton from '../../components/guides/CopyButton'
import GuidePage, { Jump } from '../../components/guides/GuidePage'
import WordDealer from '../../components/guides/WordDealer'
import WordLevelList from '../../components/guides/WordLevelList'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import type { GuideLocale } from '../../guides/local'
import { bold, rich } from '../../i18n/rich'

const parts = { b: bold, paper: (c: ReactNode) => <SiteLink to="/imposter-drawing-game">{c}</SiteLink> }

/** /imposter-game-words in a language of guides/locales: the same page, its own words, and pairs of similar words. */
const LocalWords = ({ g }: { g: GuideLocale }) => {
  const t = g.words
  const main = g.levels.filter((l) => l.id !== 'winter')
  const winter = g.levels.filter((l) => l.id === 'winter')
  const count = (levels: typeof main) => levels.reduce((n, l) => n + l.groups.reduce((m, group) => m + group.words.length, 0), 0)
  return (
    <GuidePage
      guide="words"
      title={t.title}
      lede={t.lede}
      facts={[
        [t.facts.words(count(main)), <>{main.map((l, i) => <span key={l.id}>{i > 0 && ', '}<Jump to={`#${l.id}`}>{l.name}</Jump></span>)}</>],
        ...winter.map((l): [string, ReactNode] => [t.facts.extra(count(winter)), <Jump key={l.id} to={`#${l.id}`}>{l.name}</Jump>]),
        t.facts.hints,
        t.facts.players,
      ]}
    >
      <DisplayHeading size={3} id="deal">{t.deal[0]}</DisplayHeading>
      <p>{t.deal[1]}</p>
      <WordDealer local={g} />

      {g.levels.map((level) => <WordLevelList key={level.id} level={level} t={t} />)}

      <div className={s.levelHead}>
        <DisplayHeading size={3} id="pairs">{t.pairs.title}</DisplayHeading>
        <CopyButton text={g.pairs.map((p) => p.join(' / ')).join('\n')} label={t.pairs.copy} done={t.copied} />
      </div>
      <p>{t.pairs.text}</p>
      <ul className={s.pairs}>
        {g.pairs.map(([a, b]) => <li key={a}>{a} / {b}</li>)}
      </ul>

      <DisplayHeading size={3} id="rules">{t.rules.title}</DisplayHeading>
      <ol>{t.rules.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <p>{rich(t.rules.more, parts)}</p>

      <DisplayHeading size={3} id="good-words">{t.good.title}</DisplayHeading>
      <p>{t.good.lead}</p>
      <ul>{t.good.checks.map((check) => <li key={check}>{rich(check, parts)}</li>)}</ul>
      {t.good.more.map((p) => <p key={p}>{p}</p>)}
    </GuidePage>
  )
}

export default LocalWords
