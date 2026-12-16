import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'
import { loadSave } from './storage'
import type { Save } from './progress/progress'

const SaveContext = createContext<{ save: Save; reload: () => void } | null>(null)

export function SaveProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState(loadSave)
  const reload = useCallback(() => setSave(loadSave()), [])
  return <SaveContext.Provider value={{ save, reload }}>{children}</SaveContext.Provider>
}

export function useSave() {
  const value = useContext(SaveContext)
  if (!value) throw new Error('Save context missing')
  return value
}
