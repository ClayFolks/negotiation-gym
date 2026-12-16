import { TACTICS } from '../content/tactics'
import type { Ending, EndingKind, Grade, Scenario, TacticId } from './types'
import type { RunState } from './types'

export function gradeFromScore(score: number): Grade {
  if (score >= 88) return 'A'
  if (score >= 75) return 'B'
  if (score >= 62) return 'C'
  if (score >= 48) return 'D'
  return 'F'
}

export function rawScore(input: {
  kind: EndingKind
  gain: number
  bestGain: number
  rapport: number
  confidence: number
}): number {
  if (input.kind === 'blowup') return 30
  if (input.kind === 'clean-walk') return 68
  const ratio =
    input.bestGain <= 0 ? 0 : Math.min(1, Math.max(0, input.gain) / input.bestGain)
  const moneyPart = Math.sqrt(ratio) * 70
  return Math.round(moneyPart + input.rapport * 0.18 + input.confidence * 0.12)
}

export function roomLabel(rapport: number): string {
  if (rapport >= 75) return 'Warm'
  if (rapport >= 60) return 'Steady'
  if (rapport >= 45) return 'Wary'
  return 'Cold'
}

export function nerveLabel(confidence: number): string {
  if (confidence >= 75) return 'Locked in'
  if (confidence >= 60) return 'Steady'
  if (confidence >= 45) return 'Shaky'
  return 'Rattled'
}

export function bestGain(scenario: Scenario): number {
  const deals = scenario.endings.filter((ending) => ending.kind === 'deal')
  if (deals.length === 0) return 0
  return Math.max(...deals.map((ending) => ending.money))
}

export interface ScoreReport {
  grade: Grade
  score: number
  gain: number
  moneyWon: number
  leftOnTable: number
  outcomeLabel: string
  openingLabel: string
  wonNoun: string
  rapport: number
  confidence: number
  deal: boolean
  kind: EndingKind
  ending: Ending
  tactics: { id: TacticId; name: string; summary: string }[]
  coaching: string[]
  linesYouSaid: string[]
}

export function scoreRun(scenario: Scenario, state: RunState): ScoreReport {
  if (!state.endingId) throw new Error('Round is still open')
  const ending = scenario.endings.find((item) => item.id === state.endingId)
  if (!ending) throw new Error('Missing ending')
  const ceiling = bestGain(scenario)
  const gain = ending.kind === 'deal' ? ending.money : 0
  const score = rawScore({
    kind: ending.kind,
    gain,
    bestGain: ceiling,
    rapport: state.rapport,
    confidence: state.confidence,
  })
  const moneyWon = ending.kind === 'deal' ? scenario.won(gain) : 0
  const leftOnTable =
    ending.kind === 'deal'
      ? scenario.won(ceiling - gain)
      : ending.kind === 'blowup'
        ? scenario.won(ceiling)
        : 0
  const known = new Map(TACTICS.map((tactic) => [tactic.id, tactic]))
  return {
    grade: gradeFromScore(score),
    score,
    gain,
    moneyWon,
    leftOnTable,
    outcomeLabel: ending.kind === 'deal' ? scenario.finish(ending.money) : 'No deal',
    openingLabel: scenario.openingLabel,
    wonNoun: scenario.wonNoun,
    rapport: state.rapport,
    confidence: state.confidence,
    deal: ending.kind === 'deal',
    kind: ending.kind,
    ending,
    tactics: state.tactics.map((id) => {
      const tactic = known.get(id)
      return {
        id,
        name: tactic?.name ?? id,
        summary: tactic?.summary ?? '',
      }
    }),
    coaching: state.coaching,
    linesYouSaid: state.transcript.filter((line) => line.speaker === 'you').map((line) => line.text),
  }
}
