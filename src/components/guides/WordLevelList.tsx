import type { WordLevel } from '../../guides/words'
import DisplayHeading from '../ui/DisplayHeading'
import CopyButton from './CopyButton'
import s from './guides.module.css'

const ABOUT: Record<WordLevel['id'], string> = {
  easy: 'One look and everybody knows it. Good with kids, and for a first round with people who have never played.',
  medium: 'These share parts with other things. A windmill, a barn and a log cabin all have a door and a roof, so the imposter has a real chance.',
  hard: 'Scenes, jobs and ideas. For groups that have played a few rounds and want to argue.',
  winter: 'Two dozen extra for December, on top of the 200.',
}

const EN = { about: ABOUT, copy: (n: number) => `Copy these ${n} words`, copied: 'Copied' }

/** One level: its title, the button that copies it, a line about it and the words by group. */
const WordLevelList = ({ level, t = EN }: { level: WordLevel; t?: typeof EN }) => {
  const words = level.groups.flatMap((g) => g.words)
  return (
    <>
      <div className={s.levelHead}>
        <DisplayHeading size={3} id={level.id}>{level.name}</DisplayHeading>
        <CopyButton text={words.join('\n')} label={t.copy(words.length)} done={t.copied} />
      </div>
      <p>{t.about[level.id]}</p>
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

export default WordLevelList
