import { buildScenario } from './build'
import { billPack } from './bill'
import { carPack } from './car'
import { freelancePack } from './freelance'
import { raisePack } from './raise'
import { rentPack } from './rent'
import { salaryPack } from './salary'

export const SCENARIOS = [
  buildScenario(salaryPack),
  buildScenario(raisePack),
  buildScenario(billPack),
  buildScenario(rentPack),
  buildScenario(carPack),
  buildScenario(freelancePack),
]

export const SCENARIO_COUNT = SCENARIOS.length

export function getScenario(id: string) {
  return SCENARIOS.find((scenario) => scenario.id === id)
}
