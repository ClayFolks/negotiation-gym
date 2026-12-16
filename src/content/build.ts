import type {
  Choice,
  DialogueNode,
  Ending,
  EndingKind,
  Scenario,
  TacticId,
} from '../engine/types'

export const NODE_KEYS = [
  'open',
  'band',
  'grid',
  'pause',
  'data',
  'fills',
  'flinch',
  'room',
  'exception',
  'bundle',
  'pressure',
  'peak',
] as const

export const END_KEYS = ['best', 'solid', 'thin', 'fold', 'walk', 'blow'] as const

export const CHOICE_KEYS = [
  'open-anchor',
  'open-ask',
  'open-time',
  'open-yes',
  'band-market',
  'band-silence',
  'band-flinch',
  'band-take',
  'grid-label',
  'grid-mirror',
  'grid-yes',
  'pause-market',
  'pause-bundle',
  'pause-yes',
  'data-trade',
  'data-split',
  'data-yes',
  'fills-hold',
  'fills-yes',
  'fills-batna',
  'flinch-push',
  'flinch-yes',
  'flinch-insult',
  'room-trade',
  'room-bundle',
  'room-yes',
  'exception-ask',
  'exception-yes',
  'exception-batna',
  'bundle-mid',
  'bundle-high',
  'bundle-yes',
  'pressure-return',
  'pressure-walk',
  'pressure-yes',
  'peak-sign',
  'peak-ease',
] as const

export type NodeKey = (typeof NODE_KEYS)[number]
export type EndKey = (typeof END_KEYS)[number]
export type ChoiceKey = (typeof CHOICE_KEYS)[number]

export interface ScenarioPack {
  id: string
  title: string
  kicker: string
  blurb: string
  stake: string
  minutes: number
  counterpart: { name: string; role: string }
  setting: string
  want: string
  opening: number
  direction: 'higher' | 'lower'
  table: { fold: number; low: number; mid: number; high: number }
  openingLabel: string
  wonNoun: string
  finish: (gain: number) => string
  won: (gain: number) => number
  lines: Record<NodeKey, string>
  endings: Record<EndKey, { title: string; line: string; lesson: string }>
  choices: Record<ChoiceKey, { text: string; coach: string }>
}

type Level = keyof ScenarioPack['table']

/**
 * Dollar movement is absolute. A node sets the number on the table when that
 * line is spoken. A choice sets it only when that reply locks a different
 * figure on the way into an ending. Deal endings declare the same amount.
 */
const NODE_LEVEL: Partial<Record<NodeKey, Level>> = {
  open: 'fold',
  flinch: 'low',
  data: 'mid',
  fills: 'mid',
  exception: 'mid',
  peak: 'high',
}

const CHOICE_LEVEL: Partial<Record<ChoiceKey, Level>> = {
  'open-yes': 'fold',
  'band-take': 'low',
  'grid-yes': 'fold',
  'pause-yes': 'fold',
  'data-split': 'low',
  'room-bundle': 'mid',
  'room-yes': 'fold',
  'bundle-mid': 'mid',
  'bundle-yes': 'fold',
  'pressure-yes': 'fold',
  'peak-ease': 'mid',
}

const EFFECTS: Record<ChoiceKey, readonly [number, number]> = {
  'open-anchor': [0, 8],
  'open-ask': [6, 4],
  'open-time': [5, 6],
  'open-yes': [3, -10],
  'band-market': [3, 5],
  'band-silence': [1, 7],
  'band-flinch': [-4, 2],
  'band-take': [2, -2],
  'grid-label': [7, 3],
  'grid-mirror': [5, 3],
  'grid-yes': [2, -6],
  'pause-market': [4, 5],
  'pause-bundle': [5, 4],
  'pause-yes': [1, -6],
  'data-trade': [5, 6],
  'data-split': [1, -4],
  'data-yes': [4, 3],
  'fills-hold': [3, 5],
  'fills-yes': [4, 2],
  'fills-batna': [0, 6],
  'flinch-push': [2, 4],
  'flinch-yes': [2, 1],
  'flinch-insult': [-16, -8],
  'room-trade': [6, 5],
  'room-bundle': [5, 4],
  'room-yes': [2, -5],
  'exception-ask': [4, 5],
  'exception-yes': [4, 2],
  'exception-batna': [0, 6],
  'bundle-mid': [4, 4],
  'bundle-high': [3, 5],
  'bundle-yes': [1, -5],
  'pressure-return': [1, 5],
  'pressure-walk': [2, 6],
  'pressure-yes': [-2, -6],
  'peak-sign': [6, 6],
  'peak-ease': [2, -2],
}

const TACTIC_PLAN: Record<ChoiceKey, readonly TacticId[]> = {
  'open-anchor': ['anchoring'],
  'open-ask': ['calibrated'],
  'open-time': ['time'],
  'open-yes': [],
  'band-market': ['market'],
  'band-silence': ['silence'],
  'band-flinch': ['flinch'],
  'band-take': ['summary'],
  'grid-label': ['labeling'],
  'grid-mirror': ['mirroring'],
  'grid-yes': [],
  'pause-market': ['market'],
  'pause-bundle': ['bundling'],
  'pause-yes': [],
  'data-trade': ['trade'],
  'data-split': ['nosplit'],
  'data-yes': ['summary'],
  'fills-hold': ['anchoring'],
  'fills-yes': ['summary'],
  'fills-batna': ['batna'],
  'flinch-push': ['market'],
  'flinch-yes': ['summary'],
  'flinch-insult': [],
  'room-trade': ['trade'],
  'room-bundle': ['bundling'],
  'room-yes': [],
  'exception-ask': ['calibrated'],
  'exception-yes': ['summary'],
  'exception-batna': ['batna'],
  'bundle-mid': ['bundling'],
  'bundle-high': ['bundling', 'anchoring'],
  'bundle-yes': [],
  'pressure-return': ['batna'],
  'pressure-walk': ['walkaway'],
  'pressure-yes': [],
  'peak-sign': ['summary'],
  'peak-ease': ['nosplit'],
}

const GRAPH: Record<NodeKey, { choices: readonly { id: ChoiceKey; next: string }[] }> = {
  open: {
    choices: [
      { id: 'open-anchor', next: 'n-band' },
      { id: 'open-ask', next: 'n-grid' },
      { id: 'open-time', next: 'n-pause' },
      { id: 'open-yes', next: 'end-fold' },
    ],
  },
  band: {
    choices: [
      { id: 'band-market', next: 'n-data' },
      { id: 'band-silence', next: 'n-fills' },
      { id: 'band-flinch', next: 'n-flinch' },
      { id: 'band-take', next: 'end-thin' },
    ],
  },
  grid: {
    choices: [
      { id: 'grid-label', next: 'n-room' },
      { id: 'grid-mirror', next: 'n-exception' },
      { id: 'grid-yes', next: 'end-fold' },
    ],
  },
  pause: {
    choices: [
      { id: 'pause-market', next: 'n-data' },
      { id: 'pause-bundle', next: 'n-bundle' },
      { id: 'pause-yes', next: 'end-fold' },
    ],
  },
  data: {
    choices: [
      { id: 'data-trade', next: 'n-peak' },
      { id: 'data-split', next: 'end-thin' },
      { id: 'data-yes', next: 'end-solid' },
    ],
  },
  fills: {
    choices: [
      { id: 'fills-hold', next: 'n-peak' },
      { id: 'fills-yes', next: 'end-solid' },
      { id: 'fills-batna', next: 'n-pressure' },
    ],
  },
  flinch: {
    choices: [
      { id: 'flinch-push', next: 'n-peak' },
      { id: 'flinch-yes', next: 'end-thin' },
      { id: 'flinch-insult', next: 'end-blow' },
    ],
  },
  room: {
    choices: [
      { id: 'room-trade', next: 'n-peak' },
      { id: 'room-bundle', next: 'end-solid' },
      { id: 'room-yes', next: 'end-fold' },
    ],
  },
  exception: {
    choices: [
      { id: 'exception-ask', next: 'n-peak' },
      { id: 'exception-yes', next: 'end-solid' },
      { id: 'exception-batna', next: 'n-pressure' },
    ],
  },
  bundle: {
    choices: [
      { id: 'bundle-mid', next: 'end-solid' },
      { id: 'bundle-high', next: 'n-peak' },
      { id: 'bundle-yes', next: 'end-fold' },
    ],
  },
  pressure: {
    choices: [
      { id: 'pressure-return', next: 'n-peak' },
      { id: 'pressure-walk', next: 'end-walk' },
      { id: 'pressure-yes', next: 'end-fold' },
    ],
  },
  peak: {
    choices: [
      { id: 'peak-sign', next: 'end-best' },
      { id: 'peak-ease', next: 'end-solid' },
    ],
  },
}

const END_KIND: Record<EndKey, EndingKind> = {
  best: 'deal',
  solid: 'deal',
  thin: 'deal',
  fold: 'deal',
  walk: 'clean-walk',
  blow: 'blowup',
}

const END_LEVEL: Record<EndKey, Level | null> = {
  best: 'high',
  solid: 'mid',
  thin: 'low',
  fold: 'fold',
  walk: null,
  blow: null,
}

export function buildScenario(pack: ScenarioPack): Scenario {
  const { fold, low, mid, high } = pack.table
  if (!(high > mid && mid > low && low > fold)) {
    throw new Error(`${pack.id} table must descend high > mid > low > fold`)
  }
  if (fold !== 0) throw new Error(`${pack.id} fold gain must be 0`)

  for (const key of NODE_KEYS) {
    if (!pack.lines[key]?.trim()) throw new Error(`${pack.id} missing line ${key}`)
  }
  for (const key of CHOICE_KEYS) {
    const choice = pack.choices[key]
    if (!choice?.text.trim() || !choice.coach.trim()) {
      throw new Error(`${pack.id} missing choice ${key}`)
    }
  }
  for (const key of END_KEYS) {
    const ending = pack.endings[key]
    if (!ending?.title.trim() || !ending.line.trim() || !ending.lesson.trim()) {
      throw new Error(`${pack.id} missing ending ${key}`)
    }
  }

  const amount = (level: Level) => pack.table[level]

  const nodes: DialogueNode[] = NODE_KEYS.map((key) => {
    const level = NODE_LEVEL[key]
    const choices: Choice[] = GRAPH[key].choices.map((link) => {
      const copy = pack.choices[link.id]
      const [rapport, confidence] = EFFECTS[link.id]
      const choiceLevel = CHOICE_LEVEL[link.id]
      return {
        id: link.id,
        text: copy.text,
        next: link.next,
        coaching: copy.coach,
        tactics: [...TACTIC_PLAN[link.id]],
        effects: {
          rapport,
          confidence,
          ...(choiceLevel ? { setMoney: amount(choiceLevel) } : {}),
        },
      }
    })
    return {
      id: `n-${key}`,
      line: pack.lines[key],
      ...(level ? { setMoney: amount(level) } : {}),
      choices,
    }
  })

  const endings: Ending[] = END_KEYS.map((key) => {
    const level = END_LEVEL[key]
    return {
      id: `end-${key}`,
      title: pack.endings[key].title,
      line: pack.endings[key].line,
      lesson: pack.endings[key].lesson,
      kind: END_KIND[key],
      money: level ? amount(level) : 0,
    }
  })

  return {
    id: pack.id,
    title: pack.title,
    kicker: pack.kicker,
    blurb: pack.blurb,
    stake: pack.stake,
    minutes: pack.minutes,
    counterpart: pack.counterpart,
    setting: pack.setting,
    want: pack.want,
    opening: pack.opening,
    direction: pack.direction,
    openingLabel: pack.openingLabel,
    wonNoun: pack.wonNoun,
    finish: pack.finish,
    won: pack.won,
    initial: { rapport: 60, confidence: 50 },
    start: 'n-open',
    nodes,
    endings,
  }
}
