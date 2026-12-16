export const TACTIC_IDS = [
  'anchoring',
  'silence',
  'batna',
  'bundling',
  'time',
  'mirroring',
  'labeling',
  'calibrated',
  'market',
  'flinch',
  'trade',
  'walkaway',
  'summary',
  'nosplit',
] as const

export type TacticId = (typeof TACTIC_IDS)[number]

export type Grade = 'A' | 'B' | 'C' | 'D' | 'F'

export type EndingKind = 'deal' | 'clean-walk' | 'blowup'

export interface Effects {
  /** Sets the favorable-dollar meter to this absolute amount. */
  setMoney?: number
  rapport?: number
  confidence?: number
}

export interface Choice {
  id: string
  text: string
  next: string
  effects?: Effects
  tactics?: TacticId[]
  coaching: string
}

export interface DialogueNode {
  id: string
  line: string
  /** Table position when this line is spoken. */
  setMoney?: number
  choices: Choice[]
}

export interface Ending {
  id: string
  title: string
  line: string
  kind: EndingKind
  /** Favorable dollars locked by a deal. Zero when there is no deal. */
  money: number
  lesson: string
}

export interface Scenario {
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
  openingLabel: string
  wonNoun: string
  finish: (gain: number) => string
  /** Headline dollars won from a favorable-unit gain (annualized when that is the point). */
  won: (gain: number) => number
  initial: { rapport: number; confidence: number }
  start: string
  nodes: DialogueNode[]
  endings: Ending[]
}

export interface TranscriptLine {
  speaker: 'them' | 'you'
  text: string
  coaching?: string
}

export interface RunState {
  nodeId: string | null
  endingId: string | null
  money: number
  rapport: number
  confidence: number
  tactics: TacticId[]
  coaching: string[]
  transcript: TranscriptLine[]
  choiceIds: string[]
}
