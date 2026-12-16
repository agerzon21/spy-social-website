import type { CSSProperties, FormEvent } from 'react'
import teal from '../../../assets/home/wow/crowd-teal.svg'
import coral from '../../../assets/home/wow/crowd-coral.svg'
import rose from '../../../assets/home/wow/crowd-rose.svg'
import lime from '../../../assets/home/wow/crowd-lime.svg'
import yellow from '../../../assets/home/wow/crowd-yellow.svg'
import lilac from '../../../assets/home/wow/crowd-lilac.svg'
import blue from '../../../assets/home/wow/crowd-blue.svg'
import mint from '../../../assets/home/wow/crowd-mint.svg'
import { useLang, useT } from '../../../i18n'
import { LIVE } from '../../../lib/legalRelease'
import JoinCodeForm from '../JoinCodeForm'
import { strings } from './playWith.strings'
import { useReveal } from './useReveal'
import wow from './wow.module.css'
import s from './playWith.module.css'

// The eight Agent Colors (the app's own), in the row's order, and the order their seats fill in.
const AGENTS = [
  { name: 'Teal', src: teal, color: '#64a591', seat: 2 },
  { name: 'Coral', src: coral, color: '#fe8a8d', seat: 5 },
  { name: 'Lilac', src: lilac, color: '#b5aded', seat: 0 },
  { name: 'Yellow', src: yellow, color: '#f4d532', seat: 6 },
  { name: 'Rose', src: rose, color: '#f35c9d', seat: 3 },
  { name: 'Mint', src: mint, color: '#a1f2d2', seat: 7 },
  { name: 'Blue', src: blue, color: '#709bf1', seat: 1 },
  { name: 'Lime', src: lime, color: '#a6f761', seat: 4 },
] as const

/** "Your crew. Or strangers." in its two sentences (every language's line has two), one over each half. */
const halves = (title: string): [string, string] => {
  const m = title.match(/^(.+?[.。।؟!])\s*(.+)$/)
  return m ? [m[1], m[2]] : [title, '']
}

/**
 * "Agent Teal" in two: the word every name shares (first in most languages, last in Hindi and Bengali) and the colour.
 * A language that joins them keeps its names whole. The soft hyphens are for narrower places than these.
 */
const splitNames = (names: Record<(typeof AGENTS)[number]['name'], string>): { agent: string; color: string; after: boolean }[] => {
  const clean = AGENTS.map((a) => names[a.name].replace(/\u00AD/g, ''))
  const words = clean[0].split(' ')
  const first = words[0]
  const last = words[words.length - 1]
  if (words.length > 1 && clean.every((n) => n.startsWith(`${first} `))) return clean.map((n) => ({ agent: first, color: n.slice(first.length + 1), after: false }))
  if (words.length > 1 && clean.every((n) => n.endsWith(` ${last}`))) return clean.map((n) => ({ agent: last, color: n.slice(0, -last.length - 1), after: true }))
  return clean.map((color) => ({ agent: '', color, after: false }))
}

/** Join pressed before there's a whole code in the box: the cursor goes to the box. */
const askForCode = (e: FormEvent<HTMLDivElement>) => {
  if (e.currentTarget.querySelector('button[aria-disabled="true"]')) e.currentTarget.querySelector('input')?.focus()
}

/**
 * Who you play with (home-wow-1215). With friends: the room-code box on a paper ticket (the header's Join a room lands
 * here, #join). With strangers, once LIVE.playOnline is on: the eight Agent Colors across the whole screen, and their
 * seats light up one after another.
 */
const PlayWith = () => {
  const online = LIVE.playOnline
  const { lang } = useLang()
  const who = useT().home.who
  const t = strings[lang] ?? strings.en
  const [crew, others] = online ? halves(who.titleOnline) : [who.titleCrew, '']
  const names = splitNames(who.agents)
  const ref = useReveal<HTMLElement>(`.${wow.reveal}, .${s.seat}`)

  return (
    <section id="join" ref={ref} className={`${s.section} ${online ? '' : s.alone}`} aria-labelledby="ways-title">
      <div className={`${wow.wide} ${s.crew}`}>
        <div className={wow.reveal}>
          <h2 id="ways-title" className={wow.title}>
            {crew}
          </h2>
          <p className={wow.lede}>{t.crew}</p>
        </div>
        <div className={`${wow.reveal} ${s.ticketBox}`} style={{ '--i': 1 } as CSSProperties}>
          <div className={s.ticket}>
            <div className={s.code} onSubmit={askForCode}>
              <JoinCodeForm />
            </div>
            <p className={s.stub}>
              <b>3–21</b>
              <span>{t.players}</span>
            </p>
          </div>
        </div>
      </div>

      {online && (
        <div className={s.strangers}>
          <div className={`${wow.wide} ${wow.reveal} ${s.head}`}>
            <h2 className={wow.title}>{others}</h2>
            <p className={wow.lede}>
              {t.strangers} {who.needsAccount}
            </p>
          </div>
          <ul className={s.row} aria-label={who.agentsLabel}>
            {AGENTS.map((a, i) => (
              <li key={a.name} className={s.seat} style={{ '--c': a.color, '--seat': a.seat } as CSSProperties}>
                <img src={a.src} alt="" width={400} height={400} loading="lazy" decoding="async" />
                <p>
                  {names[i].agent && !names[i].after && <span>{names[i].agent} </span>}
                  {names[i].color}
                  {names[i].after && <span> {names[i].agent}</span>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default PlayWith
