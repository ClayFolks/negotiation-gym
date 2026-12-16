import { SCRIPT_ROLES, type ScriptRole } from './script/builder'

export type Route =
  | { name: 'home' }
  | { name: 'play'; id: string }
  | { name: 'results' }
  | { name: 'tactics' }
  | { name: 'tactic'; id: string }
  | { name: 'script'; role?: ScriptRole }
  | { name: 'progress' }
  | { name: 'about' }

export function parseHash(hash: string): Route {
  const raw = (hash.startsWith('#') ? hash.slice(1) : hash) || '/'
  const [path, query = ''] = raw.split('?')
  const parts = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  if (parts.length === 0) return { name: 'home' }
  if (parts[0] === 'play' && parts[1]) return { name: 'play', id: decodeURIComponent(parts[1]) }
  if (parts[0] === 'results') return { name: 'results' }
  if (parts[0] === 'tactics' && parts[1]) return { name: 'tactic', id: decodeURIComponent(parts[1]) }
  if (parts[0] === 'tactics') return { name: 'tactics' }
  if (parts[0] === 'script') {
    const role = params.get('role')
    if (role && (SCRIPT_ROLES as readonly string[]).includes(role)) {
      return { name: 'script', role: role as ScriptRole }
    }
    return { name: 'script' }
  }
  if (parts[0] === 'progress') return { name: 'progress' }
  if (parts[0] === 'about') return { name: 'about' }
  return { name: 'home' }
}

export function href(route: Route): string {
  switch (route.name) {
    case 'home':
      return '#/'
    case 'play':
      return `#/play/${encodeURIComponent(route.id)}`
    case 'results':
      return '#/results'
    case 'tactics':
      return '#/tactics'
    case 'tactic':
      return `#/tactics/${encodeURIComponent(route.id)}`
    case 'script':
      return route.role ? `#/script?role=${route.role}` : '#/script'
    case 'progress':
      return '#/progress'
    case 'about':
      return '#/about'
  }
}
