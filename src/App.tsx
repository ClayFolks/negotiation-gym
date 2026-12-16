import { Component, useEffect, useState, type ErrorInfo, type ReactNode } from 'react'
import { Shell } from './components/Shell'
import { parseHash, type Route } from './router'
import { SaveProvider } from './saveContext'
import { About } from './views/About'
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
  switch (route.name) {
    case 'home':
      return <Home />
    case 'play':
      return <Play id={route.id} />
    case 'results':
      return <Results />
    case 'tactics':
      return <Tactics />
    case 'tactic':
      return <TacticDetail id={route.id} />
    case 'script':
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
