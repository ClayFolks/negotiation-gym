let dirty = false
const listeners = new Set<() => void>()

export function setPlayDirty(value: boolean) {
  dirty = value
  listeners.forEach((listener) => listener())
}

export function isPlayDirty() {
  return dirty
}

export function subscribePlayDirty(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
