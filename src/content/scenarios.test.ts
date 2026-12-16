import { describe, expect, it } from 'vitest'
import { listPaths, play } from '../engine/engine'
import { scoreRun } from '../engine/scoring'
import { assessScenario } from '../engine/validate'
import { TACTICS } from './tactics'
import { SCENARIOS } from './scenarios'

const BEST = ['open-anchor', 'band-market', 'data-trade', 'peak-sign']
const FOLD = ['open-yes']
const BLOW = ['open-anchor', 'band-flinch', 'flinch-insult']
const WALK = ['open-ask', 'grid-mirror', 'exception-batna', 'pressure-walk']
const THIN = ['open-anchor', 'band-take']
const WARM = ['open-ask', 'grid-label', 'room-trade', 'peak-sign']

describe('every scenario', () => {
  it('ships six rooms', () => {
    expect(SCENARIOS.map((scenario) => scenario.id)).toEqual([
      'salary',
      'raise',
      'bill',
      'rent',
      'car',
      'freelance',
    ])
  })

  it('has no dead ends, unreachable nodes, or mismatched deals', () => {
    for (const scenario of SCENARIOS) {
      expect(assessScenario(scenario), scenario.id).toEqual([])
    }
  })

  it('reaches every ending and keeps paths short', () => {
    for (const scenario of SCENARIOS) {
      const paths = listPaths(scenario)
      expect(paths.length).toBeGreaterThanOrEqual(24)
      expect(paths.length).toBeLessThanOrEqual(60)
      expect(new Set(paths.map((path) => path.endingId)).size).toBe(scenario.endings.length)
      expect(scenario.endings.length).toBeGreaterThanOrEqual(3)
      for (const path of paths) {
        expect(path.choiceIds.length).toBeLessThanOrEqual(6)
        expect(path.state.transcript.at(-1)?.speaker).toBe('them')
      }
    }
  })

  it('grades the strong line an A and the opening yes an F', () => {
    for (const scenario of SCENARIOS) {
      const best = scoreRun(scenario, play(scenario, BEST).state)
      const fold = scoreRun(scenario, play(scenario, FOLD).state)
      expect(best.grade, scenario.id).toBe('A')
      expect(best.leftOnTable, scenario.id).toBe(0)
      expect(best.moneyWon, scenario.id).toBeGreaterThan(0)
      expect(best.deal).toBe(true)
      expect(fold.grade, scenario.id).toBe('F')
      expect(fold.moneyWon).toBe(0)
      expect(fold.leftOnTable).toBeGreaterThan(0)
    }
  })

  it('grades a thin deal, a clean walk, and a blowup', () => {
    for (const scenario of SCENARIOS) {
      expect(scoreRun(scenario, play(scenario, THIN).state).grade).toBe('D')
      const walk = scoreRun(scenario, play(scenario, WALK).state)
      expect(walk.grade).toBe('C')
      expect(walk.kind).toBe('clean-walk')
      expect(walk.leftOnTable).toBe(0)
      const blow = scoreRun(scenario, play(scenario, BLOW).state)
      expect(blow.grade).toBe('F')
      expect(blow.kind).toBe('blowup')
      expect(blow.moneyWon).toBe(0)
    }
  })

  it('can close warm enough for the rapport badge', () => {
    const salary = SCENARIOS[0]
    const report = scoreRun(salary, play(salary, WARM).state)
    expect(report.grade).toBe('A')
    expect(report.rapport).toBeGreaterThanOrEqual(75)
    expect(report.deal).toBe(true)
  })

  it('prints the practiced outcomes, not a drifted number', () => {
    const byId = Object.fromEntries(SCENARIOS.map((scenario) => [scenario.id, scenario]))
    expect(byId.salary.finish(8000)).toContain('$76,000')
    expect(byId.salary.finish(0)).toContain('$68,000')
    expect(byId.raise.finish(7000)).toContain('$69,800')
    expect(byId.raise.finish(0)).toContain('$62,800')
    expect(byId.bill.finish(34)).toContain('$55')
    expect(byId.bill.finish(0)).toContain('$89')
    expect(byId.bill.won(34)).toBe(408)
    expect(byId.rent.finish(150)).toContain('$1,500')
    expect(byId.rent.finish(0)).toContain('$1,650')
    expect(byId.rent.won(150)).toBe(1800)
    expect(byId.car.finish(3900)).toContain('$14,500')
    expect(byId.car.finish(0)).toContain('$18,400')
    expect(byId.freelance.finish(45)).toContain('$80')
    expect(byId.freelance.finish(0)).toContain('$35')
    expect(byId.freelance.won(45)).toBe(9000)
  })

  it('teaches every tactic in the library at least once', () => {
    const used = new Set(
      SCENARIOS.flatMap((scenario) => scenario.nodes.flatMap((node) => node.choices.flatMap((choice) => choice.tactics ?? []))),
    )
    expect(TACTICS.length).toBeGreaterThanOrEqual(12)
    for (const tactic of TACTICS) {
      expect(used.has(tactic.id), tactic.id).toBe(true)
      expect(tactic.when.length).toBeGreaterThan(20)
      expect(tactic.phrasing.length).toBeGreaterThan(0)
      expect(tactic.mistake.length).toBeGreaterThan(20)
      expect(tactic.summary.length).toBeGreaterThan(20)
    }
  })
})
