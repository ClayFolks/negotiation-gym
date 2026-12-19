import { href } from '../router'
import { levelFor } from '../progress/progress'
import { useSave } from '../saveContext'
import { SCENARIOS } from '../content/scenarios'
import { ProPill, requirePro, usePro } from '../pro'

/** Free tier rooms: first job offer (salary) and asking for a raise. */
export const FREE_ROOMS = ['salary', 'raise']

const ROOM: Record<string, string> = {
  salary: '#0d5c45',
  raise: '#1d4e89',
  bill: '#8a4b08',
  rent: '#7a3e2e',
  car: '#3f4a38',
  freelance: '#5b3d73',
}

export function Home() {
  const { save } = useSave()
  const level = levelFor(save.xp)
  const pro = usePro()

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Practice room</p>
        <h1 className="mt-2 font-serif text-[2.7rem] leading-[1.02] tracking-tight">
          The conversation before it costs you.
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-muted">
          Salary, rent, a bill, a car desk, a freelance rate. Pick your lines against a scripted counterpart, see what
          the dollars did, and leave with words you can actually use.
        </p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
          {['Offline', 'Private', 'No account'].map((item) => (
            <li key={item} className="rounded-full border border-line bg-elev px-3 py-1">
              {item}
            </li>
          ))}
        </ul>
        {save.sessions > 0 && (
          <p className="mt-4 text-sm text-muted">
            {level.title} · {save.xp} XP · {save.streak > 0 ? `${save.streak}-day streak` : 'streak resets tomorrow if you skip'}
          </p>
        )}
      </header>

      <section aria-labelledby="rooms-heading" className="space-y-3">
        <h2 id="rooms-heading" className="font-serif text-2xl">
          Six rooms
        </h2>
        <ul className="space-y-3">
          {SCENARIOS.map((scenario) => {
            const best = save.best[scenario.id]
            return (
              <li key={scenario.id}>
                <a
                  href={href({ name: 'play', id: scenario.id })}
                  onClick={(event) => {
                    if (!pro && !FREE_ROOMS.includes(scenario.id) && !requirePro(scenario.title)) event.preventDefault()
                  }}
                  className="block rounded-3xl border border-line bg-elev p-4 shadow-card"
                  style={{ boxShadow: 'inset 4px 0 0 ' + (ROOM[scenario.id] ?? '#0d5c45') + ', var(--shadow)' }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{scenario.kicker}</p>
                    <p className="text-xs text-muted">
                      {!pro && !FREE_ROOMS.includes(scenario.id) ? <ProPill /> : null} {scenario.minutes} min
                    </p>
                  </div>
                  <h3 className="mt-1 font-serif text-[1.7rem] leading-tight">{scenario.title}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {scenario.counterpart.name} · {scenario.counterpart.role}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed">{scenario.blurb}</p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-accent">{scenario.stake}</span>
                    <span className="rounded-full border border-line px-2 py-1 text-xs font-semibold">
                      {best ? (pro ? `Best ${best.grade}` : 'Played') : 'Not played'}
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <p className="text-sm leading-relaxed text-muted">
        Figures, companies, and people here are fictional. This is practice, not financial or legal advice.{' '}
        <a className="font-semibold text-accent underline decoration-line underline-offset-4" href={href({ name: 'about' })}>
          How scoring works
        </a>
        .
      </p>
    </div>
  )
}
