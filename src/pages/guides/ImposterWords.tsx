import CopyButton from '../../components/guides/CopyButton'
import GuidePage, { Jump } from '../../components/guides/GuidePage'
import WordDealer from '../../components/guides/WordDealer'
import s from '../../components/guides/guides.module.css'
import SiteLink from '../../components/SiteLink'
import DisplayHeading from '../../components/ui/DisplayHeading'
import { WORDS, type WordLevel } from '../../guides/words'

const ABOUT: Record<WordLevel['id'], string> = {
  easy: 'One look and everybody knows it. Good with kids, and for a first round with people who have never played.',
  medium: 'These share parts with other things. A windmill, a barn and a log cabin all have a door and a roof, so the imposter has a real chance.',
  hard: 'Scenes, jobs and ideas. For groups that have played a few rounds and want to argue.',
  winter: 'Two dozen extra for December, on top of the 200.',
}

const Level = ({ level }: { level: WordLevel }) => {
  const words = level.groups.flatMap((g) => g.words)
  return (
    <>
      <div className={s.levelHead}>
        <DisplayHeading size={3} id={level.id}>{level.name}</DisplayHeading>
        <CopyButton text={words.join('\n')} label={`Copy these ${words.length} words`} done="Copied" />
      </div>
      <p>{ABOUT[level.id]}</p>
      <dl className={s.words}>
        {level.groups.map((g) => (
          <div key={g.hint}>
            {level.groups.length > 1 && <dt>{g.hint}</dt>}
            <dd>{g.words.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}

/** /imposter-game-words: 200 words in three levels, a Christmas and New Year list, and the dealer. English only. */
const ImposterWords = () => (
  <GuidePage
    guide="words"
    title="200 imposter game words you can also draw"
    lede="Pick a word from the lists, or let one phone deal it so that nobody has to sit the round out. Every word works for the talking game and for the drawing game."
    facts={[
      ['200 words', <><Jump to="#easy">Easy</Jump>, <Jump to="#medium">Medium</Jump>, <Jump to="#hard">Hard</Jump></>],
      ['24 extra', <Jump to="#winter">Christmas and New Year</Jump>],
      ['Hints', 'Each group has a name you can give the imposter'],
      ['Players', '3 or more'],
    ]}
  >
    <DisplayHeading size={3} id="deal">Deal a word with one phone</DisplayHeading>
    <p>Pass the phone around. Everybody sees the same word, except the imposter.</p>
    <WordDealer lang="en" />

    {WORDS.en.map((level) => <Level key={level.id} level={level} />)}

    <DisplayHeading size={3} id="rules">The rules in five lines</DisplayHeading>
    <ol>
      <li>Everybody gets the same secret word. One person, the imposter, gets nothing or only a hint.</li>
      <li>Go around the table. Each person says one word that fits the secret, or draws one small part of it.</li>
      <li>Go around a second time.</li>
      <li>Count to three and point at the person you think is the imposter.</li>
      <li>An imposter who was caught gets one guess at the word. A right guess wins the round.</li>
    </ol>
    <p>
      Want to draw? Here are the <SiteLink to="/imposter-drawing-game">rules for the drawing version, with a sheet to print</SiteLink>.
      Only three of you? <SiteLink to="/games-for-3-players#imposter">That works too</SiteLink>.
    </p>

    <DisplayHeading size={3} id="good-words">What makes a good word</DisplayHeading>
    <p>If you want to add your own, three checks help:</p>
    <ul>
      <li><b>Everybody knows it.</b> Ask yourself about the youngest person at the table, not the cleverest.</li>
      <li><b>It has at least five parts.</b> A snail has a shell, a spiral, two feelers, a trail and a leaf to eat. A ball has one, and you run out after the first player.</li>
      <li><b>Something else looks a bit like it.</b> If nothing does, the imposter is found in the first round.</li>
    </ul>
    <p>Leave out words with two meanings, such as bat or crane. Half the table will describe the animal and the other half the thing, and you will blame the wrong person.</p>
    <p>Is the imposter caught every time? Give the name of the group as a hint. Does the imposter always win? Drop the hint, or go up a level, because harder words are harder to guess.</p>
  </GuidePage>
)

export default ImposterWords
