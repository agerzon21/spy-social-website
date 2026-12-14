import CopyButton from '../../components/guides/CopyButton'
import GuidePage from '../../components/guides/GuidePage'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import ActionLink from '../../components/ui/ActionLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { WORDS } from '../../guides/words'

const Message = ({ to, text }: { to: string; text: string }) => (
  <div className={s.message}>
    <span>{to}</span>
    <p>{text}</p>
    <CopyButton text={text} label="Copy" done="Copied" />
  </div>
)

const list = (level: string, hints: string[], n: number) =>
  WORDS.en.find((l) => l.id === level)!.groups.filter((g) => hints.includes(g.hint)).flatMap((g) => g.words.slice(0, n)).join(', ')

/** /games-for-video-calls: a ten-minute game with paper and pens, minute by minute. English only. */
const VideoCall = () => (
  <GuidePage
    guide="call"
    title="A 10-minute game for your next video call"
    lede="Everybody gets the same secret word, except one person. You draw, you hold it up to the camera, and you find out who is bluffing. Works on FaceTime, Zoom, WhatsApp, Google Meet or any other call."
    facts={[
      ['Players', '4 to 10. One of them is the host'],
      ['You need', 'Paper and a thick, dark pen for everybody'],
      ['Also', 'A way to message each person alone: text, WhatsApp or the private chat of the call'],
    ]}
    next={
      <>
        <ActionLink href="/print/video-call-game.pdf">Get the 2 pages as a PDF</ActionLink>
        <p className={s.nextNote}>For the host: the plan and every message, ready to send. Free, no sign-up.</p>
      </>
    }
  >
    <DisplayHeading size={3} id="plan">The ten minutes</DisplayHeading>
    <h3>Minute 1: explain</h3>
    <p>Read this out: “I’m sending all of you the same secret word, except one. That person is the spy. Everybody draws one small part of the thing and holds it up. Then we vote.”</p>
    <h3>Minute 2: send the word</h3>
    <p>To each person alone. One of them gets “You are the spy” instead.</p>
    <h3>Minutes 3 and 4: draw</h3>
    <p>The host calls one name at a time. Ten seconds, one small part, on your own paper, then up to the camera. Draw something nobody has shown yet. Go around twice if you are five or fewer.</p>
    <h3>Minute 5: vote</h3>
    <p>The host counts to three and everybody says one name. The person with the most votes tells the truth. A spy who was caught gets one guess at the word. Right guess, spy wins.</p>
    <h3>Minutes 6 to 10: once more</h3>
    <p>With a new host. This time nobody needs the rules.</p>
    <figure className={s.figure}>
      <div className={s.four}>
        {['A triangle', 'A chimney with smoke', 'A campfire', 'A door'].map((alt, i) => (
          <img key={alt} className={s.paper} src={`/images/guides/house-${i + 1}.svg`} alt={alt} width={300} height={300} loading="lazy" />
        ))}
      </div>
      <figcaption className={s.caption}>The word was house. The spy saw a triangle and some smoke, thought of a tent, and drew the campfire.</figcaption>
    </figure>

    <DisplayHeading size={3} id="messages">Messages to copy</DisplayHeading>
    <Message to="The evening before, to the group" text="Bring paper and a thick pen to the call tomorrow. We’re playing a ten-minute game and one of you will be lying to us." />
    <Message to="To everybody except one, each person alone" text="The word is HOUSE. One of us doesn’t know it. Draw one small part of it, but don’t make it too easy." />
    <Message to="To one person, alone" text="You are the spy. You don’t know the word. Watch what the others draw, add something that fits, and look relaxed." />

    <DisplayHeading size={3} id="words">Words everybody knows</DisplayHeading>
    <ul>
      <li><b>Easy, good with kids:</b> {list('easy', ['Animals', 'Food', 'Outside'], 4)}</li>
      <li><b>Harder:</b> {list('medium', ['People', 'Buildings and places', 'Objects'], 4)}</li>
      <li><b>Winter holidays:</b> {list('winter', ['Christmas and New Year'], 12)}</li>
    </ul>
    <p>More in our <SiteLink to="/imposter-game-words">list of 200 words in three levels</SiteLink>.</p>

    <DisplayHeading size={3} id="no-pens">No pens around? Ask instead of draw</DisplayHeading>
    <p>Send a place instead of a word, for example beach, school, airport or farm. Each person asks somebody one question about the place, such as “Would you take your shoes off there?” Then vote in the same way.</p>

    <DisplayHeading size={3} id="wrong">If something goes wrong</DisplayHeading>
    <ul>
      <li><b>The spy had to start, with nothing to copy.</b> The host calls the names, so call the spy second or third.</li>
      <li><b>Somebody drew the whole thing.</b> Remind everybody: one part, the spy is watching.</li>
      <li><b>Two people share a camera.</b> They play as one player. Small kids play with a grown-up.</li>
      <li><b>You sent the spy message to the wrong person.</b> Take a new word and start again.</li>
    </ul>

    <DisplayHeading size={3} id="two-more">Two more that need nothing at all</DisplayHeading>
    <p><SiteLink to="/games-for-3-players#contact">Contact</SiteLink> and <SiteLink to="/games-for-3-players#fortunately">Fortunately, unfortunately</SiteLink> are pure talking, so they work on a call exactly as they do in a room.</p>
  </GuidePage>
)

export default VideoCall
