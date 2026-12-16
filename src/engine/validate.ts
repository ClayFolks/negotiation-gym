import { TACTIC_IDS } from './types'
import { listPaths } from './engine'
import type { Scenario } from './types'

export function assessScenario(scenario: Scenario): string[] {
  const problems: string[] = []
  const nodeIds = new Set<string>()
  const choiceIds = new Set<string>()
  const endingIds = new Set<string>()

  if (!scenario.nodes.some((node) => node.id === scenario.start)) {
    problems.push('missing start')
  }

  for (const node of scenario.nodes) {
    if (nodeIds.has(node.id)) problems.push(`duplicate node ${node.id}`)
    nodeIds.add(node.id)
    if (!node.line.trim()) problems.push(`empty line ${node.id}`)
    if (node.choices.length < 2 || node.choices.length > 4) {
      problems.push(`choice count ${node.id} is ${node.choices.length}`)
    }
    for (const choice of node.choices) {
      if (choiceIds.has(choice.id)) problems.push(`duplicate choice ${choice.id}`)
      choiceIds.add(choice.id)
      if (!choice.text.trim()) problems.push(`empty choice ${choice.id}`)
      if (!choice.coaching.trim()) problems.push(`empty coaching ${choice.id}`)
      for (const tactic of choice.tactics ?? []) {
        if (!TACTIC_IDS.includes(tactic)) problems.push(`unknown tactic ${tactic}`)
      }
      const known =
        scenario.nodes.some((item) => item.id === choice.next) ||
        scenario.endings.some((item) => item.id === choice.next)
      if (!known) problems.push(`dangling ${choice.id} -> ${choice.next}`)
    }
  }

  if (scenario.endings.length < 3) problems.push('fewer than 3 endings')
  const deals = scenario.endings.filter((ending) => ending.kind === 'deal')
  if (!deals.some((ending) => ending.money > 0)) problems.push('no positive deal')
  if (!scenario.endings.some((ending) => ending.kind !== 'deal')) problems.push('no non-deal ending')

  for (const ending of scenario.endings) {
    if (endingIds.has(ending.id)) problems.push(`duplicate ending ${ending.id}`)
    endingIds.add(ending.id)
    if (!ending.line.trim() || !ending.lesson.trim() || !ending.title.trim()) {
      problems.push(`empty ending copy ${ending.id}`)
    }
  }

  let paths
  try {
    paths = listPaths(scenario)
  } catch (error) {
    problems.push(error instanceof Error ? error.message : 'path walk failed')
    return problems
  }

  if (paths.length === 0) problems.push('no paths')

  const seenNodes = new Set<string>([scenario.start])
  const seenEndings = new Set<string>()
  for (const path of paths) {
    seenEndings.add(path.endingId)
    let nodeId: string | null = scenario.start
    const scenarioNodes = new Map(scenario.nodes.map((node) => [node.id, node]))
    for (const choiceId of path.choiceIds) {
      if (!nodeId) break
      const node = scenarioNodes.get(nodeId)
      const choice = node?.choices.find((item) => item.id === choiceId)
      if (!choice) break
      if (scenarioNodes.has(choice.next)) {
        nodeId = choice.next
        seenNodes.add(choice.next)
      } else {
        nodeId = null
      }
    }
    const ending = scenario.endings.find((item) => item.id === path.endingId)
    if (!ending) {
      problems.push(`path ended missing ${path.endingId}`)
      continue
    }
    if (ending.kind === 'deal' && path.arrivedMoney !== ending.money) {
      problems.push(
        `${path.choiceIds.join('>')} arrives ${path.arrivedMoney} but ${ending.id} locks ${ending.money}`,
      )
    }
    if (!path.state.endingId) problems.push('unterminated path')
  }

  for (const node of scenario.nodes) {
    if (!seenNodes.has(node.id)) problems.push(`unreachable node ${node.id}`)
  }
  for (const ending of scenario.endings) {
    if (!seenEndings.has(ending.id)) problems.push(`unreachable ending ${ending.id}`)
  }

  return problems
}
