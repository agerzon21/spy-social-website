import { LegalPage } from '../components/legal/LegalPage'
import { Callout } from '../components/legal/Callout'
import { B, Bullets, H2, OutLink, P, PageLink, SupportEmail } from '../components/legal/LegalText'
import { OPERATOR } from '../lib/legalRelease'

// The official rules of the December 2026 Instagram giveaway (www.spysocial.app/instagram-giveaway; /giveaway is the
// giveaways hub since Dec 3 evening, GiveawayHub.tsx; owner GO Thu Dec 3, 2026;
// app repo .claude/handoff/scratchpad/launch-1208/GIVEAWAY-1203.md). English only, like the other legal pages.
// The prize is membership, the only thing sold in the SpySocial app (Press.tsx PRICES_USD: $3.99 a month), granted on the
// winner's account by the team (the app's owner_grant, a Monthly Membership for 92 days), never through a store.

const UPDATED = 'December 4, 2026'
const WINNERS = 5
const MONTHLY_USD = 3.99
const MONTHS = 3
const money = (n: number) => `$${n.toFixed(2)}`
const ARV_EACH = money(MONTHLY_USD * MONTHS)
const ARV_TOTAL = money(MONTHLY_USD * MONTHS * WINNERS)
const IG = 'https://www.instagram.com/spysocial.game'
const Handle = () => <OutLink href={IG}>@spysocial.game</OutLink>

const sponsor = OPERATOR.legalName ?? 'SpySocial'
const sponsorShort = OPERATOR.name ?? 'SpySocial'

const InstagramGiveaway: React.FC = () => (
  <LegalPage english title="SpySocial Instagram Giveaway" updated={<>Last Updated: {UPDATED}</>}>
    <P>
      <B>Updated December 3, 2026:</B> the end date was extended to <B>December 14, 2026 at 11:59 PM Eastern Time</B>;
      winners are now drawn and announced on December 15, 2026. Entries already made still count.
    </P>
    <P>
      <B>Updated December 4, 2026:</B> SpySocial moderators and the people living in their households may not enter
      (section 4). Each entry must tag a different friend. Entries already made by anyone else still count.
    </P>
    <Callout title="Watch out for fake giveaway accounts">
      <P>
        We only ever contact winners by direct message from our official Instagram account, <Handle />. We will{' '}
        <B>never</B> ask you for a payment, a fee, your password, a code, or card or bank details, and we will never
        ask you to click a link to log in. Any account that does is not us: please report it to Instagram.
      </P>
    </Callout>

    <H2>The short version</H2>
    <P>
      These are the official rules of the SpySocial <B>Instagram</B> giveaway. This giveaway runs on Instagram only:
      our giveaways on other platforms are separate, each with its own rules (see{' '}
      <PageLink to="/giveaway">all SpySocial giveaways</PageLink>).
    </P>
    <Bullets>
      <li>
        <B>Prize:</B> {WINNERS} winners, each gets <B>{MONTHS} months of SpySocial Membership</B>, added to their
        SpySocial account by our team.
      </li>
      <li>
        <B>How to enter:</B> follow <Handle /> on Instagram and comment on the giveaway post tagging at least one friend.
        Each comment with a tag is one entry, up to <B>10 entries</B> per account.
      </li>
      <li>
        <B>When:</B> from the moment the giveaway post goes live on <B>@spysocial.game</B> (on or about December 3, 2026, as shown by the post's time on Instagram) until{' '}
        <B>December 14, 2026 at 11:59 PM Eastern Time</B>. Winners are drawn and announced on December 15, 2026.
      </li>
      <li>
        <B>Who:</B> legal residents of the 50 United States and the District of Columbia, 18 or older (or the age of majority in their state, if higher).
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
      {OPERATOR.address ? `, ${OPERATOR.address}` : ''}. Contact: <SupportEmail subject="Instagram giveaway" />. The Giveaway runs on Instagram only; SpySocial
      giveaways on other platforms (Threads, X, Discord) are separate promotions with their own rules and draws.
    </P>

    <H2>2. Not Instagram, Apple or Google</H2>
    <P>
      <B>
        This promotion is in no way sponsored, endorsed or administered by, or associated with, Instagram. Entrants
        release Instagram from all responsibility.
      </B>{' '}
      By entering, you also confirm you are providing your information to the Sponsor and not to Instagram or Meta.
      Apple and Google are not sponsors of this giveaway and are not involved in it in any way.
    </P>

    <H2>3. No purchase necessary</H2>
    <P>
      No purchase or payment of any kind is necessary to enter or win. A purchase (including a SpySocial membership)
      does not improve your chances of winning. Void where prohibited or restricted by law.
    </P>

    <H2>4. Who can enter</H2>
    <P>
      The Giveaway is open only to legal residents of the 50 United States and the District of Columbia who are{' '}
      <B>18 years of age or older</B> (or the age of majority where they live, if higher) when they enter. The Sponsor's employees, contractors and owners, and their
      immediate family members (spouse, parents, children, siblings and their spouses) and people living in the same
      household, may not enter. SpySocial moderators (people with a Moderator role in any SpySocial community), and the people living in their households, may not enter either. You need a public or otherwise visible Instagram account, so we can see your entries.
      One prize per person and per household. <B>Limit: one prize per person across all SpySocial giveaways
      (Instagram, Threads, X, Discord)</B>: a person who has already won a SpySocial giveaway can't win this one,
      and a winner of this one can't win a later one.
    </P>

    <H2>5. When</H2>
    <P>
      The Giveaway starts from the moment the giveaway post goes live on <B>@spysocial.game</B> (on or about December 3, 2026, as shown by the post's time on Instagram), and ends on{' '}
      <B>December 14, 2026 at 11:59 PM Eastern Time</B> (EST, UTC-5) (the "Entry Period"). Comments posted after the Entry Period
      ends do not count. The Sponsor's clock is the official clock of the Giveaway.
    </P>

    <H2>6. How to enter</H2>
    <P>During the Entry Period:</P>
    <Bullets>
      <li>
        Follow <Handle /> on Instagram (you must still follow it when the winners are drawn); and
      </li>
      <li>
        Comment on the Giveaway post on <B>@spysocial.game</B>, tagging at least one friend (another real Instagram
        account, with an @).
      </li>
    </Bullets>
    <P>
      Each separate comment that tags at least one friend is <B>one entry</B>. You can enter up to{' '}
      <B>10 times per Instagram account</B>, to keep it fair: comments beyond 10 still show on Instagram but don't add
      entries. Each comment must tag a different friend; tagging the same friend again doesn't add an entry. A comment without a tag, a tag of @spysocial.game itself, or an exact copy of a comment you already
      posted does not count. Only comments on the Giveaway post count (not replies to other comments, messages or Stories). A comment you delete before the draw does not count. Tagged friends don't have to do anything, and being tagged does not enter them. Please only tag people you know, and don't mass-tag or spam; Instagram may limit that, and spam comments may be disqualified. One
      person may enter from one Instagram account only. Entries made with fake, duplicate, spam or automated (bot)
      accounts, bought followers or comments, or any script or tool are void, and every entry of a person who uses
      them may be disqualified.
    </P>

    <H2>7. The prize</H2>
    <P>
      There are <B>{WINNERS} prizes</B>. Each prize is <B>{MONTHS} months of SpySocial Membership</B>, added directly to
      the winner's SpySocial account by the SpySocial team. Membership is the only thing sold in the SpySocial app (merch is sold separately by our shop partner at shop.spysocial.app). It unlocks
      every premium pack for everyone in a room the member hosts or at their Play Online table, and adds Pack Creator,
      50% more XP, members-only tables and Practice Games. It works wherever the winner signs in to their SpySocial
      account, on iPhone, iPad and Android. SpySocial itself is a free download on the App Store and Google Play.
    </P>
    <P>
      <B>Approximate retail value (ARV):</B> {ARV_EACH} per prize ({MONTHS} months at the Monthly Membership's US price
      of {money(MONTHLY_USD)} a month). Total ARV of all prizes: <B>{ARV_TOTAL}</B>.
    </P>
    <P>
      The membership is added for {MONTHS} months (92 days) from the day we add it and does not renew or charge anything: no
      card or store subscription is needed, and nothing is billed when it ends. To receive and keep it, the winner
      needs a <B>saved SpySocial account</B> (signed in with email, Apple or Google), not a guest account, which can be
      lost with the device; a winner who plays as a guest can save their account in the app first. If the winner
      already has an active paid membership, we'll agree with them how the prize is added (for example, so it covers
      the {MONTHS} months after their current membership); the prize does not refund, pause or cancel a subscription
      in the App Store or Google Play.
    </P>
    <P>
      The prize has no cash value. It can't be exchanged for cash, transferred, sold or given to another person or
      account, and no substitution is allowed, except that the Sponsor may substitute a prize of equal or greater value
      if the stated prize becomes unavailable. Each winner is solely responsible for any taxes on the prize. Because each prize is worth less than $600, we don't expect to send a tax form. You don't have to post about the prize. If you do, please say you got it free in a giveaway.
    </P>

    <H2>8. How winners are chosen</H2>
    <P>
      On <B>December 15, 2026</B>, the Sponsor will draw {WINNERS} winners and 3 alternates at random from all eligible
      entries received during the Entry Period, using a random number generator. The draw's seed and the number of
      eligible entries are recorded so the draw can be checked. Each Instagram account can win only once, and people who have already won another SpySocial giveaway are left out of the draw. The giveaways are drawn one after another in this order: Instagram, Threads, X, Discord. If the same person is drawn in more than one, they get one prize (from the first draw) and the later prize goes to the next alternate in that draw. Before the
      draw, the Sponsor removes comments that don't count (section 6), entries over 10 per account, and accounts that
      are not eligible. The Sponsor's decisions on eligibility and the draw are final.{' '}
      <B>The odds of winning depend on the number of eligible entries received.</B>
    </P>

    <H2>9. How winners are told</H2>
    <P>
      The winners' Instagram usernames will be announced on December 15, 2026 in an Instagram story or post on{' '}
      <Handle />. Each winner will also get a direct message from <B>@spysocial.game only</B>. To claim the prize, reply
      to that message within <B>72 hours</B> with your SpySocial username (you may also tell us the email or sign-in
      method on your account, which is optional and only helps us find it). We may ask you to confirm that you meet the
      rules (for example, your age and state). If a winner doesn't reply in time, can't be confirmed, doesn't follow{' '}
      @spysocial.game, or doesn't meet these rules, the prize is forfeited and goes to the next alternate, in the order
      drawn. We add the prize as soon as we can after a winner replies, normally within a few days. If a winner doesn't have a SpySocial account yet, they can make a free one (it takes a minute in the app) and send us the username within the same 72 hours. If the prize can't be awarded after the alternates, we may leave it unawarded. Announcing your Instagram username is the only publicity use we make of an entry. We won't use a winner's name, photo or likeness in ads or other promotion without separate permission, which is always optional.
    </P>

    <H2>10. General conditions</H2>
    <P>
      By entering, you agree to these Official Rules and the Sponsor's decisions, which are final on all matters about
      the Giveaway. Using SpySocial is also subject to our <PageLink to="/terms">Terms of Service</PageLink> and{' '}
      <PageLink to="/rules">Community Rules</PageLink>. The Sponsor may disqualify anyone who tampers with the Giveaway,
      enters in a way these rules don't allow, or acts in an unsportsmanlike or harmful way. If the Giveaway can't run
      as planned (for example because of fraud, a technical failure, or Instagram removing the post or comments), the
      Sponsor may cancel, change or suspend it, and may choose the winners from the eligible entries received before the
      problem. Comments Instagram hides or removes, or that we can't see for any reason, may not be counted. These rules
      may be updated to correct mistakes or make things clearer; the "Last Updated" date above shows the latest version.
    </P>

    <H2>11. Limitation of liability</H2>
    <P>
      To the fullest extent the law allows, by entering you release the Sponsor, Instagram (Meta Platforms, Inc.),
      Apple and Google, and their officers, employees and agents, from any claim, loss or damage arising from the
      Giveaway, your entry, or receiving or using a prize, and agree they are not responsible for lost, late, hidden or
      incomplete comments, for any technical, network or service failure, or for errors in these rules or in running
      the Giveaway. Nothing in these rules limits liability that can't be limited by law.
    </P>

    <H2>12. Privacy</H2>
    <P>
      We use the information we get through the Giveaway (your Instagram username and comments, and what a winner sends
      us) only to run the Giveaway: to count entries, draw and contact winners, add prizes and publish the winners'
      usernames. We don't sell it or use it for marketing. Our <PageLink to="/privacy">Privacy Policy</PageLink>{' '}
      explains how we handle personal information. We keep the entry list, the draw record and winners' replies for 12 months after the draw, then delete them, except what the law requires us to keep.
    </P>

    <H2>13. Governing law</H2>
    <P>
      The Giveaway and these rules are governed by the laws of the Commonwealth of Pennsylvania, United States, without
      regard to its conflict-of-law rules. Any dispute will be handled as our <PageLink to="/terms">Terms of Service</PageLink>{' '}
      describe.
    </P>

    <H2>14. Winners' names</H2>
    <P>
      To get the list of winners (Instagram usernames), email <SupportEmail subject="Instagram giveaway winners" /> before January 31, 2027.
    </P>

    <H2>15. Contact</H2>
    <P>
      Questions about the Giveaway: <SupportEmail subject="Instagram giveaway" />, or write to {sponsorShort}
      {OPERATOR.address ? `, ${OPERATOR.address}` : ''}.
    </P>
  </LegalPage>
)

export default InstagramGiveaway
