import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from 'react'
import { Shell } from './components/Shell'
import { parseHash, type Route } from './router'
import { SaveProvider } from './saveContext'
import { About } from './views/About'
import { FREE_ROOMS } from './views/Home'
import { ProLockScreen, usePro } from './pro'
import { TACTICS } from './content/tactics'
import { Home } from './views/Home'
import { Play } from './views/Play'
import { ProgressView } from './views/ProgressView'
import { Results } from './views/Results'
import { ScriptView } from './views/ScriptView'
import { TacticDetail, Tactics } from './views/Tactics'

function useRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

function Screen({ route }: { route: Route }) {
  const pro = usePro()
  switch (route.name) {
    case 'home':
      return <Home />
    case 'play':
      if (!pro && !FREE_ROOMS.includes(route.id)) {
        return <ProLockScreen feature="This practice room" title="This practice room" text="Free practice covers the first job offer and asking for a raise. Pro opens the bill, rent, car and freelance rooms." />
      }
      return <Play id={route.id} />
    case 'results':
      return <Results />
    case 'tactics':
      return <Tactics />
    case 'tactic':
      if (!pro && TACTICS.findIndex((t) => t.id === route.id) >= 4) {
        return <ProLockScreen feature="This tactic card" title="This tactic card" text="The first 4 tactic cards are free. Pro unlocks all 14." />
      }
      return <TacticDetail id={route.id} />
    case 'script':
      if (!pro) return <ProLockScreen feature="Script builder" title="Script builder" text="Draft an email or spoken script for your own negotiation." />
      return <ScriptView role={route.role} />
    case 'progress':
      return <ProgressView />
    case 'about':
      return <About />
  }
}

const TITLES: Record<Route['name'], string> = {
  home: 'Negotiation Gym',
  play: 'Practice · Negotiation Gym',
  results: 'Result · Negotiation Gym',
  tactics: 'Tactics · Negotiation Gym',
  tactic: 'Tactic · Negotiation Gym',
  script: 'Script · Negotiation Gym',
  progress: 'Progress · Negotiation Gym',
  about: 'About · Negotiation Gym',
}

class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false }

  static getDerivedStateFromError() {
    return { error: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="mx-auto max-w-xl px-4 py-16">
          <h1 className="font-serif text-4xl">The gym hit a snag.</h1>
          <p className="mt-3 text-muted">Reload the page. Your saved progress is still on this device.</p>
        </main>
      )
    }
    return this.props.children
  }
}

export function App() {
  const route = useRoute()
  useEffect(() => {
    document.title = TITLES[route.name]
    window.scrollTo(0, 0)
  }, [route])

  return (
    <Boundary>
      <SaveProvider>
        <Shell route={route}>
          <Screen route={route} />
        </Shell>
      </SaveProvider>
    </Boundary>
  )
}
