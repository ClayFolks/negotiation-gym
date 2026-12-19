import { SCENARIOS } from '../content/scenarios'
import { BADGES, levelFor } from '../progress/progress'
import { formatMoney } from '../format'
import { href } from '../router'
import { useSave } from '../saveContext'
import { ProLock, usePro } from '../pro'

export function ProgressView() {
  const { save } = useSave()
  const level = levelFor(save.xp)
  const pro = usePro()
  const width = Math.max(0, Math.min(100, Math.round((level.into / level.span) * 100)))

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Your gym</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">{level.title}</h1>
        <p className="mt-2 text-muted">
          Level {level.level} · {save.xp} XP
          {level.nextTitle ? ` · next is ${level.nextTitle}` : ' · top of the card'}
        </p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="h-full bg-you" style={{ width: `${width}%` }} />
        </div>
        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-2xl border border-line bg-elev p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Streak</dt>
            <dd className="font-serif text-3xl">{save.streak}</dd>
          </div>
          <div className="rounded-2xl border border-line bg-elev p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Best</dt>
            <dd className="font-serif text-3xl">{save.bestStreak}</dd>
          </div>
          <div className="rounded-2xl border border-line bg-elev p-3">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Rounds</dt>
            <dd className="font-serif text-3xl">{save.sessions}</dd>
          </div>
        </dl>
      </header>

      {!pro ? (
        <ProLock feature="Best score per room and badges" title="Best in each room and badges" text="See your best score in every room and the badges you earned. Part of Pro." />
      ) : null}
      {pro ? (
      <>
      <section aria-labelledby="bests-heading">
        <h2 id="bests-heading" className="font-serif text-2xl">
          Best in each room
        </h2>
        <ul className="mt-3 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-elev">
          {SCENARIOS.map((scenario) => {
            const best = save.best[scenario.id]
            return (
              <li key={scenario.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <p className="font-semibold">{scenario.title}</p>
                  <p className="text-xs text-muted">{scenario.kicker}</p>
                </div>
                {best ? (
                  <p className="text-right text-sm">
                    <span className="font-serif text-2xl">{best.grade}</span>
                    <span className="mt-1 block text-xs text-muted">{formatMoney(best.moneyWon)}</span>
                  </p>
                ) : (
                  <a className="text-sm font-semibold text-accent" href={href({ name: 'play', id: scenario.id })}>
                    Start
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section aria-labelledby="badges-heading">
        <h2 id="badges-heading" className="font-serif text-2xl">
          Badges
        </h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {BADGES.map((badge) => {
            const earned = save.badges.includes(badge.id)
            return (
              <li
                key={badge.id}
                className={`rounded-2xl border p-3 ${earned ? 'border-you bg-elev' : 'border-line bg-bg text-muted'}`}
              >
                <p className="font-semibold">{badge.name}</p>
                <p className="mt-1 text-xs leading-relaxed">{badge.detail}</p>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em]">{earned ? 'Earned' : 'Locked'}</p>
              </li>
            )
          })}
        </ul>
      </section>
      </>
      ) : null}

      <a className="inline-flex font-semibold text-accent underline decoration-line underline-offset-4" href={href({ name: 'about' })}>
        Settings and the disclaimer
      </a>
    </div>
  )
}
