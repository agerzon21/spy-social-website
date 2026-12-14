import { useId, useRef, useState } from 'react'
import type { GuideLocale } from '../../guides/local'
import { WORDS, type WordLevel } from '../../guides/words'
import ui from '../ui/ui.module.css'
import s from './guides.module.css'

const TEXT = {
  en: {
    players: 'How many players?',
    fewer: 'One player fewer',
    more: 'One player more',
    words: 'Which words?',
    hint: 'Give the imposter a hint (the group the word is from)',
    deal: 'Deal the word',
    pass: (n: number) => `Pass the phone to player ${n}`,
    look: 'Show my word',
    player: (n: number) => `Player ${n}`,
    imposter: 'You are the imposter',
    hintIs: (h: string) => `Hint: ${h}`,
    noHint: 'No hint. Listen to the others.',
    keep: 'Remember it, then hide it.',
    hide: 'Hide and pass on',
    ready: 'Everybody is ready',
    start: (n: number) => `Player ${n} starts. Put the phone down and play.`,
    reveal: 'Show the answer',
    was: (n: number) => `Player ${n} was the imposter`,
    again: 'Deal a new word',
    change: 'Change the settings',
  },
  ru: {
    players: 'Сколько игроков?',
    fewer: 'На одного меньше',
    more: 'На одного больше',
    words: 'Какие слова?',
    hint: 'Дать шпиону подсказку (тему слова)',
    deal: 'Раздать слово',
    pass: (n: number) => `Передайте телефон игроку ${n}`,
    look: 'Показать моё слово',
    player: (n: number) => `Игрок ${n}`,
    imposter: 'Вы шпион',
    hintIs: (h: string) => `Подсказка: ${h}`,
    noHint: 'Без подсказки. Слушайте остальных.',
    keep: 'Запомните и спрячьте.',
    hide: 'Спрятать и передать',
    ready: 'Все готовы',
    start: (n: number) => `Начинает игрок ${n}. Положите телефон и играйте.`,
    reveal: 'Показать ответ',
    was: (n: number) => `Шпионом был игрок ${n}`,
    again: 'Раздать новое слово',
    change: 'Изменить настройки',
  },
}
const MIN = 3
const MAX = 12

interface Round {
  word: string
  hint: string
  imposter: number
  first: number
}
type Step = { at: 'setup' } | { at: 'pass' | 'look'; player: number } | { at: 'play' } | { at: 'over' }

const any = (n: number) => Math.floor(Math.random() * n)

/**
 * The word dealer (site-guides-1214): one phone goes round the table and shows each player the word, or that they are
 * the imposter, so nobody has to be the host and sit the round out. Nothing leaves the page and nothing is stored.
 */
const WordDealer = ({ lang = 'en', local }: { lang?: 'en' | 'ru'; local?: GuideLocale }) => {
  const t = local?.dealer ?? TEXT[lang]
  const levels = local?.levels ?? WORDS[lang]
  const name = useId()
  const [players, setPlayers] = useState(4)
  const [level, setLevel] = useState<WordLevel['id']>('easy')
  const [hint, setHint] = useState(true)
  const [round, setRound] = useState<Round | null>(null)
  const [step, setStep] = useState<Step>({ at: 'setup' })
  // The words already dealt here, so one doesn't come back until its list is used up.
  const used = useRef(new Set<string>())

  const deal = () => {
    const all = levels.find((l) => l.id === level)!.groups.flatMap((g) => g.words.map((word) => ({ word, hint: g.hint })))
    let left = all.filter((w) => !used.current.has(w.word))
    if (!left.length) {
      for (const w of all) used.current.delete(w.word)
      left = all
    }
    const pick = left[any(left.length)]
    used.current.add(pick.word)
    setRound({ ...pick, imposter: 1 + any(players), first: 1 + any(players) })
    setStep({ at: 'pass', player: 1 })
  }

  const button = (label: string, onClick: () => void, tone: 'primary' | 'secondary' = 'primary', className = '') => (
    <button type="button" className={`${ui.btn} ${ui[tone]} ${className}`} onClick={onClick}>
      {label}
    </button>
  )

  if (step.at === 'setup' || !round) {
    return (
      <div className={s.dealer}>
        <div className={s.field} role="group" aria-labelledby={`${name}-players`}>
          <span className={s.legend} id={`${name}-players`}>{t.players}</span>
          <div className={s.stepper}>
            <button type="button" aria-label={t.fewer} disabled={players <= MIN} onClick={() => setPlayers(players - 1)}>−</button>
            <output aria-live="polite">{players}</output>
            <button type="button" aria-label={t.more} disabled={players >= MAX} onClick={() => setPlayers(players + 1)}>+</button>
          </div>
        </div>
        <fieldset className={s.field}>
          <legend className={s.legend}>{t.words}</legend>
          <div className={s.choices}>
            {levels.map((l) => (
              <label key={l.id} className={s.choice}>
                <input type="radio" name={name} value={l.id} checked={level === l.id} onChange={() => setLevel(l.id)} />
                <span>{l.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className={s.check}>
          <input type="checkbox" checked={hint} onChange={(e) => setHint(e.target.checked)} />
          {t.hint}
        </label>
        {button(t.deal, deal, 'primary', s.go)}
      </div>
    )
  }

  return (
    <div className={s.dealer}>
      <div className={s.stage} aria-live="polite">
        {step.at === 'pass' && (
          <>
            <p className={s.secret}>{t.pass(step.player)}</p>
            <div className={s.actions}>{button(t.look, () => setStep({ at: 'look', player: step.player }))}</div>
          </>
        )}
        {step.at === 'look' && (
          <>
            <p className={s.who}>{t.player(step.player)}</p>
            {step.player === round.imposter ? (
              <>
                <p className={`${s.secret} ${s.imposter}`}>{t.imposter}</p>
                <p>{hint ? t.hintIs(round.hint) : t.noHint}</p>
              </>
            ) : (
              <>
                <p className={s.secret}>{round.word}</p>
                <p>{t.keep}</p>
              </>
            )}
            <div className={s.actions}>
              {button(t.hide, () => setStep(step.player < players ? { at: 'pass', player: step.player + 1 } : { at: 'play' }))}
            </div>
          </>
        )}
        {step.at === 'play' && (
          <>
            <p className={s.secret}>{t.ready}</p>
            <p>{t.start(round.first)}</p>
            <div className={s.actions}>{button(t.reveal, () => setStep({ at: 'over' }), 'secondary')}</div>
          </>
        )}
        {step.at === 'over' && (
          <>
            <p className={s.who}>{t.was(round.imposter)}</p>
            <p className={s.secret}>{round.word}</p>
            <div className={s.actions}>
              {button(t.again, deal)}
              {button(t.change, () => setStep({ at: 'setup' }), 'secondary')}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default WordDealer
