import type { IconType } from 'react-icons'
import { SiDiscord, SiInstagram, SiThreads, SiX } from 'react-icons/si'
import SiteLink from '../components/SiteLink'
import DisplayHeading from '../components/ui/DisplayHeading'
import Eyebrow from '../components/ui/Eyebrow'
import { LanguageNotice } from '../components/legal/LanguageNotice'
import ui from '../components/ui/ui.module.css'
import s from './GiveawayHub.module.css'

// The giveaways hub (www.spysocial.app/giveaway, owner GO Thu Dec 3, 2026 ~21:00 ET; app repo
// .claude/handoff/scratchpad/launch-1208/GIVEAWAY-1203.md). One separate giveaway per platform, each with its own
// rules page and draw; a card stays "Coming soon" (not a link) until its rules page is live (`rules`).
// The platform glyphs are the brands' own marks as Simple Icons draws them (react-icons/si, inline SVG), unaltered and
// in one colour (white on the dark theme, black on the light one), which every brand's guidelines allow.
// English only, like the rules pages.

interface Giveaway {
  platform: string
  glyph: IconType
  /** Where it runs: the account or server. */
  where: string
  /** The rules page once the giveaway is live; without it the card is "Coming soon". */
  rules?: string
  /** The end, as the rules give it. */
  ends?: string
}

const GIVEAWAYS: Giveaway[] = [
  {
    platform: 'Instagram',
    glyph: SiInstagram,
    where: '@spysocial.game',
    rules: '/instagram-giveaway',
    ends: 'Ends December 14, 2026 · 11:59 PM ET',
  },
  { platform: 'Threads', glyph: SiThreads, where: '@spysocial.game', rules: '/threads-giveaway', ends: 'Ends December 14, 2026 · 11:59 PM ET' },
  { platform: 'X', glyph: SiX, where: '@spysocialgame', rules: '/x-giveaway', ends: 'Ends December 14, 2026 · 11:59 PM ET' },
  { platform: 'Discord', glyph: SiDiscord, where: 'SpySocial server', rules: '/discord-giveaway', ends: 'Ends December 14, 2026 · 11:59 PM ET' },
]

const PRIZE = '5 winners · 3 months of Membership each'

const Marks = ({ glyph: Glyph }: { glyph: IconType }) => (
  <div className={s.marks} aria-hidden="true">
    <img className={s.ssMark} src="/favicon.svg" alt="" width={40} height={40} decoding="async" />
    <span className={s.markRule} />
    <Glyph className={s.glyph} focusable={false} />
  </div>
)

const Card = ({ g }: { g: Giveaway }) => {
  const live = Boolean(g.rules)
  const body = (
    <>
      <div className={s.cardTop}>
        <Marks glyph={g.glyph} />
        <span className={live ? `${s.status} ${s.statusLive}` : s.status}>{live ? 'Live now' : 'Coming soon'}</span>
      </div>
      <h2 className={s.platform}>{g.platform}</h2>
      <p className={s.where}>{g.where}</p>
      <p className={s.prize}>{PRIZE}</p>
      <p className={s.ends}>{g.ends ?? 'Dates announced when it starts'}</p>
      <p className={live ? `${s.cta} ${s.ctaLive}` : s.cta}>
        {live ? (
          <>
            How to enter &amp; official{' '}
            <span className={s.keep}>
              rules <span className={s.arrow} aria-hidden="true">→</span>
            </span>
          </>
        ) : (
          'Rules published when it starts'
        )}
      </p>
    </>
  )
  return (
    <li className={live ? `${s.card} ${s.cardLive}` : s.card}>
      {live && g.rules ? (
        <SiteLink to={g.rules} className={s.cardLink} aria-label={`${g.platform} giveaway: how to enter and official rules`}>
          {body}
        </SiteLink>
      ) : (
        <div className={s.cardInner} aria-disabled="true">
          {body}
        </div>
      )}
    </li>
  )
}

const GiveawayHub: React.FC = () => (
  <div className={s.page}>
    <div className={ui.wrap}>
      <LanguageNotice kind="english" />
      <div lang="en" dir="ltr">
        <header className={s.hero}>
          <Eyebrow>SpySocial Giveaways</Eyebrow>
          <DisplayHeading as="h1" size={2} className={s.title}>
            Win 3 months of <span className={s.accent}>Membership</span>
          </DisplayHeading>
          <p className={s.lede}>
            One giveaway on each of our channels. Each one is separate, with its own entries, its own rules and its own
            5 winners.
          </p>
        </header>

        <ul className={s.grid}>
          {GIVEAWAYS.map((g) => (
            <Card key={g.platform} g={g} />
          ))}
        </ul>

        <aside className={s.warn} role="note" aria-labelledby="giveaway-scam">
          <p id="giveaway-scam" className={s.warnTitle}>
            Watch out for fake giveaway accounts
          </p>
          <p className={s.warnText}>
            We only contact winners from our official accounts: <b>@spysocial.game</b> on Instagram and Threads,{' '}
            <b>@spysocialgame</b> on X, and the SpySocial team in our Discord server. We will <b>never</b> ask you for a
            payment, a fee, your password, a code, or card or bank details, and never ask you to log in through a link.
            Any account that does is not us: please report it.
          </p>
        </aside>

        <div className={s.fine}>
          <p className={s.fineLine}>
            No purchase necessary · US 18+ · not sponsored by Instagram, Threads, X, Discord, Apple or Google
          </p>
          <p className={s.fineLine}>Limit: one prize per person across all SpySocial giveaways (Instagram, Threads, X, Discord).</p>
          <p className={s.rulesTitle}>Official rules</p>
          <ul className={s.rulesList}>
            {GIVEAWAYS.map((g) => (
              <li key={g.platform}>
                {g.rules ? (
                  <SiteLink to={g.rules} className={s.rulesLink}>
                    {g.platform} giveaway rules
                  </SiteLink>
                ) : (
                  <span className={s.rulesSoon}>{g.platform} giveaway rules: when it starts</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </div>
)

export default GiveawayHub
