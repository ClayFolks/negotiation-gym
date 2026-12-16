import { useEffect, useState, type MouseEvent, type ReactNode } from 'react'
import { href, type Route } from '../router'
import { isPlayDirty, setPlayDirty, subscribePlayDirty } from '../playGuard'
import { useSave } from '../saveContext'
import { THEME_KEY } from '../storage'
import { Mark } from './Mark'

const NAV = [
  { key: 'home', label: 'Practice', href: href({ name: 'home' }) },
  { key: 'tactics', label: 'Tactics', href: href({ name: 'tactics' }) },
  { key: 'script', label: 'Script', href: href({ name: 'script' }) },
  { key: 'progress', label: 'You', href: href({ name: 'progress' }) },
] as const

function activeKey(route: Route): (typeof NAV)[number]['key'] | null {
  if (route.name === 'home' || route.name === 'play' || route.name === 'results') return 'home'
  if (route.name === 'tactics' || route.name === 'tactic') return 'tactics'
  if (route.name === 'script') return 'script'
  if (route.name === 'progress') return 'progress'
  return null
}

export function ThemeButton() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    const sync = () => setDark(document.documentElement.classList.contains('dark'))
    window.addEventListener('ng-theme', sync)
    return () => window.removeEventListener('ng-theme', sync)
  }, [])

  function toggle() {
    const next = !document.documentElement.classList.contains('dark')
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute('content', next ? '#12110f' : '#143f34')
    setDark(next)
    window.dispatchEvent(new Event('ng-theme'))
  }

  return (
    <button
      type="button"
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-elev px-3 text-sm font-semibold"
      aria-pressed={dark}
      onClick={toggle}
    >
      {dark ? 'Light' : 'Dark'}
    </button>
  )
}

function Icon({ name }: { name: (typeof NAV)[number]['key'] }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const }
  if (name === 'home') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path {...common} d="M5 11.5 12 5l7 6.5V19a1 1 0 0 1-1 1h-4.2v-5.2H10.2V20H6a1 1 0 0 1-1-1z" />
      </svg>
    )
  }
  if (name === 'tactics') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <rect {...common} x="4" y="4" width="7" height="7" rx="1.5" />
        <rect {...common} x="13" y="4" width="7" height="7" rx="1.5" />
        <rect {...common} x="4" y="13" width="7" height="7" rx="1.5" />
        <rect {...common} x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    )
  }
  if (name === 'script') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path {...common} d="M7 4.5h7.5L19 9v10.5a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-14a1 1 0 0 1 1-1z" />
        <path {...common} d="M14 4.8V9h4.2M8.5 13h7M8.5 16.5h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle {...common} cx="12" cy="8" r="3" />
      <path {...common} d="M5.5 19.2c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
    </svg>
  )
}

export function Shell({ route, children }: { route: Route; children: ReactNode }) {
  const { save } = useSave()
  const current = activeKey(route)
  const [dirty, setDirty] = useState(isPlayDirty())
  const [pending, setPending] = useState<string | null>(null)

  useEffect(() => {
    return subscribePlayDirty(() => setDirty(isPlayDirty()))
  }, [])

  function guard(event: MouseEvent<HTMLAnchorElement>) {
    if (!dirty) return
    event.preventDefault()
    setPending(event.currentTarget.getAttribute('href'))
  }

  function leave() {
    setPlayDirty(false)
    if (pending) window.location.hash = pending
    setPending(null)
  }

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line bg-elev/80 px-5 py-6 md:flex">
        <a href={href({ name: 'home' })} className="flex items-center gap-3 rounded-2xl" onClick={guard}>
          <Mark />
          <span className="font-serif text-xl leading-none">
            Negotiation
            <br />
            Gym
          </span>
        </a>
        <nav className="mt-8 flex flex-col gap-1" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={guard}
              aria-current={current === item.key ? 'page' : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-2xl px-3 text-sm font-semibold ${
                current === item.key ? 'bg-you text-accentink' : 'text-ink hover:bg-bg'
              }`}
            >
              <Icon name={item.key} />
              {item.label}
            </a>
          ))}
          <a
            href={href({ name: 'about' })}
            onClick={guard}
            aria-current={route.name === 'about' ? 'page' : undefined}
            className={`mt-2 flex min-h-11 items-center rounded-2xl px-3 text-sm font-semibold ${
              route.name === 'about' ? 'bg-you text-accentink' : 'text-muted hover:bg-bg'
            }`}
          >
            About
          </a>
        </nav>
        <div className="mt-auto space-y-3 text-xs leading-relaxed text-muted">
          <p>{save.streak > 0 ? `${save.streak}-day streak` : 'Streak starts when you finish a round.'}</p>
          <ThemeButton />
          <p>© 2026 ClayFolks</p>
          <p>Educational, not financial or legal advice.</p>
        </div>
      </aside>

      <div className="min-w-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-you focus:px-4 focus:py-2 focus:text-accentink"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-line bg-bg/90 px-4 backdrop-blur md:hidden">
          <a href={href({ name: 'home' })} className="flex items-center gap-2 font-serif text-lg" onClick={guard}>
            <Mark className="h-7 w-7" />
            Negotiation Gym
          </a>
          <div className="flex items-center gap-2">
            <a href={href({ name: 'about' })} className="min-h-11 px-2 py-3 text-sm font-semibold" onClick={guard}>
              About
            </a>
            <ThemeButton />
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-xl px-4 pb-28 pt-6 md:px-10 md:pb-16 md:pt-10">
          {children}
        </main>
        <nav
          className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-elev/95 backdrop-blur md:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          aria-label="Primary"
        >
          <ul className="grid grid-cols-4">
            {NAV.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={guard}
                  aria-current={current === item.key ? 'page' : undefined}
                  className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-semibold ${
                    current === item.key ? 'text-accent' : 'text-muted'
                  }`}
                >
                  <Icon name={item.key} />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {pending && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-ink/40 p-4 sm:items-center" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-title"
            className="w-full max-w-sm rounded-3xl border border-line bg-elev p-5 shadow-card"
          >
            <h2 id="leave-title" className="font-serif text-2xl">
              Leave this round?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The lines in this conversation stay on this screen only. Leaving now discards them.
            </p>
            <div className="mt-5 flex gap-2">
              <button type="button" className="btn-ghost flex-1" onClick={() => setPending(null)}>
                Stay
              </button>
              <button type="button" className="btn flex-1" onClick={leave}>
                Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
