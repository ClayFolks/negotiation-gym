import { TACTICS } from '../content/tactics'
import { href } from '../router'
import { ProPill, requirePro, usePro } from '../pro'

/** Free tier: the first 4 tactic cards. */
export const FREE_TACTICS = 4

export function Tactics() {
  const pro = usePro()
  return (
    <div className="space-y-6">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Library</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Moves worth naming</h1>
        <p className="mt-3 leading-relaxed text-muted">
          Fourteen tactics you will meet in the rooms. Use them when the situation matches, not as a script you recite
          in order.
        </p>
      </header>
      <ul className="space-y-3">
        {TACTICS.map((tactic, index) => {
          const locked = !pro && index >= FREE_TACTICS
          return (
          <li key={tactic.id}>
            <a
              href={href({ name: 'tactic', id: tactic.id })}
              onClick={(event) => {
                if (locked && !requirePro(tactic.name)) event.preventDefault()
              }}
              className="block rounded-3xl border border-line bg-elev p-4 shadow-card"
            >
              <h2 className="font-serif text-2xl">
                {tactic.name} {locked ? <ProPill /> : null}
              </h2>
              <p className="mt-2 text-sm leading-relaxed">{tactic.summary}</p>
            </a>
          </li>
          )
        })}
      </ul>
    </div>
  )
}

export function TacticDetail({ id }: { id: string }) {
  const tactic = TACTICS.find((item) => item.id === id)
  if (!tactic) {
    return (
      <div className="space-y-4">
        <h1 className="font-serif text-4xl">That card is not in the library.</h1>
        <a className="btn" href={href({ name: 'tactics' })}>
          All tactics
        </a>
      </div>
    )
  }
  return (
    <article className="space-y-5">
      <a className="text-sm font-semibold text-accent" href={href({ name: 'tactics' })}>
        All tactics
      </a>
      <h1 className="font-serif text-4xl leading-tight">{tactic.name}</h1>
      <p className="text-[17px] leading-relaxed">{tactic.summary}</p>
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">When to use it</h2>
        <p className="mt-2 leading-relaxed">{tactic.when}</p>
      </section>
      <section>
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Example phrasing</h2>
        <ul className="mt-2 space-y-2">
          {tactic.phrasing.map((line) => (
            <li key={line} className="rounded-2xl bg-you px-4 py-3 text-[15px] leading-relaxed text-accentink">
              {line}
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-3xl bg-coach p-4">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.14em]">Common mistake</h2>
        <p className="mt-2 leading-relaxed">{tactic.mistake}</p>
      </section>
    </article>
  )
}
