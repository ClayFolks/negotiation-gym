import { useEffect, useRef, useState } from 'react'
import { getScenario } from '../content/scenarios'
import { applyChoice, createRun, currentChoices } from '../engine/engine'
import { nerveLabel, roomLabel, scoreRun } from '../engine/scoring'
import type { RunState } from '../engine/types'
import { todayISO } from '../format'
import { applySession } from '../progress/progress'
import { href } from '../router'
import { setPlayDirty } from '../playGuard'
import { useSave } from '../saveContext'
import { RESULT_KEY, loadSave, writeSave } from '../storage'
import type { StoredResult } from './Results'

export function Play({ id }: { id: string }) {
  const scenario = getScenario(id)
  const { reload } = useSave()
  const [phase, setPhase] = useState<'brief' | 'talk'>('brief')
  const [state, setState] = useState<RunState | null>(null)
  const [live, setLive] = useState('')
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    setPhase('brief')
    setState(scenario ? createRun(scenario) : null)
  }, [scenario])

  useEffect(() => {
    setPlayDirty(phase === 'talk' && Boolean(state && !state.endingId))
    return () => setPlayDirty(false)
  }, [phase, state])

  useEffect(() => {
    if (phase !== 'talk') return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    endRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'end' })
  }, [state?.transcript.length, phase])

  if (!scenario || !state) {
    return (
      <div className="space-y-4">
        <h1 className="font-serif text-4xl">That room is not on the card.</h1>
        <a className="btn" href={href({ name: 'home' })}>
          Back to the rooms
        </a>
      </div>
    )
  }

  const scene = scenario
  const run = state
  const choices = currentChoices(scene, run)

  function pick(choiceId: string) {
    if (run.endingId) return
    const next = applyChoice(scene, run, choiceId)
    setState(next.state)
    const last = next.state.transcript.at(-1)
    setLive(last ? `${last.speaker === 'you' ? 'You' : scene.counterpart.name} says: ${last.text}` : '')
  }

  function finish() {
    if (!run.endingId) return
    const report = scoreRun(scene, run)
    const before = loadSave()
    const after = applySession(
      before,
      {
        scenarioId: scene.id,
        grade: report.grade,
        score: report.score,
        moneyWon: report.moneyWon,
        leftOnTable: report.leftOnTable,
        rapport: report.rapport,
        deal: report.deal,
        kind: report.kind,
        tactics: run.tactics,
      },
      todayISO(),
    )
    writeSave(after)
    reload()
    const stored: StoredResult = {
      scenarioId: scene.id,
      report,
      freshBadges: after.badges.filter((badge) => !before.badges.includes(badge)),
      xpGained: after.xp - before.xp,
      transcript: run.transcript,
    }
    sessionStorage.setItem(RESULT_KEY, JSON.stringify(stored))
    setPlayDirty(false)
    window.location.hash = href({ name: 'results' })
  }

  if (phase === 'brief') {
    return (
      <article className="space-y-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">{scenario.kicker}</p>
        <h1 className="font-serif text-4xl leading-tight">{scenario.title}</h1>
        <p className="text-sm text-muted">
          {scenario.counterpart.name} · {scenario.counterpart.role}
        </p>
        <p className="text-[17px] leading-relaxed">{scenario.setting}</p>
        <dl className="grid gap-3 rounded-3xl border border-line bg-elev p-4">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">On the table</dt>
            <dd className="mt-1 font-serif text-2xl">{scenario.openingLabel}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Your aim</dt>
            <dd className="mt-1 leading-relaxed">{scenario.want}</dd>
          </div>
        </dl>
        <p className="text-sm leading-relaxed text-muted">
          Dollars, rapport, and nerve stay hidden until the end. During the talk you only get a read of the room. Keys
          1 to 4 pick a line.
        </p>
        <button type="button" className="btn w-full" onClick={() => setPhase('talk')}>
          Start the conversation
        </button>
      </article>
    )
  }

  return (
    <div>
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{scenario.kicker}</p>
          <h1 className="font-serif text-2xl leading-tight">{scenario.title}</h1>
        </div>
        <p className="text-right text-xs font-semibold text-muted">
          Room · {roomLabel(state.rapport)}
          <br />
          Nerve · {nerveLabel(state.confidence)}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
      <ol className="space-y-3" aria-label="Conversation">
        {state.transcript.map((line, index) => (
          <li key={`${index}-${line.speaker}`} className={line.speaker === 'you' ? 'flex flex-col items-end' : ''}>
            <div
              className={`max-w-[88%] rounded-3xl px-4 py-3 text-[15px] leading-relaxed ${
                line.speaker === 'you'
                  ? 'rounded-br-md bg-you text-accentink'
                  : 'rounded-bl-md border border-line bg-them text-ink'
              }`}
            >
              <p className={`mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${line.speaker === 'you' ? 'text-accentink opacity-70' : 'text-muted'}`}>
                {line.speaker === 'you' ? 'You' : scenario.counterpart.name}
              </p>
              <p>{line.text}</p>
            </div>
            {line.coaching && (
              <p className="mt-2 max-w-[88%] rounded-2xl bg-coach px-3 py-2 text-sm leading-relaxed text-ink">
                <span className="font-semibold">Coach. </span>
                {line.coaching}
              </p>
            )}
          </li>
        ))}
      </ol>
      <div ref={endRef} className="scroll-mb-72" />
      {state.endingId ? (
        <div className="sticky bottom-16 z-10 mt-6 bg-bg pb-2 pt-4 md:bottom-0">
          <button type="button" className="btn w-full" onClick={finish}>
            See the result
          </button>
        </div>
      ) : (
        <div className="sticky bottom-16 z-10 mt-4 bg-bg pb-2 pt-4 md:bottom-0">
          <p id="reply-label" className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Your line
          </p>
          <div role="group" aria-labelledby="reply-label" className="space-y-2">
            {choices.map((choice, index) => (
              <button
                key={choice.id}
                type="button"
                className="flex min-h-11 w-full items-start gap-3 rounded-2xl border border-line bg-elev px-4 py-3 text-left text-[15px] leading-relaxed"
                onClick={() => pick(choice.id)}
              >
                <span className="mt-0.5 font-semibold text-accent">{index + 1}</span>
                <span>{choice.text}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      <ChoiceKeys choices={choices.map((choice) => choice.id)} onPick={pick} enabled={!state.endingId} />
    </div>
  )
}

function ChoiceKeys({
  choices,
  onPick,
  enabled,
}: {
  choices: string[]
  onPick: (id: string) => void
  enabled: boolean
}) {
  useEffect(() => {
    if (!enabled) return
    function onKey(event: KeyboardEvent) {
      const target = event.target
      if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return
      const index = Number(event.key) - 1
      const id = choices[index]
      if (!id) return
      event.preventDefault()
      onPick(id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [choices, enabled, onPick])
  return null
}
