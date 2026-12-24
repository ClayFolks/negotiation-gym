import { useState } from 'react'
import { BADGES } from '../progress/progress'
import { getScenario } from '../content/scenarios'
import type { ScoreReport } from '../engine/scoring'
import type { TranscriptLine } from '../engine/types'
import { formatMoney, formatNegotiationReport, transcriptScript } from '../format'
import { href, type Route } from '../router'
import { RESULT_KEY } from '../storage'
import { downloadShareCard, shareCaption } from '../share'
import type { ScriptRole } from '../script/builder'
import { SCRIPT_ROLES } from '../script/builder'
import { ProLock, ProPill, requirePro, usePro } from '../pro'

export interface StoredResult {
  scenarioId: string
  report: ScoreReport
  freshBadges: string[]
  xpGained: number
  transcript: TranscriptLine[]
}

function readResult(): StoredResult | null {
  try {
    const raw = sessionStorage.getItem(RESULT_KEY)
    if (!raw) return null
    return JSON.parse(raw) as StoredResult
  } catch {
    return null
  }
}

function moneyLine(report: ScoreReport): string {
  if (report.kind === 'clean-walk') return 'Walked away clean'
  if (report.kind === 'blowup') return 'The conversation broke'
  return `Won ${formatMoney(report.moneyWon)} ${report.wonNoun}`
}

export function Results() {
  const [stored] = useState(readResult)
  const [copied, setCopied] = useState('')
  const pro = usePro()
  if (!stored) {
    return (
      <div className="space-y-4">
        <h1 className="font-serif text-4xl">This round is not on this device anymore.</h1>
        <p className="text-muted">Results stay in this tab. Start a room to score another one.</p>
        <a className="btn" href={href({ name: 'home' })}>
          Back to the rooms
        </a>
      </div>
    )
  }

  const scenario = getScenario(stored.scenarioId)
  const { report } = stored
  function downloadDebrief() {
    const txt = formatNegotiationReport(
      scenario?.title ?? stored!.scenarioId,
      moneyLine(report),
      report.score,
      stored!.transcript.map((t) => ({ speaker: t.speaker === 'you' ? 'You' : 'Counterpart', text: t.text })),
    )
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'negotiation-debrief.txt'
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  const script = transcriptScript(stored.transcript.filter((line) => line.speaker === 'you').map((line) => line.text))
  const caption = shareCaption({
    scenarioTitle: scenario?.title ?? 'Negotiation Gym',
    grade: report.grade,
    moneyLine: moneyLine(report),
    endingTitle: report.ending.title,
  })
  const role = (SCRIPT_ROLES as readonly string[]).includes(stored.scenarioId)
    ? (stored.scenarioId as ScriptRole)
    : undefined

  async function copyScript() {
    try {
      await navigator.clipboard.writeText(script)
      setCopied('Copied your lines.')
    } catch {
      setCopied('Copy is blocked here. Select the lines below.')
    }
  }

  return (
    <article className="space-y-6">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Round complete</p>
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-serif text-4xl leading-tight">{scenario?.title ?? 'Result'}</h1>
        <p className="font-serif text-7xl leading-none" aria-label={`Grade ${report.grade}`}>
          {report.grade}
        </p>
      </div>
      <p className="font-serif text-2xl leading-snug">{report.ending.title}</p>
      <p className="text-[17px] leading-relaxed">{moneyLine(report)}</p>
      <p className="text-sm leading-relaxed text-muted">
        Opened at {report.openingLabel}. Finished at {report.outcomeLabel}.
      </p>
      {!pro && (
        <ProLock feature="Full results" title="Full results" text="Money left on the table, the tactics you used, lines you can reuse, badges and the share card are part of Pro." />
      )}
      {pro && report.kind === 'deal' && report.leftOnTable > 0 && (
        <p className="text-sm leading-relaxed">
          Left on the table: {formatMoney(report.leftOnTable)} {report.wonNoun}, next to the strongest dollar line in
          this room.
        </p>
      )}
      {pro && report.kind === 'deal' && report.leftOnTable === 0 && (
        <p className="text-sm leading-relaxed">Nothing left on the table in this room. That is the strongest dollar line.</p>
      )}
      {pro && report.kind === 'clean-walk' && (
        <p className="text-sm leading-relaxed">
          No cash changed hands. The grade treats a clean walk as competent when the number could not meet your
          alternative.
        </p>
      )}
      {pro && report.kind === 'blowup' && (
        <p className="text-sm leading-relaxed">
          The room closed. The strongest line here was worth {formatMoney(report.leftOnTable)} {report.wonNoun}.
        </p>
      )}

      <dl className="grid grid-cols-3 gap-2 rounded-3xl border border-line bg-elev p-4 text-center">
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Rapport</dt>
          <dd className="mt-1 font-serif text-2xl">{report.rapport}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">Nerve</dt>
          <dd className="mt-1 font-serif text-2xl">{report.confidence}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">XP</dt>
          <dd className="mt-1 font-serif text-2xl">+{stored.xpGained}</dd>
        </div>
      </dl>

      <section className="space-y-3" aria-labelledby="lesson-heading">
        <h2 id="lesson-heading" className="font-serif text-2xl">
          From this ending
        </h2>
        <p className="leading-relaxed">{report.ending.lesson}</p>
      </section>

      {pro ? (
      <>
      <section className="space-y-3" aria-labelledby="tactics-heading">
        <h2 id="tactics-heading" className="font-serif text-2xl">
          Tactics you used
        </h2>
        {report.tactics.length === 0 ? (
          <p className="text-sm text-muted">None of the named moves. The opening yes usually skips them.</p>
        ) : (
          <ul className="space-y-2">
            {report.tactics.map((tactic) => (
              <li key={tactic.id} className="rounded-2xl border border-line bg-elev p-3">
                <a className="font-semibold text-accent underline-offset-4 hover:underline" href={href({ name: 'tactic', id: tactic.id })}>
                  {tactic.name}
                </a>
                <p className="mt-1 text-sm leading-relaxed">{tactic.summary}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {pro && stored.freshBadges.length > 0 && (
        <section aria-labelledby="badge-heading">
          <h2 id="badge-heading" className="font-serif text-2xl">
            New badges
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {stored.freshBadges.map((id) => {
              const badge = BADGES.find((item) => item.id === id)
              return (
                <li key={id} className="rounded-full border border-line bg-coach px-3 py-1 text-sm font-semibold">
                  {badge?.name ?? id}
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="space-y-3" aria-labelledby="script-heading">
        <div className="flex items-center justify-between gap-3">
          <h2 id="script-heading" className="font-serif text-2xl">
            Lines you can reuse
          </h2>
          <button type="button" className="btn-ghost" onClick={copyScript}>
            Copy
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {copied}
        </p>
        {copied && <p className="text-sm text-accent">{copied}</p>}
        <pre className="whitespace-pre-wrap rounded-3xl border border-line bg-elev p-4 font-sans text-[15px] leading-relaxed">
          {script || 'You did not say a line.'}
        </pre>
        <details className="rounded-2xl border border-line bg-elev p-4">
          <summary className="cursor-pointer font-semibold">Full transcript</summary>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed">
            {stored.transcript.map((line, index) => (
              <li key={`${line.speaker}-${index}`}>
                <span className="font-semibold">{line.speaker === 'you' ? 'You' : scenario?.counterpart.name ?? 'Them'}. </span>
                {line.text}
              </li>
            ))}
          </ol>
        </details>
      </section>
      </>
      ) : null}

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          className="btn flex-1"
          onClick={() => {
            if (!pro && !requirePro('Share-card PNG')) return
            downloadShareCard(caption)
          }}
        >
          Save share card {!pro ? <ProPill /> : null}
        </button>
        {scenario && (
          <a className="btn-ghost flex-1" href={href({ name: 'play', id: scenario.id })}>
            Practice again
          </a>
        )}
      
      <div className="flex flex-wrap gap-3 pt-2 print:hidden">
        <button type="button" className="btn" onClick={downloadDebrief}>Download Debrief (.txt)</button>
        <button type="button" className="btn" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
    </div>
      {role && (
        <a className="inline-flex font-semibold text-accent underline decoration-line underline-offset-4" href={href({ name: 'script', role } satisfies Route)}>
          Draft a real version of this
        </a>
      )}
      <p className="text-xs leading-relaxed text-muted">
        Educational practice. Not financial, legal, tax, or career advice. The dollars are the scoring of this fictional
        room.
      </p>
    </article>
  )
}
