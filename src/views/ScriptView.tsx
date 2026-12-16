import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { buildScript, SCRIPT_FIELDS, type ScriptChannel, type ScriptRole } from '../script/builder'
import { noteScript } from '../progress/progress'
import { useSave } from '../saveContext'
import { loadSave, writeSave } from '../storage'

const EMPTY = {
  topic: '',
  yourName: '',
  theirName: '',
  currentOffer: '',
  target: '',
  market: '',
  alternative: '',
  trade: '',
}

export function ScriptView({ role }: { role?: ScriptRole }) {
  const { reload } = useSave()
  const [formRole, setFormRole] = useState<ScriptRole>(role ?? 'salary')
  const [channel, setChannel] = useState<ScriptChannel>('email')
  const [fields, setFields] = useState(EMPTY)
  const [draft, setDraft] = useState('')
  const [status, setStatus] = useState('')
  const hints = useMemo(() => SCRIPT_FIELDS.find((item) => item.id === formRole) ?? SCRIPT_FIELDS[0], [formRole])

  useEffect(() => {
    if (role) setFormRole(role)
  }, [role])

  function update(key: keyof typeof EMPTY, value: string) {
    setFields((current) => ({ ...current, [key]: value }))
  }

  function generate(event: FormEvent) {
    event.preventDefault()
    const text = buildScript({ role: formRole, channel, ...fields })
    setDraft(text)
    writeSave(noteScript(loadSave()))
    reload()
    setStatus('Script ready. Edit it, then copy.')
  }

  async function copy() {
    const text = draft
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied.')
    } catch {
      setStatus('Copy is blocked in this browser. The script is selected.')
      const area = document.getElementById('script-output')
      if (area instanceof HTMLTextAreaElement) area.select()
    }
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">Script builder</p>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Words for the real conversation</h1>
        <p className="mt-3 leading-relaxed text-muted">
          Fill what you know. Blank fields drop out. The draft is a template on this device, not advice about your
          situation.
        </p>
      </header>
      <form className="space-y-4" onSubmit={generate}>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Situation</span>
          <select
            className="field"
            value={formRole}
            onChange={(event) => setFormRole(event.target.value as ScriptRole)}
          >
            {SCRIPT_FIELDS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <Field label="What this is about" value={fields.topic} placeholder={hints.topic} onChange={(value) => update('topic', value)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" value={fields.yourName} placeholder="Sam" onChange={(value) => update('yourName', value)} />
          <Field label="Their name" value={fields.theirName} placeholder="Priya" onChange={(value) => update('theirName', value)} />
        </div>
        <Field label="The number they named" value={fields.currentOffer} placeholder={hints.offer} onChange={(value) => update('currentOffer', value)} />
        <Field label="The number you want" value={fields.target} placeholder={hints.target} onChange={(value) => update('target', value)} />
        <Field label="A fact you can point to" value={fields.market} placeholder={hints.market} onChange={(value) => update('market', value)} />
        <Field label="Your alternative if you cannot agree" value={fields.alternative} placeholder={hints.alternative} onChange={(value) => update('alternative', value)} />
        <Field label="Something you can trade" value={fields.trade} placeholder={hints.trade} onChange={(value) => update('trade', value)} />
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">How you will say it</legend>
          <div className="flex gap-2">
            {(['email', 'spoken'] as const).map((item) => (
              <label
                key={item}
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border px-3 text-sm font-semibold ${
                  channel === item ? 'border-you bg-you text-accentink' : 'border-line bg-elev'
                }`}
              >
                <input
                  className="sr-only"
                  type="radio"
                  name="channel"
                  value={item}
                  checked={channel === item}
                  onChange={() => setChannel(item)}
                />
                {item === 'email' ? 'Email' : 'Spoken'}
              </label>
            ))}
          </div>
        </fieldset>
        <button className="btn w-full" type="submit">
          Generate script
        </button>
      </form>
      {draft && (
        <section className="space-y-3" aria-labelledby="draft-heading">
          <div className="flex items-center justify-between gap-3">
            <h2 id="draft-heading" className="font-serif text-2xl">
              Your draft
            </h2>
            <button type="button" className="btn-ghost" onClick={copy}>
              Copy
            </button>
          </div>
          <p className="sr-only" aria-live="polite">
            {status}
          </p>
          {status && <p className="text-sm text-accent">{status}</p>}
          <label className="block">
            <span className="sr-only">Editable script</span>
            <textarea
              id="script-output"
              className="field min-h-72 font-sans leading-relaxed"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </label>
        </section>
      )}
    </div>
  )
}

function Field({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string
  value: string
  placeholder: string
  onChange: (value: string) => void
}) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, '-')
  return (
    <label className="block" htmlFor={id}>
      <span className="mb-1 block text-sm font-semibold">{label}</span>
      <input id={id} className="field" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </label>
  )
}
