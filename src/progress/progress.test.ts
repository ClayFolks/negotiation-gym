import { describe, expect, it } from 'vitest'
import { previousDay } from '../format'
import {
  applySession,
  emptySave,
  earnedBadgeIds,
  levelFor,
  nextStreak,
  noteScript,
  type SessionSummary,
} from './progress'

const round = (overrides: Partial<SessionSummary> = {}): SessionSummary => ({
  scenarioId: 'salary',
  grade: 'A',
  score: 92,
  moneyWon: 8000,
  leftOnTable: 0,
  rapport: 80,
  deal: true,
  kind: 'deal',
  tactics: ['anchoring'],
  ...overrides,
})

describe('progress', () => {
  it('counts a streak across a month boundary and resets after a gap', () => {
    expect(previousDay('2026-03-01')).toBe('2026-02-28')
    expect(previousDay('2024-03-01')).toBe('2024-02-29')
    expect(nextStreak(null, 0, '2026-04-02')).toBe(1)
    expect(nextStreak('2026-04-02', 1, '2026-04-02')).toBe(1)
    expect(nextStreak('2026-04-02', 1, '2026-04-03')).toBe(2)
    expect(nextStreak('2026-04-01', 4, '2026-04-03')).toBe(1)
  })

  it('awards XP, a personal best, and the first badges', () => {
    const next = applySession(emptySave(), round(), '2026-04-02')
    expect(next.xp).toBe(100 + 5 + 20)
    expect(next.streak).toBe(1)
    expect(next.best.salary.grade).toBe('A')
    expect(next.badges).toContain('first-round')
    expect(next.badges).toContain('high-bar')
    expect(next.badges).toContain('warm-close')
    expect(next.badges).toContain('anchor')
    expect(next.badges).toContain('no-crumbs')
    const replay = applySession(next, round({ score: 90 }), '2026-04-02')
    expect(replay.best.salary.score).toBe(92)
    expect(replay.xp).toBe(next.xp + 100 + 5)
  })

  it('unlocks the full card, silence, a clean walk, and a script', () => {
    let save = emptySave()
    for (const id of ['salary', 'raise', 'bill', 'rent', 'car', 'freelance']) {
      save = applySession(
        save,
        round({ scenarioId: id, grade: id === 'bill' ? 'B' : 'A', score: id === 'bill' ? 80 : 92 }),
        '2026-05-01',
      )
    }
    save = applySession(
      save,
      round({
        scenarioId: 'salary',
        grade: 'C',
        score: 68,
        moneyWon: 0,
        leftOnTable: 0,
        rapport: 70,
        deal: false,
        kind: 'clean-walk',
        tactics: ['silence', 'walkaway'],
      }),
      '2026-05-02',
    )
    save = noteScript(save)
    const badges = earnedBadgeIds(save)
    expect(badges).toContain('full-card')
    expect(badges).toContain('closer')
    expect(badges).toContain('quiet')
    expect(badges).toContain('walked')
    expect(badges).toContain('scribe')
    expect(save.bestStreak).toBe(2)
  })

  it('steps levels and a three-day streak', () => {
    expect(levelFor(0).title).toBe('Rookie')
    expect(levelFor(150).level).toBe(2)
    expect(levelFor(1600).nextTitle).toBeNull()
    let save = emptySave()
    save = applySession(save, round({ grade: 'F', score: 20, moneyWon: 0, leftOnTable: 8000, rapport: 40, tactics: [] }), '2026-06-01')
    save = applySession(save, round({ grade: 'F', score: 20, moneyWon: 0, leftOnTable: 8000, rapport: 40, tactics: [] }), '2026-06-02')
    save = applySession(save, round({ grade: 'F', score: 20, moneyWon: 0, leftOnTable: 8000, rapport: 40, tactics: [] }), '2026-06-03')
    expect(save.streak).toBe(3)
    expect(save.badges).toContain('streak-3')
  })
})
