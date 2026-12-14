import GuidePage from '../../components/guides/GuidePage'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { PLAY_URL } from '../../lib/playUrl'

/**
 * /play-spy-sketch-online: a private Spy Sketch room in the browser, step by step. The route exists only while
 * LIVE.webPlayClosed is off (from the Dec 21 push, web open step 1); every line follows Help's "Playing in your
 * browser". Private rooms only, so it stays true before and after Play Online opens in browsers. English only.
 */
const SketchBrowser = () => (
  <GuidePage
    guide="browser"
    app={false}
    title="A drawing imposter game in your browser"
    lede="Spy Sketch is our online version of the imposter drawing game. Everybody draws on one board, one of you doesn’t know the word. You open a room, send a link, and play with friends on any computer, tablet or phone."
    facts={[
      ['Players', '3 or more, everybody on their own screen'],
      ['You need', 'A current Chrome, Edge, Firefox or Safari (16.4 or newer)'],
      ['Cost', 'Free. No account needed to start'],
      ['Ages', '13 and up'],
    ]}
    next={
      <>
        <ActionLink href={PLAY_URL}>Open the game</ActionLink>
        <p className={s.nextNote}>play.spysocial.app. Nothing to download.</p>
      </>
    }
  >
    <DisplayHeading size={3} id="start">Start a game with friends</DisplayHeading>
    <ol>
      <li>One of you opens <a href={PLAY_URL}>play.spysocial.app</a>. On <b>I’m new</b>, tap <b>Play</b>. That makes you a guest, with no email and no password.</li>
      <li>Tap <b>Private Room</b>, then <b>Create a Room</b>.</li>
      <li>In the room’s rules, set <b>Game Type</b> to <b>Spy Sketch</b>.</li>
      <li>Send your friends the room code or the invite link. They can join in a browser or in the app on iPhone and Android, and you all play in the same room.</li>
      <li>When everybody is ready, start the game.</li>
    </ol>
    <figure className={s.figure}>
      <img className={s.screen} src="/images/guides/browser-sketch.webp" alt="Spy Sketch in a browser: the shared drawing of a giraffe in the middle, the chat on the left and seven players on the right" width={1280} height={720} loading="lazy" decoding="async" />
      <figcaption className={s.caption}>Spy Sketch on a computer, with example players. Each color is another person’s turn.</figcaption>
    </figure>

    <DisplayHeading size={3} id="round">How a game goes</DisplayHeading>
    <ul>
      <li>Everybody sees the secret word, except the spy.</li>
      <li>You take turns on one shared board. Hint at the word without drawing it outright. The spy adds something vague that could fit.</li>
      <li>Once everybody has had a turn, you can vote, and the spy can guess the word.</li>
      <li>The game runs the turns, keeps the time and counts the votes.</li>
    </ul>
    <p>New to this kind of game? The <SiteLink to="/imposter-drawing-game">paper version</SiteLink> explains it on one page, and you can try it at a table first.</p>

    <DisplayHeading size={3} id="guest">Good to know</DisplayHeading>
    <ul>
      <li><b>A guest lives in one browser.</b> If you clear the browser’s data, the guest is gone. Safari clears it by itself after 7 days without a visit. Save your account if you want to keep it.</li>
      <li><b>Talk while you play.</b> Call each other in any app you like. The game has a text chat, not a voice call.</li>
      <li><b>On a phone?</b> A finger works fine on the board. The app is there too if you play often.</li>
      <li><b>Safety.</b> Any player and any drawing can be reported. How rooms, chat and drawings are kept safe is in <SiteLink to="/support">Help</SiteLink> and on the <SiteLink to="/safety">Safety page</SiteLink>.</li>
    </ul>
  </GuidePage>
)

export default SketchBrowser
