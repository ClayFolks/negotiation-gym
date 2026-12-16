import { useState } from 'react'
import { emptySave } from '../progress/progress'
import { useSave } from '../saveContext'
import { resetSave, writeSave } from '../storage'
import { ThemeButton } from '../components/Shell'

export function About() {
  const { reload } = useSave()
  const [confirming, setConfirming] = useState(false)
  const [cleared, setCleared] = useState(false)

  function clear() {
    resetSave()
    writeSave(emptySave())
    reload()
    setConfirming(false)
    setCleared(true)
  }

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">About</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">A flight simulator for money conversations</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">
          Most people practice a negotiation for the first time while the number is real. Negotiation Gym lets you
          say the lines first.
        </p>
      </header>

      <section className="space-y-2" aria-labelledby="how-heading">
        <h2 id="how-heading" className="font-serif text-2xl">
          How a round works
        </h2>
        <p className="leading-relaxed">
          Each room is a branching conversation. You get two to four lines. The counterpart answers from a script, not
          from a server. There is no account and no model call.
        </p>
        <p className="leading-relaxed">
          Three meters move in the background: favorable dollars, rapport, and nerve. During the talk you only see a
          read of the room. The result shows the grade, the money, and the tactics you actually used.
        </p>
      </section>

      <section className="space-y-2" aria-labelledby="score-heading">
        <h2 id="score-heading" className="font-serif text-2xl">
          How the grade is built
        </h2>
        <p className="leading-relaxed">
          A deal is scored against the strongest dollar line in that room, then adjusted for rapport and nerve. An A
          means you reached that line without torching the relationship. Accepting the opening number is an F even if
          you were warm. A clean walk is a C: competent, and not the same as getting paid. Blowing the conversation up
          is an F.
        </p>
      </section>

      <section className="space-y-2" aria-labelledby="private-heading">
        <h2 id="private-heading" className="font-serif text-2xl">
          Private by design
        </h2>
        <p className="leading-relaxed">
          Progress, streaks, badges, and scripts live in local storage on this device. Nothing is sent to an API.
          There are no trackers. Install the app from your browser menu and, after the first load, it works offline.
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="settings-heading">
        <h2 id="settings-heading" className="font-serif text-2xl">
          Settings
        </h2>
        <div className="flex items-center justify-between gap-3 rounded-3xl border border-line bg-elev p-4">
          <p className="text-sm">Appearance</p>
          <ThemeButton />
        </div>
        {confirming ? (
          <div className="rounded-3xl border border-line bg-elev p-4">
            <p className="font-semibold">Erase XP, streaks, badges, and best scores on this device?</p>
            <div className="mt-3 flex gap-2">
              <button type="button" className="btn-ghost flex-1" onClick={() => setConfirming(false)}>
                Keep them
              </button>
              <button type="button" className="btn flex-1" onClick={clear}>
                Erase
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="btn-ghost" onClick={() => setConfirming(true)}>
            Reset progress
          </button>
        )}
        {cleared && (
          <p className="text-sm text-accent" aria-live="polite">
            Progress on this device was erased.
          </p>
        )}
      </section>

      <section className="space-y-2" aria-labelledby="advice-heading">
        <h2 id="advice-heading" className="font-serif text-2xl">
          Not advice
        </h2>
        <p className="leading-relaxed">
          Educational practice only. Not financial, legal, tax, employment, or career advice. Real negotiations depend
          on facts this gym does not have. The people, companies, and dollar figures are fictional.
        </p>
      </section>

      <footer className="border-t border-line pt-4 text-sm leading-relaxed text-muted">
        <p>© 2026 ClayFolks</p>
        <p className="mt-1">Negotiation Gym is free to use, modify, and share under the MIT license.</p>
      </footer>
    </div>
  )
}
