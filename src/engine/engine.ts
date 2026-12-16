import type { Choice, DialogueNode, Ending, RunState, Scenario, TacticId } from './types'

export function clampMeter(n: number): number {
  return Math.max(0, Math.min(100, n))
}

function uniqueTactics(current: TacticId[], extra: TacticId[] | undefined): TacticId[] {
  const next = [...current]
  for (const id of extra ?? []) {
    if (!next.includes(id)) next.push(id)
  }
  return next
}

export function getNode(scenario: Scenario, id: string): DialogueNode {
  const node = scenario.nodes.find((item) => item.id === id)
  if (!node) throw new Error(`Missing node ${id}`)
  return node
}

export function getEnding(scenario: Scenario, id: string): Ending {
  const ending = scenario.endings.find((item) => item.id === id)
  if (!ending) throw new Error(`Missing ending ${id}`)
  return ending
}

export function createRun(scenario: Scenario): RunState {
  const node = getNode(scenario, scenario.start)
  return {
    nodeId: node.id,
    endingId: null,
    money: node.setMoney ?? 0,
    rapport: scenario.initial.rapport,
    confidence: scenario.initial.confidence,
    tactics: [],
    coaching: [],
    transcript: [{ speaker: 'them', text: node.line }],
    choiceIds: [],
  }
}

export function currentChoices(scenario: Scenario, state: RunState): Choice[] {
  if (!state.nodeId || state.endingId) return []
  return getNode(scenario, state.nodeId).choices
}

export function applyChoice(
  scenario: Scenario,
  state: RunState,
  choiceId: string,
): { state: RunState; arrivedMoney: number } {
  if (state.endingId || !state.nodeId) throw new Error('Round is over')
  const node = getNode(scenario, state.nodeId)
  const choice = node.choices.find((item) => item.id === choiceId)
  if (!choice) throw new Error(`Missing choice ${choiceId}`)

  let money = state.money
  if (choice.effects?.setMoney !== undefined) money = choice.effects.setMoney
  const rapport = clampMeter(state.rapport + (choice.effects?.rapport ?? 0))
  const confidence = clampMeter(state.confidence + (choice.effects?.confidence ?? 0))
  const tactics = uniqueTactics(state.tactics, choice.tactics)
  const coaching = [...state.coaching, choice.coaching]
  const transcript = [
    ...state.transcript,
    { speaker: 'you' as const, text: choice.text, coaching: choice.coaching },
  ]
  const choiceIds = [...state.choiceIds, choice.id]

  const ending = scenario.endings.find((item) => item.id === choice.next)
  if (ending) {
    const arrivedMoney = money
    transcript.push({ speaker: 'them', text: ending.line })
    return {
      arrivedMoney,
      state: {
        nodeId: null,
        endingId: ending.id,
        money: ending.money,
        rapport,
        confidence,
        tactics,
        coaching,
        transcript,
        choiceIds,
      },
    }
  }

  const next = scenario.nodes.find((item) => item.id === choice.next)
  if (!next) throw new Error(`Dangling next ${choice.next}`)
  if (next.setMoney !== undefined) money = next.setMoney
  transcript.push({ speaker: 'them', text: next.line })
  return {
    arrivedMoney: money,
    state: {
      nodeId: next.id,
      endingId: null,
      money,
      rapport,
      confidence,
      tactics,
      coaching,
      transcript,
      choiceIds,
    },
  }
}

export function play(
  scenario: Scenario,
  choiceIds: string[],
): { state: RunState; arrived: number[] } {
  let state = createRun(scenario)
  const arrived: number[] = []
  for (const id of choiceIds) {
    const step = applyChoice(scenario, state, id)
    state = step.state
    arrived.push(step.arrivedMoney)
  }
  return { state, arrived }
}

export interface PathResult {
  choiceIds: string[]
  endingId: string
  arrivedMoney: number
  state: RunState
}

export function listPaths(scenario: Scenario): PathResult[] {
  const out: PathResult[] = []

  function walk(state: RunState, stack: string[]) {
    if (state.endingId) return
    if (!state.nodeId) throw new Error('Path left the conversation')
    if (stack.includes(state.nodeId)) throw new Error(`Cycle at ${state.nodeId}`)
    const node = getNode(scenario, state.nodeId)
    for (const choice of node.choices) {
      const step = applyChoice(scenario, state, choice.id)
      if (step.state.endingId) {
        out.push({
          choiceIds: step.state.choiceIds,
          endingId: step.state.endingId,
          arrivedMoney: step.arrivedMoney,
          state: step.state,
        })
      } else {
        walk(step.state, [...stack, state.nodeId as string])
      }
    }
  }

  walk(createRun(scenario), [])
  return out
}
