import type { ReactNode } from 'react'
import { LegalPage } from '../components/legal/LegalPage'
import { Callout } from '../components/legal/Callout'
import { B, Bullets, H2, OutLink, P, PageLink, SupportEmail } from '../components/legal/LegalText'
import { OPERATOR } from '../lib/legalRelease'
import { DISCORD_URL } from '../lib/social'

// The official rules of SpySocial's Threads, X and Discord giveaways (/threads-giveaway, /x-giveaway,
// /discord-giveaway; owner GO Thu Dec 3, 2026 ~21:00 ET: separate giveaways per platform, each with its own entries,
// draw and 5 winners; app repo .claude/handoff/scratchpad/launch-1208/GIVEAWAY-1203.md). Same structure and terms as
// the Instagram giveaway's rules (InstagramGiveaway.tsx). English only, like the other legal pages.
// NOT LINKED from the hub (GiveawayHub.tsx) and not in the sitemap until each giveaway starts (noindex: SiteHead UNLISTED).
//
// Dates (owner 21:30 Dec 3): every giveaway ends December 14, 2026 at 11:59 PM ET; draw + winners announced December 15.
// A platform whose `ends` is set to null prints the placeholder wording with a visible TODO mark instead.

const WINNERS = 5
const MONTHLY_USD = 3.99
const MONTHS = 3
const money = (n: number) => `$${n.toFixed(2)}`
const ARV_EACH = money(MONTHLY_USD * MONTHS)
const ARV_TOTAL = money(MONTHLY_USD * MONTHS * WINNERS)
const sponsor = OPERATOR.legalName ?? 'SpySocial'
const sponsorShort = OPERATOR.name ?? 'SpySocial'

export type PlatformKey = 'threads' | 'x' | 'discord'

interface Platform {
  /** The platform's name as the rules use it. */
  name: string
  /** Our account there, as a link. */
  account: ReactNode
  /** Plain words for where the post is ("@spysocial.game on Threads"). */
  where: string
  /** The end date as words ("December 17, 2026") once the owner confirms it; null = the placeholder + a TODO mark. */
  ends: string | null
  /** The draw date as words, once `ends` is set (within 2 days after the end). */
  draw: string | null
  /** The "not sponsored" line and release (section 2), verbatim. */
  release: string
  /** Who the platform company is, for the release in section 11. */
  company: string
  /** How to enter (section 6 bullets). */
  steps: ReactNode
  /** Entry counting (section 6 paragraph). */
  counting: ReactNode
  /** Who contacts winners and how (scam box + section 9). */
  contact: ReactNode
  /** Where winners are announced. */
  announce: string
  /** What the entrant's identity is ("Threads account"). */
  accountWord: string
  /** Extra eligibility words (section 4). */
  eligibility: ReactNode
  /** Short "how to enter" (short version). */
  short: ReactNode
}

const THREADS_URL = 'https://www.threads.com/@spysocial.game'
const X_URL = 'https://x.com/spysocialgame'

const tagCounting = (platform: string, kind: 'reply' | 'comment') => (
  <>
    Each separate {kind} that tags at least one friend is <B>one entry</B>. You can enter up to{' '}
    <B>10 times per {platform} account</B>, to keep it fair: {kind === 'reply' ? 'replies' : 'comments'} beyond 10 still
    show on {platform} but don't add entries. Each {kind} must tag a different friend; tagging the same friend again doesn't add an entry. A {kind} without a tag, a tag of our own account, or an exact copy of a{' '}
    {kind} you already posted does not count. Only direct {kind === 'reply' ? 'replies to' : 'comments on'} the Giveaway
    post count (not replies to other replies, reposts, quotes or messages). A {kind} you delete before the draw
    does not count. Tagged friends don't have to do anything, and being tagged does not enter them. Please only tag
    people you know, and don't mass-tag or spam; {platform} may limit that, and spam may be disqualified. One person may
    enter from one {platform} account only.
  </>
)

const PLATFORMS: Record<PlatformKey, Platform> = {
  threads: {
    name: 'Threads',
    account: <OutLink href={THREADS_URL}>@spysocial.game</OutLink>,
    where: '@spysocial.game on Threads',
    ends: 'December 14, 2026', // owner 21:30 Dec 3: every giveaway ends Dec 14, 11:59 PM ET
    draw: 'December 15, 2026',
    release:
      'This promotion is in no way sponsored, endorsed or administered by, or associated with, Threads, Instagram or Meta Platforms, Inc. Entrants release Threads, Instagram and Meta Platforms, Inc. from all responsibility.',
    company: 'Threads and Instagram (Meta Platforms, Inc.)',
    steps: (
      <>
        <li>
          Follow <OutLink href={THREADS_URL}>@spysocial.game</OutLink> on Threads (you must still follow it when the
          winners are drawn); and
        </li>
        <li>
          Reply to the Giveaway post on <B>@spysocial.game</B> on Threads, tagging at least one friend (another real
          Threads account, with an @).
        </li>
      </>
    ),
    counting: tagCounting('Threads', 'reply'),
    contact: (
      <>
        a direct message on Instagram or Threads from <B>@spysocial.game only</B> (the same name on both; if your
        messages are closed, we'll reply to your entry asking you to message us)
      </>
    ),
    announce: 'in a post on @spysocial.game on Threads',
    accountWord: 'Threads account',
    eligibility: <>You need a Threads account that is not private, so we can see your replies.</>,
    short: (
      <>
        follow <OutLink href={THREADS_URL}>@spysocial.game</OutLink> on Threads and reply to the giveaway post tagging
        at least one friend. Each reply with a tag is one entry, up to <B>10 entries</B> per account.
      </>
    ),
  },
  x: {
    name: 'X',
    account: <OutLink href={X_URL}>@spysocialgame</OutLink>,
    where: '@spysocialgame on X',
    ends: 'December 14, 2026', // owner 21:30 Dec 3: every giveaway ends Dec 14, 11:59 PM ET
    draw: 'December 15, 2026',
    release:
      'This promotion is not sponsored, endorsed or administered by, or associated with, X Corp. Entrants release X Corp. from all responsibility.',
    company: 'X (X Corp.)',
    steps: (
      <>
        <li>
          Follow <OutLink href={X_URL}>@spysocialgame</OutLink> on X (you must still follow it when the winners are
          drawn); and
        </li>
        <li>
          Reply to the Giveaway post on <B>@spysocialgame</B> on X, tagging at least one friend (another real X account,
          with an @).
        </li>
      </>
    ),
    counting: (
      <>
        Each separate reply that tags at least one friend is <B>one entry</B>. You can enter up to{' '}
        <B>10 times per X account</B>, but every reply must be different (not a copy of one you already posted) and must
        tag a different friend; replies beyond 10 still show on X but don't add entries. A reply without a tag, a tag of
        our own account, a repeat tag of the same friend, or an exact or near copy of a reply you already posted does not
        count. Only direct replies to the Giveaway post count (not replies to other replies, reposts, quotes or
        messages). A reply you delete before the draw does not count. Tagged friends don't have to do anything, and being
        tagged does not enter them. Please only tag people you know, and don't mass-tag or spam; X may limit that, and
        spam may be disqualified.{' '}
        <B>
          One person may enter from one X account only: using more than one account is not allowed, and every entry of a
          person who does may be disqualified.
        </B>
      </>
    ),
    contact: (
      <>
        a direct message on X from <B>@spysocialgame only</B> (if your messages are closed, we'll reply to your entry
        asking you to message us)
      </>
    ),
    announce: 'in a post on @spysocialgame on X',
    accountWord: 'X account',
    eligibility: <>You need a public X account (not protected), so we can see your entries.</>,
    short: (
      <>
        follow <OutLink href={X_URL}>@spysocialgame</OutLink> on X and reply to the giveaway post tagging at least one
        friend. Each reply with a tag is one entry, up to <B>10 entries</B> per account.
      </>
    ),
  },
  discord: {
    name: 'Discord',
    account: <OutLink href={DISCORD_URL}>SpySocial Discord server</OutLink>,
    where: 'the #giveaways channel of the SpySocial Discord server',
    ends: 'December 14, 2026', // owner 21:30 Dec 3: every giveaway ends Dec 14, 11:59 PM ET
    draw: 'December 15, 2026',
    release:
      'This promotion is not sponsored, endorsed or administered by, or associated with, Discord Inc. Entrants release Discord Inc. from all responsibility.',
    company: 'Discord (Discord Inc.)',
    steps: (
      <>
        <li>
          Be a member of the <OutLink href={DISCORD_URL}>SpySocial Discord server</OutLink> (and still be one when the
          winners are drawn); and
        </li>
        <li>
          React with <B>🕵️</B> on the Giveaway post in the #giveaways channel.
        </li>
      </>
    ),
    counting: (
      <>
        Each member gets <B>one entry</B>, however many reactions they add. Removing your reaction before the draw
        removes your entry. Inviting people, sharing or messaging does not add entries. One person may enter from one
        Discord account only.
      </>
    ),
    contact: (
      <>
        a direct message on Discord from <B>the SpySocial account (server owner)</B> (we'll also post the winners in the
        server, and you can check the post to see who will contact you). If your messages are closed, we'll mention you in the winners post in the server, and the 72 hours start
        then
      </>
    ),
    announce: 'in the #giveaways channel of the SpySocial Discord server',
    accountWord: 'Discord account',
    eligibility: (
      <>
        You must be a member of the SpySocial Discord server when you react and when the winners are drawn. Discord lets
        people join from age 13, but entries from anyone under 18, or from outside the United States, do not count.
      </>
    ),
    short: (
      <>
        be a member of the <OutLink href={DISCORD_URL}>SpySocial Discord server</OutLink> and react with 🕵️ on the
        giveaway post. <B>One entry</B> per member.
      </>
    ),
  },
}

/** The end: the confirmed date, or the placeholder wording with a visible TODO mark (never shipped unconfirmed). */
const Ends = ({ p }: { p: Platform }) =>
  p.ends ? (
    <>
      <B>{p.ends} at 11:59 PM Eastern Time</B> (EST, UTC-5)
    </>
  ) : (
    <>
      <B>11:59 PM Eastern Time on the date shown in the giveaway post, no later than December 31, 2026</B>{' '}
      <mark>[TODO owner: confirm the {p.name} end date]</mark>
    </>
  )
const DrawWhen = ({ p }: { p: Platform }) => (p.draw ? <>on <B>{p.draw}</B></> : <>within 2 days after the Giveaway ends</>)

const PlatformGiveaway = ({ platform }: { platform: PlatformKey }) => {
  const p = PLATFORMS[platform]
  const subject = `${p.name} giveaway`
  return (
    <LegalPage english title={`SpySocial ${p.name} Giveaway`} updated={<>Last Updated: December 4, 2026</>}>
      <Callout title="Watch out for fake giveaway accounts">
        <P>
          We only ever contact winners by {p.contact}. We will <B>never</B> ask you for a payment, a fee, your password,
          a code, or card or bank details, and we will never ask you to click a link to log in. Any account that does is
          not us: please report it to {p.name}.
        </P>
        {platform === 'discord' && (
          <P>
            Winners are announced in the server's giveaway post first; anyone who DMs you claiming you won without that
            post is not us. Discord may put the message in "Message Requests". We never send links, and a message that
            does not match the winners post is not us.
          </P>
        )}
      </Callout>

      <H2>The short version</H2>
      <P>
        These are the official rules of the SpySocial <B>{p.name}</B> giveaway. This giveaway runs on {p.name} only: our
        giveaways on other platforms are separate, each with its own rules (see{' '}
        <PageLink to="/giveaway">all SpySocial giveaways</PageLink>).
      </P>
      <Bullets>
        <li>
          <B>Prize:</B> {WINNERS} winners, each gets <B>{MONTHS} months of SpySocial Membership</B>, added to their
          SpySocial account by our team.
        </li>
        <li>
          <B>How to enter:</B> {p.short}
        </li>
        <li>
          <B>When:</B> from the moment the giveaway post goes live on {p.where} until <Ends p={p} />. Winners are drawn{' '}
          <DrawWhen p={p} /> and announced {p.announce}.
        </li>
        <li>
          <B>Who:</B> legal residents of the 50 United States and the District of Columbia, 18 or older (or the age of
          majority in their state, if higher).
        </li>
        <li>
          <B>Limit:</B> one prize per person across all SpySocial giveaways (Instagram, Threads, X, Discord).
        </li>
        <li>
          <B>Free:</B> no purchase necessary. Buying anything does not improve your chances.
        </li>
      </Bullets>

      <H2>1. Sponsor</H2>
      <P>
        The giveaway (the "Giveaway") is run by {sponsor}, the operator of SpySocial (the "Sponsor", "we" or "us")
        {OPERATOR.address ? `, ${OPERATOR.address}` : ''}. Contact: <SupportEmail subject={subject} />. The Giveaway runs
        on {p.name} only; SpySocial giveaways on other platforms are separate promotions with their own rules and draws.
      </P>

      <H2>2. Not {p.name}, Apple or Google</H2>
      <P>
        <B>{p.release}</B> By entering, you also confirm you are providing your information to the Sponsor and not to{' '}
        {p.name}. Apple and Google are not sponsors of this giveaway and are not involved in it in any way.
      </P>

      <H2>3. No purchase necessary</H2>
      <P>
        No purchase or payment of any kind is necessary to enter or win. A purchase (including a SpySocial membership)
        does not improve your chances of winning. Void where prohibited or restricted by law.
      </P>

      <H2>4. Who can enter</H2>
      <P>
        The Giveaway is open only to legal residents of the 50 United States and the District of Columbia who are{' '}
        <B>18 years of age or older</B> (or the age of majority where they live, if higher) when they enter. The
        Sponsor's employees, contractors and owners, and their immediate family members (spouse, parents, children,
        siblings and their spouses) and people living in the same household, may not enter. SpySocial moderators (people with a Moderator role in any SpySocial community), and the people living in their households, may not enter either. {p.eligibility} One prize per
        person and per household. <B>Limit: one prize per person across all SpySocial giveaways (Instagram, Threads, X,
        Discord)</B>: a person who has already won a SpySocial giveaway can't win this one, and a winner of this one
        can't win a later one.
      </P>

      <H2>5. When</H2>
      <P>
        The Giveaway starts from the moment the giveaway post goes live on {p.where} (as shown by the post's time on{' '}
        {p.name}), and ends at <Ends p={p} /> (the "Entry Period"). Entries made after the Entry Period ends do not count.
        The Sponsor's clock is the official clock of the Giveaway.
      </P>

      <H2>6. How to enter</H2>
      <P>During the Entry Period:</P>
      <Bullets>{p.steps}</Bullets>
      <P>
        {p.counting} Entries made with fake, duplicate, spam or automated (bot) accounts, bought followers, replies or
        reactions, or any script or tool are void, and every entry of a person who uses them may be disqualified.
      </P>

      <H2>7. The prize</H2>
      <P>
        There are <B>{WINNERS} prizes</B>. Each prize is <B>{MONTHS} months of SpySocial Membership</B>, added directly
        to the winner's SpySocial account by the SpySocial team. Membership is the only thing SpySocial sells. It unlocks
        every premium pack for everyone in a room the member hosts or at their Play Online table, and adds Pack Creator,
        50% more XP, members-only tables and Practice Games. It works wherever the winner signs in to their SpySocial
        account, on iPhone, iPad and Android. SpySocial itself is a free download on the App Store and Google Play.
      </P>
      <P>
        <B>Approximate retail value (ARV):</B> {ARV_EACH} per prize ({MONTHS} months at the Monthly Membership's US price
        of {money(MONTHLY_USD)} a month). Total ARV of all prizes: <B>{ARV_TOTAL}</B>.
      </P>
      <P>
        The membership is added for {MONTHS} months (92 days) from the day we add it and does not renew or charge
        anything: no card or store subscription is needed, and nothing is billed when it ends. To receive and keep it,
        the winner needs a <B>saved SpySocial account</B> (signed in with email, Apple or Google), not a guest account,
        which can be lost with the device; a winner who plays as a guest can save their account in the app first. If the
        winner already has an active paid membership, we'll agree with them how the prize is added (for example, so it
        covers the {MONTHS} months after their current membership); the prize does not refund, pause or cancel a
        subscription in the App Store or Google Play.
      </P>
      <P>
        The prize has no cash value. It can't be exchanged for cash, transferred, sold or given to another person or
        account, and no substitution is allowed, except that the Sponsor may substitute a prize of equal or greater value
        if the stated prize becomes unavailable. Each winner is solely responsible for any taxes on the prize. Because
        each prize is worth less than $600, we don't expect to send a tax form. You don't have to post about the prize.
        If you do, please say you got it free in a giveaway.
      </P>

      <H2>8. How winners are chosen</H2>
      <P>
        The Sponsor will draw {WINNERS} winners and 3 alternates at random <DrawWhen p={p} />, from all eligible
        entries received during the Entry Period, using a random number generator. The draw's seed and the number of eligible
        entries are recorded so the draw can be checked. Each {p.accountWord} can win only once, and people who have
        already won another SpySocial giveaway are left out of the draw. The giveaways are drawn one after another in
        this order: Instagram, Threads, X, Discord. If the same person is drawn in more than one, they get one prize
        (from the first draw) and the later prize goes to the next alternate in that draw. Before the draw, the Sponsor
        removes entries that don't count (section 6) and accounts that are not eligible. The Sponsor's decisions on eligibility and the
        draw are final. <B>The odds of winning depend on the number of eligible entries received.</B>
      </P>

      <H2>9. How winners are told</H2>
      <P>
        The winners' {p.name} usernames will be announced <DrawWhen p={p} /> {p.announce}. Each winner will also be contacted by{' '}
        {p.contact}. To claim the prize, reply within <B>72 hours of our message</B> with your SpySocial username (you may also tell us
        the email or sign-in method on your account, which is optional and only helps us find it). We may ask you to
        confirm that you meet the rules (for example, your age and state). If a winner doesn't reply in time, can't be
        confirmed, {platform === 'discord' ? 'is no longer a member of the server' : `doesn't follow our ${p.name} account`},
        or doesn't meet these rules, the prize is forfeited and goes to the next alternate, in the order drawn. We add
        the prize as soon as we can after a winner replies, normally within a few days. If a winner doesn't have a
        SpySocial account yet, they can make a free one (it takes a minute in the app) and send us the username within
        the same 72 hours. If the prize can't be awarded after the alternates, we may leave it unawarded. Announcing your{' '}
        {p.name} username is the only publicity use we make of an entry. We won't use a winner's name, photo or likeness
        in ads or other promotion without separate permission, which is always optional.
      </P>

      <H2>10. General conditions</H2>
      <P>
        By entering, you agree to these Official Rules and the Sponsor's decisions, which are final on all matters about
        the Giveaway. Using SpySocial is also subject to our <PageLink to="/terms">Terms of Service</PageLink> and{' '}
        <PageLink to="/rules">Community Rules</PageLink>. The Sponsor may disqualify anyone who tampers with the
        Giveaway, enters in a way these rules don't allow, or acts in an unsportsmanlike or harmful way. If the Giveaway
        can't run as planned (for example because of fraud, a technical failure, or {p.name} removing the post or
        entries), the Sponsor may cancel, change or suspend it, and may choose the winners from the eligible entries
        received before the problem. Entries {p.name} hides or removes, or that we can't see for any reason, may not be
        counted. These rules may be updated to correct mistakes or make things clearer; the "Last Updated" date above
        shows the latest version.
      </P>

      <H2>11. Limitation of liability</H2>
      <P>
        To the fullest extent the law allows, by entering you release the Sponsor, {p.company}, Apple and Google, and
        their officers, employees and agents, from any claim, loss or damage arising from the Giveaway, your entry, or
        receiving or using a prize, and agree they are not responsible for lost, late, hidden or incomplete entries, for
        any technical, network or service failure, or for errors in these rules or in running the Giveaway. Nothing in
        these rules limits liability that can't be limited by law.
      </P>

      <H2>12. Privacy</H2>
      <P>
        We use the information we get through the Giveaway (your {p.name} username
        {platform === 'discord' ? ' and ID, and your reaction' : ' and replies'}, and what a winner sends us) only to run
        the Giveaway: to count entries, draw and contact winners, add prizes and publish the winners' usernames. We don't
        sell it or use it for marketing. {p.name} handles your data under its own privacy policy. Our{' '}
        <PageLink to="/privacy">Privacy Policy</PageLink> explains how we handle personal information. We keep the entry
        list, the draw record and winners' replies for 12 months after the draw, then delete them, except what the law
        requires us to keep.
      </P>

      <H2>13. Governing law</H2>
      <P>
        The Giveaway and these rules are governed by the laws of the Commonwealth of Pennsylvania, United States, without
        regard to its conflict-of-law rules. Any dispute will be handled as our{' '}
        <PageLink to="/terms">Terms of Service</PageLink> describe.
      </P>

      <H2>14. Winners' names</H2>
      <P>
        To get the list of winners ({p.name} usernames), email <SupportEmail subject={`${subject} winners`} /> before
        January 31, 2027.
      </P>

      <H2>15. Contact</H2>
      <P>
        Questions about the Giveaway: <SupportEmail subject={subject} />, or write to {sponsorShort}
        {OPERATOR.address ? `, ${OPERATOR.address}` : ''}.
      </P>
    </LegalPage>
  )
}

export default PlatformGiveaway
