import { emptySave, type Save } from './progress/progress'

const SAVE_KEY = 'negotiation-gym-v1'
export const RESULT_KEY = 'negotiation-gym-last-result'
export const THEME_KEY = 'negotiation-gym-theme'

export function loadSave(): Save {
  try {
    const raw = localStorage.getItem(SAVE_KEY)
    if (!raw) return emptySave()
    const parsed = JSON.parse(raw) as Partial<Save>
    if (!parsed || parsed.version !== 1) return emptySave()
    return { ...emptySave(), ...parsed, best: parsed.best ?? {}, recent: parsed.recent ?? [] }
  } catch {
    return emptySave()
  }
}

export function writeSave(save: Save) {
  localStorage.setItem(SAVE_KEY, JSON.stringify(save))
}

export function resetSave() {
  localStorage.removeItem(SAVE_KEY)
}
