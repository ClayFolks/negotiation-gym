import { SCENARIO_COUNT } from '../content/scenarios'
import { previousDay } from '../format'
import type { Grade, TacticId } from '../engine/types'
import type { EndingKind } from '../engine/types'

export interface BestScore {
  grade: Grade
  score: number
  moneyWon: number
  at: string
}

export interface Save {
  version: 1
  xp: number
  streak: number
  bestStreak: number
  lastDay: string | null
  sessions: number
  scriptsBuilt: number
  best: Record<string, BestScore>
  tacticsUsed: TacticId[]
  warmClose: boolean
  cleanWalk: boolean
  noCrumbs: boolean
  badges: string[]
  recent: { scenarioId: string; grade: Grade; moneyWon: number; at: string }[]
}

export interface SessionSummary {
  scenarioId: string
  grade: Grade
  score: number
  moneyWon: number
  leftOnTable: number
  rapport: number
  deal: boolean
  kind: EndingKind
  tactics: TacticId[]
}

export interface Badge {
  id: string
  name: string
  detail: string
}

export const BADGES: Badge[] = [
  { id: 'first-round', name: 'First bell', detail: 'Finish a scenario.' },
  { id: 'hat-trick', name: 'Three rooms', detail: 'Finish three different scenarios.' },
  { id: 'full-card', name: 'Full card', detail: 'Finish all six scenarios.' },
  { id: 'high-bar', name: 'High bar', detail: 'Earn an A.' },
  { id: 'closer', name: 'Closer', detail: 'Earn an A in three scenarios.' },
  { id: 'warm-close', name: 'Warm close', detail: 'Make a deal with rapport at 75 or higher.' },
  { id: 'anchor', name: 'Anchor', detail: 'Use anchoring in a live round.' },
  { id: 'quiet', name: 'Comfortable quiet', detail: 'Use silence in a live round.' },
  { id: 'walked', name: 'Clean exit', detail: 'Walk away on purpose.' },
  { id: 'no-crumbs', name: 'No crumbs', detail: 'Leave $0 on the table on a deal.' },
  { id: 'scribe', name: 'Scribe', detail: 'Generate a script.' },
  { id: 'streak-3', name: 'Three-day streak', detail: 'Practice on three different days in a row.' },
]

export const LEVELS = [
  { level: 1, title: 'Rookie', xp: 0 },
  { level: 2, title: 'Regular', xp: 150 },
  { level: 3, title: 'Sparring', xp: 400 },
  { level: 4, title: 'Contender', xp: 700 },
  { level: 5, title: 'Closer', xp: 1100 },
  { level: 6, title: 'House', xp: 1600 },
] as const

const XP: Record<Grade, number> = { A: 100, B: 80, C: 60, D: 40, F: 25 }

export function emptySave(): Save {
  return {
    version: 1,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    lastDay: null,
    sessions: 0,
    scriptsBuilt: 0,
    best: {},
    tacticsUsed: [],
    warmClose: false,
    cleanWalk: false,
    noCrumbs: false,
    badges: [],
    recent: [],
  }
}

export function nextStreak(lastDay: string | null, streak: number, today: string): number {
  if (!lastDay) return 1
  if (lastDay === today) return Math.max(streak, 1)
  if (lastDay === previousDay(today)) return streak + 1
  return 1
}

export function levelFor(xp: number): {
  level: number
  title: string
  into: number
  span: number
  nextTitle: string | null
} {
  let current: (typeof LEVELS)[number] = LEVELS[0]
  for (const level of LEVELS) {
    if (xp >= level.xp) current = level
  }
  const next = LEVELS.find((level) => level.xp > current.xp) ?? null
  if (!next) return { level: current.level, title: current.title, into: 1, span: 1, nextTitle: null }
  return {
    level: current.level,
    title: current.title,
    into: xp - current.xp,
    span: next.xp - current.xp,
    nextTitle: next.title,
  }
}

export function earnedBadgeIds(save: Save): string[] {
  const bests = Object.values(save.best)
  const ids: string[] = []
  if (save.sessions >= 1) ids.push('first-round')
  if (Object.keys(save.best).length >= 3) ids.push('hat-trick')
  if (Object.keys(save.best).length >= SCENARIO_COUNT) ids.push('full-card')
  if (bests.some((item) => item.grade === 'A')) ids.push('high-bar')
  if (bests.filter((item) => item.grade === 'A').length >= 3) ids.push('closer')
  if (save.warmClose) ids.push('warm-close')
  if (save.tacticsUsed.includes('anchoring')) ids.push('anchor')
  if (save.tacticsUsed.includes('silence')) ids.push('quiet')
  if (save.cleanWalk) ids.push('walked')
  if (save.noCrumbs) ids.push('no-crumbs')
  if (save.scriptsBuilt >= 1) ids.push('scribe')
  if (save.bestStreak >= 3) ids.push('streak-3')
  return ids
}

function withBadges(save: Save): Save {
  return { ...save, badges: earnedBadgeIds(save) }
}

export function applySession(save: Save, session: SessionSummary, today: string): Save {
  const streak = nextStreak(save.lastDay, save.streak, today)
  const prev = save.best[session.scenarioId]
  const improved = !prev || session.score > prev.score
  const xp = save.xp + XP[session.grade] + Math.min(streak, 7) * 5 + (improved ? 20 : 0)
  const tacticsUsed = [...save.tacticsUsed]
  for (const tactic of session.tactics) {
    if (!tacticsUsed.includes(tactic)) tacticsUsed.push(tactic)
  }
  const best = { ...save.best }
  if (!prev || session.score > prev.score || (session.score === prev.score && session.moneyWon > prev.moneyWon)) {
    best[session.scenarioId] = {
      grade: session.grade,
      score: session.score,
      moneyWon: session.moneyWon,
      at: today,
    }
  }
  const recent = [
    { scenarioId: session.scenarioId, grade: session.grade, moneyWon: session.moneyWon, at: today },
    ...save.recent,
  ].slice(0, 12)
  return withBadges({
    ...save,
    xp,
    streak,
    bestStreak: Math.max(save.bestStreak, streak),
    lastDay: today,
    sessions: save.sessions + 1,
    best,
    tacticsUsed,
    warmClose: save.warmClose || (session.deal && session.rapport >= 75),
    cleanWalk: save.cleanWalk || session.kind === 'clean-walk',
    noCrumbs: save.noCrumbs || (session.deal && session.leftOnTable === 0 && session.moneyWon > 0),
    recent,
  })
}

export function noteScript(save: Save): Save {
  return withBadges({ ...save, scriptsBuilt: save.scriptsBuilt + 1 })
}
