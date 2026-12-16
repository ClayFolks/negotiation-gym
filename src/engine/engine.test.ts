import { describe, expect, it } from 'vitest'
import { applyChoice, clampMeter, createRun, play } from './engine'
import { gradeFromScore, nerveLabel, rawScore, roomLabel } from './scoring'
import type { Scenario } from './types'

const mini: Scenario = {
  id: 'mini',
  title: 'Mini',
  kicker: 'Test',
  blurb: 'A tiny room.',
  stake: 'Test',
  minutes: 1,
  counterpart: { name: 'Sam', role: 'Tester' },
  setting: 'A test room. The people and prices are fictional.',
  want: 'Check the engine.',
  opening: 10,
  direction: 'higher',
  openingLabel: '$10',
  wonNoun: 'test dollars',
  finish: (gain) => `$${10 + gain}`,
  won: (gain) => gain,
  initial: { rapport: 60, confidence: 50 },
  start: 'n-open',
  nodes: [
    {
      id: 'n-open',
      line: 'Hi',
      setMoney: 0,
      choices: [
        {
          id: 'up',
          text: 'Up',
          next: 'n-two',
          coaching: 'Go up.',
          tactics: ['anchoring'],
          effects: { rapport: 80, confidence: -80 },
        },
        {
          id: 'bad',
          text: 'Bad',
          next: 'missing',
          coaching: 'Nowhere.',
        },
      ],
    },
    {
      id: 'n-two',
      line: 'Two',
      setMoney: 50,
      choices: [
        {
          id: 'done',
          text: 'Done',
          next: 'end-best',
          coaching: 'Close.',
          tactics: ['anchoring', 'summary'],
        },
        {
          id: 'fold',
          text: 'Fold',
          next: 'end-fold',
          coaching: 'Fold.',
          effects: { setMoney: 0 },
        },
      ],
    },
  ],
  endings: [
    { id: 'end-best', title: 'Best', line: 'Yes', kind: 'deal', money: 50, lesson: 'Locked.' },
    { id: 'end-fold', title: 'Fold', line: 'No', kind: 'deal', money: 0, lesson: 'Opened.' },
  ],
}

describe('engine traversal', () => {
  it('starts on the opening line with the table at zero', () => {
    const state = createRun(mini)
    expect(state.nodeId).toBe('n-open')
    expect(state.endingId).toBeNull()
    expect(state.money).toBe(0)
    expect(state.transcript).toEqual([{ speaker: 'them', text: 'Hi' }])
  })

  it('clamps meters and records tactics once', () => {
    const step = applyChoice(mini, createRun(mini), 'up')
    expect(step.state.rapport).toBe(100)
    expect(step.state.confidence).toBe(0)
    expect(step.state.money).toBe(50)
    expect(step.state.nodeId).toBe('n-two')
    expect(step.state.tactics).toEqual(['anchoring'])
    expect(clampMeter(-5)).toBe(0)
    expect(clampMeter(140)).toBe(100)
  })

  it('locks a deal, keeps the transcript in order, and refuses another choice', () => {
    const { state, arrived } = play(mini, ['up', 'done'])
    expect(arrived).toEqual([50, 50])
    expect(state.endingId).toBe('end-best')
    expect(state.money).toBe(50)
    expect(state.tactics).toEqual(['anchoring', 'summary'])
    expect(state.transcript.map((line) => line.text)).toEqual(['Hi', 'Up', 'Two', 'Done', 'Yes'])
    expect(() => applyChoice(mini, state, 'done')).toThrow(/Round is over/)
  })

  it('throws on an unknown choice and a dangling next', () => {
    expect(() => play(mini, ['nope'])).toThrow(/Missing choice/)
    expect(() => play(mini, ['bad'])).toThrow(/Dangling next/)
  })

  it('lets a choice set the table on the way into an ending', () => {
    const { state, arrived } = play(mini, ['up', 'fold'])
    expect(arrived[1]).toBe(0)
    expect(state.endingId).toBe('end-fold')
    expect(state.money).toBe(0)
  })
})

describe('scoring bands', () => {
  it('maps scores onto letter grades', () => {
    expect(gradeFromScore(88)).toBe('A')
    expect(gradeFromScore(87)).toBe('B')
    expect(gradeFromScore(75)).toBe('B')
    expect(gradeFromScore(74)).toBe('C')
    expect(gradeFromScore(62)).toBe('C')
    expect(gradeFromScore(61)).toBe('D')
    expect(gradeFromScore(48)).toBe('D')
    expect(gradeFromScore(47)).toBe('F')
  })

  it('scores a full gain, a zero gain, a walk, and a blowup', () => {
    expect(rawScore({ kind: 'deal', gain: 100, bestGain: 100, rapport: 0, confidence: 0 })).toBe(70)
    expect(rawScore({ kind: 'deal', gain: 0, bestGain: 100, rapport: 0, confidence: 0 })).toBe(0)
    expect(rawScore({ kind: 'clean-walk', gain: 0, bestGain: 100, rapport: 0, confidence: 0 })).toBe(68)
    expect(rawScore({ kind: 'blowup', gain: 100, bestGain: 100, rapport: 100, confidence: 100 })).toBe(30)
  })

  it('hides exact meters behind room and nerve labels', () => {
    expect(roomLabel(75)).toBe('Warm')
    expect(roomLabel(74)).toBe('Steady')
    expect(roomLabel(60)).toBe('Steady')
    expect(roomLabel(59)).toBe('Wary')
    expect(roomLabel(45)).toBe('Wary')
    expect(roomLabel(44)).toBe('Cold')
    expect(nerveLabel(75)).toBe('Locked in')
    expect(nerveLabel(60)).toBe('Steady')
    expect(nerveLabel(45)).toBe('Shaky')
    expect(nerveLabel(44)).toBe('Rattled')
  })
})
