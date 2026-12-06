import { LegalPage } from '../components/legal/LegalPage'
import { B, Bullets, H2, P, PageLink, SupportEmail } from '../components/legal/LegalText'
import { useLang, useT } from '../i18n'
import { formatDate, rich, type Parts } from '../i18n/rich'
import { LIVE, RESET_DONE, RESET_DONE_DAY } from '../lib/legalRelease'
import GameNightRulesEnglish from './GameNightRulesEnglish'

// The Game Night rules (www.spysocial.app/game-night-rules), part of the Terms of Service, translated like the Community
// Rules (src/i18n: gameNightRules), with the note that the English version applies. The route, the footer's link and the
// sitemap entry exist only while LIVE.gameNightRules is on (src/lib/legalRelease.ts). It says only what the server does:
// the rewards of LIVE.gnRewardsRules (row 83, gamenight_rewards_1117) with the four tiers and win-only pay of
// LIVE.gnTiers4_1120, and the odds of LIVE.oddsPublic1120 (change them with the server's odds, the same day). If any of
// the rewards' switches is rolled back, the English-only page with every older branch shows instead
// (GameNightRulesEnglish.tsx).

/**
 * The day this page's text last changed (gn-rules-l10n-1202): translated into the site's ten languages; "Changes" says a
 * night may end early or pause new sign-ups; a spare After Hours item shreds for Game Night Intel "(not regular Intel)".
 * Set it to the day this ships, if later. Before it, November 26, 2026 (Saturday nights 2 to 4 PM).
 */
// Opening Night prizes (owner pick B): the day the prize section ships (Thu Dec 10, PRIZES B BUILD); set it to the real push day if later.
const TEXT_DAY = 'December 10, 2026'
// reset-done-1128: the reset lines in the past tense (LIVE.resetDone's day), when later (as the English page).
const UPDATED = LIVE.resetDone && Date.parse(RESET_DONE_DAY) > Date.parse(TEXT_DAY) ? RESET_DONE_DAY : TEXT_DAY

const GameNightRules: React.FC = () => {
  const { language } = useLang()
  const strings = useT()
  const t = strings.gameNightRules
  if (!(LIVE.gnRewardsRules && LIVE.gnTiers4_1120 && LIVE.membershipsOnly)) return <GameNightRulesEnglish />

  const b: Parts['b'] = (c) => <B>{c}</B>
  const terms: Parts = { b, link: (c) => <PageLink to="/terms">{c}</PageLink> }
  const launch = RESET_DONE

  return (
    <LegalPage translated title={t.title} updated={strings.common.lastUpdated(formatDate(UPDATED, language.locale))}>
      <H2>{t.what.title}</H2>
      <P>{rich(t.what.text, { b })}</P>

      <H2>{t.who.title}</H2>
      <P>
        {rich(t.who.text(LIVE.moderatorRoomActions), {
          ...terms,
          link2: (c) => <PageLink to="/rules">{c}</PageLink>,
        })}
      </P>

      <H2>{t.packs.title}</H2>
      <P>{t.packs.text}</P>

      <H2>{t.free.title}</H2>
      <P>{t.free.text}</P>

      <H2>{t.intel.title}</H2>
      <P>{rich(t.intel.text, { b })}</P>
      <P>{t.intel.both}</P>
      <Bullets>
        {t.intel.bullets.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </Bullets>
      <P>{rich(t.intel.spend(launch), { b })}</P>

      <H2>{t.titles.title}</H2>
      <P>{rich(t.titles.text(launch), { b })}</P>

      <H2>{t.prizes.title}</H2>
      {t.prizes.text.map((para) => (
        <P key={para}>{rich(para, { b })}</P>
      ))}

      <H2>{t.intercepts.title}</H2>
      <P>{rich(t.intercepts.text, terms)}</P>

      {LIVE.oddsPublic1120 && (
        <>
          <H2>{t.odds.title}</H2>
          <P>{t.odds.intro}</P>
          <Bullets>
            {t.odds.tiers.map((line) => (
              <li key={line}>{rich(line, { b })}</li>
            ))}
          </Bullets>
          <P>{rich(t.odds.text, { link: (c) => <PageLink to="/transparency">{c}</PageLink> })}</P>
        </>
      )}

      <H2>{t.changes.title}</H2>
      <P>{rich(t.changes.text, terms)}</P>

      <H2>{t.runs.title}</H2>
      <P>{rich(t.runs.text, { b })}</P>

      <H2>{t.questions.title}</H2>
      {/* The subject stays English, so our inbox sorts it. */}
      <P>{rich(t.questions.text, { email: () => <SupportEmail subject="Game Night" /> })}</P>
    </LegalPage>
  )
}

export default GameNightRules
