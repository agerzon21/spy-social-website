/**
 * The mini round's rules (DealtIn): the visitor is dealt a Local's card or the spy's, three agents answer one question
 * each, and exactly one choice is right. Pure and language-free: the words live in dealtIn.strings.ts under these ids.
 */
export const PLACES = ['submarine', 'lighthouse', 'theater', 'skiLodge', 'bakery'] as const
export type PlaceId = (typeof PLACES)[number]

/** The agents at the table: their names are the site's own (home.who.agents), so they exist in every language. */
export const SUSPECTS = ['Teal', 'Coral', 'Yellow'] as const
export type SuspectId = (typeof SUSPECTS)[number]

export type Role = 'local' | 'spy'

export interface Line {
  suspect: SuspectId
  /** Which question (and so which answer of the place's three). */
  q: number
  /** This agent doesn't know the place: the answer is the place's `spy` one. */
  bluff: boolean
}

export interface Round {
  role: Role
  place: PlaceId
  /** The agent who bluffs; nobody when the visitor is the spy. */
  spy: SuspectId | null
  lines: Line[]
  /** What the spy chooses from: the place and three others. */
  places: PlaceId[]
}

type Random = () => number
const pick = <T,>(list: readonly T[], random: Random): T => list[Math.floor(random() * list.length)]
const shuffle = <T,>(list: readonly T[], random: Random): T[] => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Deals a round. Without a `role`, the spy's card comes up 6 times in 10: it's the one that explains the game. */
export function dealRound({ role, not, random = Math.random }: { role?: Role; not?: PlaceId; random?: Random } = {}): Round {
  const mine = role ?? (random() < 0.6 ? 'spy' : 'local')
  const place = pick(PLACES.filter((p) => p !== not), random)
  const spy = mine === 'local' ? pick(SUSPECTS, random) : null
  const questions = shuffle([0, 1, 2], random)
  const others = shuffle(PLACES.filter((p) => p !== place), random).slice(0, 3)
  return {
    role: mine,
    place,
    spy,
    lines: SUSPECTS.map((suspect, i) => ({ suspect, q: questions[i], bluff: suspect === spy })),
    places: shuffle([place, ...others], random),
  }
}

/** The one right answer: the agent who bluffed, or the place. */
export const isRight = (round: Round, choice: SuspectId | PlaceId): boolean =>
  choice === (round.role === 'local' ? round.spy : round.place)
