// Made by Farbod Yekta.
// Negotiation Gym - Negotiation Prep & Concession Studio (React + TypeScript).
import { useEffect, useMemo, useState } from 'react'
import { initPro, requirePro, usePro } from './pro'
import {
  analyzeCounters, computeZone, concessionTable, fileSlug, formatMoney, leverageScore, prepSheetJSON, prepSheetMarkdown, zoneShare,
  type Offer, type PrepSheet, type Side,
} from './studio/model'
import { FREE_OBJECTIONS, FREE_SCENARIOS, OBJECTIONS, SCENARIOS, type ScenarioPreset } from './studio/content'

type View = 'calculator' | 'simulator' | 'playbook' | 'sheets'
const VIEWS: { id: View; label: string }[] = [
  { id: 'calculator', label: 'Calculator' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'playbook', label: 'Playbook' },
  { id: 'sheets', label: 'Prep sheets' },
]
const STORE = 'negotiation-gym.studio.v2'
const FREE_SHEETS = 2

interface Sheet extends PrepSheet {
  id: string
  scenarioId: string
  updatedAt: string
  leverage: { myBatnaStrength: number; theirBatnaStrength: number; myTimePressure: number; theirTimePressure: number; myNeed: number; theirNeed: number; competition: number }
}

function fromPreset(p: ScenarioPreset): Sheet {
  return {
    id: 'sheet-' + p.id, scenarioId: p.id, title: p.name, scenario: p.name, role: p.role, currency: p.currency, unit: p.unit,
    myReservation: p.myReservation, theirReservation: p.theirReservation, myBatna: p.myBatna, theirBatna: p.theirBatna,
    target: p.target, anchor: p.anchor, interests: p.interests, issues: p.issues, offers: p.offers.map((o) => ({ ...o })), objections: [], notes: '',
    updatedAt: new Date().toISOString(),
    leverage: { myBatnaStrength: 3, theirBatnaStrength: 3, myTimePressure: 3, theirTimePressure: 3, myNeed: 3, theirNeed: 3, competition: 3 },
  }
}

function loadSheets(): Sheet[] {
  try { const v = JSON.parse(localStorage.getItem(STORE) || '[]'); if (Array.isArray(v)) return v } catch { /* ignore */ }
  return []
}

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function num(v: string): number { const n = Number(String(v).replace(/[^0-9.\-]/g, '')); return Number.isFinite(n) ? n : 0 }
function optNum(v: string): number | null { return v.trim() === '' ? null : num(v) }

export function App() {
  const pro = usePro()
  useEffect(() => { initPro('Free Tier · prep calculator') }, [])
  const [view, setView] = useState<View>(() => {
    const h = location.hash.replace('#/', '').replace('#', '') as View
    return VIEWS.some((v) => v.id === h) ? h : 'calculator'
  })
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))
  const [sheet, setSheet] = useState<Sheet>(() => fromPreset(SCENARIOS[0]))
  const [saved, setSaved] = useState<Sheet[]>(loadSheets)
  const [toast, setToast] = useState('')
  const [help, setHelp] = useState(false)
  const [status, setStatus] = useState('Ready')

  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('negotiation-gym.theme', theme) } catch { /* ignore */ } }, [theme])
  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(saved)) } catch { /* ignore */ } }, [saved])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2600); return () => clearTimeout(t) }, [toast])
  useEffect(() => { history.replaceState(null, '', '#/' + view) }, [view])

  const zone = useMemo(() => computeZone({ role: sheet.role, myReservation: sheet.myReservation, theirReservation: sheet.theirReservation, anchor: sheet.anchor, target: sheet.target }), [sheet])
  const counters = useMemo(() => analyzeCounters(sheet.offers, sheet.role, sheet.myReservation, sheet.target), [sheet])
  const leverage = useMemo(() => leverageScore(sheet.leverage), [sheet.leverage])
  const fmt = (n: number | null | undefined) => formatMoney(n, sheet.currency)

  const scenarioLocked = (id: string) => !pro && !FREE_SCENARIOS.includes(id)
  function loadScenario(id: string) {
    const p = SCENARIOS.find((s) => s.id === id)
    if (!p) return
    if (scenarioLocked(id)) { requirePro(p.name + ' scenario'); return }
    const existing = saved.find((s) => s.scenarioId === id)
    setSheet(existing ? { ...existing } : fromPreset(p))
    setStatus('Loaded scenario: ' + p.name)
  }
  const update = (patch: Partial<Sheet>) => setSheet((s) => ({ ...s, ...patch }))

  function saveSheet() {
    const idx = saved.findIndex((s) => s.id === sheet.id)
    if (idx < 0 && !pro && saved.length >= FREE_SHEETS) { requirePro('More than ' + FREE_SHEETS + ' saved prep sheets'); return }
    const next = { ...sheet, updatedAt: new Date().toISOString() }
    setSaved((list) => (idx >= 0 ? list.map((s) => (s.id === sheet.id ? next : s)) : [next, ...list]))
    setSheet(next); setToast('Prep sheet saved'); setStatus('Saved prep sheet: ' + sheet.title)
  }
  function exportMd() { download(fileSlug(sheet.title, 'md'), prepSheetMarkdown(sheet, zone, counters, leverage), 'text/markdown'); setStatus('Exported Markdown prep sheet') }
  function exportJson() { if (!requirePro('JSON export')) return; download(fileSlug(sheet.title, 'json'), prepSheetJSON(sheet, zone, counters), 'application/json'); setStatus('Exported JSON prep sheet') }
  function printSheet() { if (!requirePro('Printable prep sheet')) return; setView('sheets'); setTimeout(() => window.print(), 200) }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      const tag = (document.activeElement?.tagName || '').toLowerCase()
      if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); saveSheet() }
      else if (mod && e.key.toLowerCase() === 'p') { e.preventDefault(); printSheet() }
      else if (e.altKey && /^[1-4]$/.test(e.key)) { e.preventDefault(); setView(VIEWS[Number(e.key) - 1].id) }
      else if (e.key === '?' && tag !== 'input' && tag !== 'textarea') setHelp(true)
      else if (e.key === 'Escape') setHelp(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <header className="topbar">
        <div className="brand">
          <img src="./favicon.svg" alt="" width={28} height={28} />
          <div className="brand-text">
            <span className="brand-name">Negotiation Gym</span>
            <span className="brand-sub">Negotiation Prep &amp; Concession Studio</span>
          </div>
        </div>
        <nav className="views" role="tablist" aria-label="Studio sections">
          {VIEWS.map((v) => (
            <button key={v.id} type="button" role="tab" aria-selected={view === v.id} onClick={() => setView(v.id)}>{v.label}</button>
          ))}
        </nav>
        <div className="top-actions">
          <label className="inline">Scenario
            <select aria-label="Scenario" value={sheet.scenarioId} onChange={(e) => loadScenario(e.target.value)}>
              {SCENARIOS.map((s) => <option key={s.id} value={s.id}>{s.name}{scenarioLocked(s.id) ? ' (Pro)' : ''}</option>)}
              {!SCENARIOS.some((s) => s.id === sheet.scenarioId) && <option value={sheet.scenarioId}>{sheet.scenario}</option>}
            </select>
          </label>
          <button type="button" onClick={() => setHelp(true)} title="Keyboard shortcuts (?)">Shortcuts</button>
          <button type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
          <span id="pro-slot"></span>
        </div>
      </header>

      <main>
        {view === 'calculator' && <Calculator sheet={sheet} update={update} zone={zone} fmt={fmt} pro={pro} saveSheet={saveSheet} leverage={leverage} />}
        {view === 'simulator' && <Simulator sheet={sheet} update={update} zone={zone} fmt={fmt} counters={counters} pro={pro} />}
        {view === 'playbook' && <Playbook sheet={sheet} update={update} pro={pro} />}
        {view === 'sheets' && <Sheets sheet={sheet} zone={zone} counters={counters} leverage={leverage} saved={saved} setSheet={setSheet} setSaved={setSaved} pro={pro} exportMd={exportMd} exportJson={exportJson} printSheet={printSheet} saveSheet={saveSheet} />}
      </main>

      <footer className="statusbar">
        <span>{status}</span>
        <span className="spacer"></span>
        <span className="keys"><kbd>Ctrl</kbd><kbd>S</kbd> Save · <kbd>Alt</kbd><kbd>1</kbd>–<kbd>4</kbd> Sections · <kbd>Ctrl</kbd><kbd>P</kbd> Print · <kbd>?</kbd> Shortcuts</span>
        <span>Preparation aid only</span>
        <span>Copyright (c) 2026 ClayFolks</span>
      </footer>

      {help && (
        <dialog className="modal" open>
          <header><h3>Keyboard shortcuts</h3><button type="button" className="small" onClick={() => setHelp(false)}>Close</button></header>
          <div className="card-body">
            <table><tbody>
              <tr><td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>S</kbd></td><td>Save the current prep sheet</td></tr>
              <tr><td><kbd>Alt</kbd> + <kbd>1</kbd> … <kbd>4</kbd></td><td>Switch sections</td></tr>
              <tr><td><kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>P</kbd></td><td>Printable prep sheet (Pro)</td></tr>
              <tr><td><kbd>?</kbd></td><td>Show this list</td></tr>
            </tbody></table>
          </div>
        </dialog>
      )}
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}

type Zone = ReturnType<typeof computeZone>
type Fmt = (n: number | null | undefined) => string

function NumberField({ label, value, onChange, hint }: { label: string; value: number | null; onChange: (v: number | null) => void; hint?: string }) {
  return (
    <label className="field">{label}
      <input type="number" inputMode="decimal" value={value ?? ''} onChange={(e) => onChange(optNum(e.target.value))} />
      {hint && <span className="small-text">{hint}</span>}
    </label>
  )
}

function ZoneChart({ sheet, zone, fmt }: { sheet: Sheet; zone: Zone; fmt: Fmt }) {
  const W = 760, H = 250, L = 30, R = 30
  const pts = [sheet.myReservation, sheet.theirReservation, sheet.anchor, sheet.target, ...sheet.offers.map((o) => o.amount)].filter((n): n is number => n != null && Number.isFinite(n))
  let min = Math.min(...pts), max = Math.max(...pts)
  if (!Number.isFinite(min) || !Number.isFinite(max)) { min = 0; max = 1 }
  const pad = (max - min) * 0.15 || Math.abs(max) * 0.1 || 1
  min -= pad; max += pad
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R)
  const axisY = 128
  const ticks = Array.from({ length: 6 }, (_, i) => min + ((max - min) * i) / 5)
  const myRes = sheet.myReservation, theirRes = sheet.theirReservation
  return (
    <svg className="zc-desk" viewBox={'0 0 ' + W + ' ' + H} width="100%" role="img" aria-label="Bargaining zone chart">
      <line x1={L} x2={W - R} y1={axisY} y2={axisY} stroke="var(--line-strong)" strokeWidth={2} />
      {ticks.map((t, i) => (
        <g key={i}>
          <line x1={x(t)} x2={x(t)} y1={axisY - 4} y2={axisY + 4} stroke="var(--line-strong)" />
          <text x={x(t)} y={axisY + 20} textAnchor="middle" fontSize={11} fill="var(--muted)">{fmt(t)}</text>
        </g>
      ))}
      {zone.exists ? (
        <g>
          <rect x={x(zone.low)} y={axisY - 26} width={Math.max(2, x(zone.high) - x(zone.low))} height={52} fill="var(--ok-soft)" stroke="var(--ok)" />
          <text x={(x(zone.low) + x(zone.high)) / 2} y={axisY + 44} textAnchor="middle" fontSize={11.5} fill="var(--ok)">ZOPA · width {fmt(zone.width)}</text>
          {zone.midpoint != null && <line x1={x(zone.midpoint)} x2={x(zone.midpoint)} y1={axisY - 26} y2={axisY + 26} stroke="var(--ok)" strokeDasharray="3 3" />}
        </g>
      ) : (
        <g>
          <rect x={x(zone.high)} y={axisY - 26} width={Math.max(2, x(zone.low) - x(zone.high))} height={52} fill="var(--err-soft)" stroke="var(--err)" strokeDasharray="4 3" />
          <text x={(x(zone.low) + x(zone.high)) / 2} y={axisY + 44} textAnchor="middle" fontSize={11.5} fill="var(--err)">No ZOPA · gap {fmt(zone.gap)}</text>
        </g>
      )}
      <Marker xPos={x(myRes)} y={axisY} label="Your reservation" value={fmt(myRes)} color="var(--accent)" up />
      <Marker xPos={x(theirRes)} y={axisY} label="Their reservation (est.)" value={fmt(theirRes)} color="var(--violet)" up={false} />
      {labelLayout(sheet, x).map((m) => <Marker key={m.label} xPos={m.x} y={axisY} label={m.label} value={fmt(m.v)} color={m.color} up={m.up} offset={m.level * 32} />)}
    </svg>
  )
}

function ZoneChartMobile({ sheet, zone, fmt }: { sheet: Sheet; zone: Zone; fmt: Fmt }) {
  const W = 360, L = 14, R = 14
  const pts = [sheet.myReservation, sheet.theirReservation, sheet.anchor, sheet.target].filter((n): n is number => n != null && Number.isFinite(n))
  let min = Math.min(...pts), max = Math.max(...pts)
  if (!Number.isFinite(min) || !Number.isFinite(max)) { min = 0; max = 1 }
  const pad = (max - min) * 0.12 || Math.abs(max) * 0.1 || 1
  min -= pad; max += pad
  const x = (v: number) => L + ((v - min) / (max - min)) * (W - L - R)
  const axisY = 112
  const H = 250
  return (
    <svg className="zc-mob" viewBox={'0 0 ' + W + ' ' + H} width="100%" role="img" aria-label="Bargaining zone chart">
      <line x1={L} x2={W - R} y1={axisY} y2={axisY} stroke="var(--line-strong)" strokeWidth={2} />
      {zone.exists ? (
        <g>
          <rect x={x(zone.low)} y={axisY - 18} width={Math.max(2, x(zone.high) - x(zone.low))} height={36} fill="var(--ok-soft)" stroke="var(--ok)" />
          {zone.midpoint != null && <line x1={x(zone.midpoint)} x2={x(zone.midpoint)} y1={axisY - 18} y2={axisY + 18} stroke="var(--ok)" strokeDasharray="3 3" />}
        </g>
      ) : (
        <rect x={x(zone.high)} y={axisY - 18} width={Math.max(2, x(zone.low) - x(zone.high))} height={36} fill="var(--err-soft)" stroke="var(--err)" strokeDasharray="4 3" />
      )}
      {labelLayout(sheet, x).map((m) => {
        const anchor = m.x < 80 ? 'start' : m.x > W - 80 ? 'end' : 'middle'
        const short = m.label === 'Their reservation (est.)' ? 'Their reservation' : m.label
        if (m.up) {
          const ly = axisY - 40 - m.level * 36
          return (
            <g key={m.label}>
              <line x1={m.x} x2={m.x} y1={ly + 18} y2={axisY} stroke={m.color} strokeWidth={1.5} />
              <circle cx={m.x} cy={axisY} r={4.5} fill={m.color} />
              <text x={m.x} y={ly} textAnchor={anchor} fontSize={13} fontWeight={600} fill={m.color}>{short}</text>
              <text x={m.x} y={ly + 15} textAnchor={anchor} fontSize={12.5} fill="var(--muted)">{fmt(m.v)}</text>
            </g>
          )
        }
        const by = axisY + 48 + m.level * 38
        return (
          <g key={m.label}>
            <line x1={m.x} x2={m.x} y1={axisY} y2={by - 16} stroke={m.color} strokeWidth={1.5} />
            <circle cx={m.x} cy={axisY} r={4.5} fill={m.color} />
            <text x={m.x} y={by} textAnchor={anchor} fontSize={13} fontWeight={600} fill={m.color}>{short}</text>
            <text x={m.x} y={by + 15} textAnchor={anchor} fontSize={12.5} fill="var(--muted)">{fmt(m.v)}</text>
          </g>
        )
      })}
      <text x={W / 2} y={H - 8} textAnchor="middle" fontSize={13} fill={zone.exists ? 'var(--ok)' : 'var(--err)'}>{zone.exists ? 'ZOPA · width ' + fmt(zone.width) : 'No ZOPA · gap ' + fmt(zone.gap)}</text>
    </svg>
  )
}

type LabelItem = { label: string; v: number; x: number; color: string; up: boolean; level: number }
/** Place chart labels above/below the axis, stacking labels that would overlap. */
function labelLayout(sheet: Sheet, x: (v: number) => number): LabelItem[] {
  const items: Omit<LabelItem, 'level'>[] = [
    { label: 'Your reservation', v: sheet.myReservation, x: x(sheet.myReservation), color: 'var(--accent)', up: true },
    { label: 'Their reservation (est.)', v: sheet.theirReservation, x: x(sheet.theirReservation), color: 'var(--violet)', up: false },
  ]
  if (sheet.target != null) items.push({ label: 'Target', v: sheet.target, x: x(sheet.target), color: 'var(--text)', up: true })
  if (sheet.anchor != null) items.push({ label: 'Anchor', v: sheet.anchor, x: x(sheet.anchor), color: 'var(--warn)', up: false })
  const out: LabelItem[] = []
  for (const side of [true, false]) {
    const group = items.filter((i) => i.up === side).sort((a, b) => a.x - b.x)
    const placed: LabelItem[] = []
    for (const it of group) {
      let level = 0
      let clash = true
      while (clash) {
        clash = placed.some((p) => p.level === level && Math.abs(p.x - it.x) < 120)
        if (clash) level++
      }
      placed.push({ ...it, level })
    }
    out.push(...placed)
  }
  return out
}

function Marker({ xPos, y, label, value, color, up, offset = 0 }: { xPos: number; y: number; label: string; value: string; color: string; up: boolean; offset?: number }) {
  const top = up ? y - 40 - offset : y + 40 + offset
  return (
    <g>
      <line x1={xPos} x2={xPos} y1={up ? top + 6 : y} y2={up ? y : top - 22} stroke={color} strokeWidth={1.5} />
      <circle cx={xPos} cy={y} r={4} fill={color} />
      <text x={xPos} y={up ? top - 4 : top} textAnchor="middle" fontSize={11} fill={color} fontWeight={600}>{label}</text>
      <text x={xPos} y={up ? top + 9 : top + 13} textAnchor="middle" fontSize={11} fill="var(--muted)">{value}</text>
    </g>
  )
}

function Calculator({ sheet, update, zone, fmt, pro, saveSheet, leverage }: { sheet: Sheet; update: (p: Partial<Sheet>) => void; zone: Zone; fmt: Fmt; pro: boolean; saveSheet: () => void; leverage: ReturnType<typeof leverageScore> }) {
  const preset = SCENARIOS.find((s) => s.id === sheet.scenarioId)
  const targetShare = sheet.target != null ? zoneShare(zone, sheet.target, sheet.role) : null
  return (
    <section className="view" aria-label="BATNA and ZOPA calculator">
      <div className="page-head">
        <div>
          <h2>BATNA, reservation point, anchor and ZOPA calculator</h2>
          <p>Define your walk-away value and estimate the counterparty's. The chart updates live and shows the zone of possible agreement, your target and your planned opening anchor.</p>
        </div>
        <div className="tools"><button type="button" onClick={saveSheet}>Save prep sheet <kbd>Ctrl</kbd><kbd>S</kbd></button></div>
      </div>
      {preset && <div className="note"><strong>{preset.name}.</strong> You are the {preset.roleLabel.toLowerCase()}; counterparty: {preset.counterparty}. {preset.brief}</div>}
      <div className="cols-side-r">
        <div className="stack">
          <section className="card">
            <header><h3>Bargaining zone</h3><span className={'badge ' + (zone.exists ? 'ok' : 'bad')}>{zone.exists ? 'Positive ZOPA' : 'No ZOPA'}</span></header>
            <div className="card-body"><div className="chart-scroll"><ZoneChart sheet={sheet} zone={zone} fmt={fmt} /><ZoneChartMobile sheet={sheet} zone={zone} fmt={fmt} /></div></div>
          </section>
          <div className="kpis">
            <div className="kpi"><div className="k">Zone low</div><div className="v">{zone.exists ? fmt(zone.low) : '—'}</div><div className="s">Seller reservation</div></div>
            <div className="kpi"><div className="k">Zone high</div><div className="v">{zone.exists ? fmt(zone.high) : '—'}</div><div className="s">Buyer reservation</div></div>
            <div className="kpi"><div className="k">{zone.exists ? 'Zone width' : 'Gap'}</div><div className="v">{fmt(zone.exists ? zone.width : zone.gap)}</div><div className="s">{zone.exists ? 'Midpoint ' + fmt(zone.midpoint) : 'Between reservation points'}</div></div>
            <div className="kpi"><div className="k">Target share of zone</div><div className="v">{targetShare == null ? '—' : Math.round(targetShare * 100) + '%'}</div><div className="s">Captured by you at target</div></div>
          </div>
          <section className="card">
            <header><h3>Assessment</h3></header>
            <div className="card-body stack" style={{ gap: 8 }}>
              {zone.notes.map((_n, i) => <div key={i} className={'note ' + (zone.exists ? '' : 'err')}>{zone.exists ? 'Positive bargaining zone of ' + fmt(zone.width) + ', from ' + fmt(zone.low) + ' to ' + fmt(zone.high) + '.' : 'No zone of possible agreement: the gap is ' + fmt(zone.gap) + '. Improve your BATNA, add issues, or revisit reservation points.'}</div>)}
              {zone.anchorAssessment && <div className="note warn"><strong>Anchor: </strong>{zone.anchorAssessment}</div>}
              {zone.targetAssessment && <div className="note"><strong>Target: </strong>{zone.targetAssessment}</div>}
            </div>
          </section>
          <section className="card">
            <header><h3>Leverage assessment</h3>{!pro && <span className="pro-tag">PRO</span>}<span className="muted">Rate each factor from 1 (low) to 5 (high)</span></header>
            {pro ? (
              <div className="card-body">
                <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}>
                  {([
                    ['myBatnaStrength', 'Your BATNA strength'], ['theirBatnaStrength', 'Their BATNA strength'],
                    ['myTimePressure', 'Your time pressure'], ['theirTimePressure', 'Their time pressure'],
                    ['myNeed', 'Your dependence on deal'], ['theirNeed', 'Their dependence on deal'], ['competition', 'Your alternatives'],
                  ] as [keyof Sheet['leverage'], string][]).map(([k, label]) => (
                    <label className="field" key={k}>{label}
                      <select value={sheet.leverage[k]} onChange={(e) => update({ leverage: { ...sheet.leverage, [k]: Number(e.target.value) } })}>
                        {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </label>
                  ))}
                </div>
                <div className="kpis" style={{ marginTop: 12 }}>
                  <div className="kpi"><div className="k">Leverage score</div><div className={'v ' + (leverage.score >= 10 ? 'ok' : leverage.score <= -10 ? 'err' : '')}>{(leverage.score > 0 ? '+' : '') + leverage.score}</div><div className="s">{leverage.label}</div></div>
                  {leverage.factors.map((f) => <div className="kpi" key={f.factor}><div className="k">{f.factor}</div><div className="v" style={{ fontSize: 16 }}>{(f.value > 0 ? '+' : '') + f.value}</div></div>)}
                </div>
              </div>
            ) : (
              <div className="card-body"><div className="lock-box"><strong>Leverage scoring is part of Pro</strong><span className="muted">Score BATNA strength, time pressure, dependence and alternatives for both sides.</span><button type="button" className="primary" onClick={() => requirePro('Leverage assessment')}>Unlock Pro</button></div></div>
            )}
          </section>
        </div>
        <div className="stack">
          <section className="card">
            <header><h3>Negotiation setup</h3></header>
            <div className="card-body form-grid">
              <label className="field full">Prep sheet title<input type="text" value={sheet.title} onChange={(e) => update({ title: e.target.value })} /></label>
              <label className="field">Your role
                <select value={sheet.role} onChange={(e) => update({ role: e.target.value as Side })}>
                  <option value="buyer">Buyer / payer</option>
                  <option value="seller">Seller / receiver</option>
                </select>
              </label>
              <label className="field">Unit<input type="text" value={sheet.unit} onChange={(e) => update({ unit: e.target.value })} /></label>
              <NumberField label={sheet.role === 'buyer' ? 'Your reservation point (maximum)' : 'Your reservation point (minimum)'} value={sheet.myReservation} onChange={(v) => update({ myReservation: v ?? 0 })} />
              <NumberField label={sheet.role === 'buyer' ? "Their reservation point (est. minimum)" : "Their reservation point (est. maximum)"} value={sheet.theirReservation} onChange={(v) => update({ theirReservation: v ?? 0 })} />
              <NumberField label="Your target" value={sheet.target} onChange={(v) => update({ target: v })} />
              <NumberField label="Planned opening anchor" value={sheet.anchor} onChange={(v) => update({ anchor: v })} />
              <label className="field full">Your BATNA<textarea rows={2} value={sheet.myBatna} onChange={(e) => update({ myBatna: e.target.value })} /></label>
              <label className="field full">Counterparty BATNA (estimate)<textarea rows={2} value={sheet.theirBatna} onChange={(e) => update({ theirBatna: e.target.value })} /></label>
              <label className="field full">Interests<textarea rows={2} value={sheet.interests} onChange={(e) => update({ interests: e.target.value })} /></label>
              <label className="field full">Issues and tradable variables<textarea rows={2} value={sheet.issues} onChange={(e) => update({ issues: e.target.value })} /></label>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}

function Simulator({ sheet, update, zone, fmt, counters, pro }: { sheet: Sheet; update: (p: Partial<Sheet>) => void; zone: Zone; fmt: Fmt; counters: ReturnType<typeof analyzeCounters>; pro: boolean }) {
  const [party, setParty] = useState<'me' | 'them'>('them')
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const rows = concessionTable(sheet.offers, sheet.role)
  function add() {
    if (amount.trim() === '') return
    const offers: Offer[] = [...sheet.offers, { party, amount: num(amount), note: note.trim() || undefined }]
    update({ offers })
    setAmount(''); setNote('')
    setParty(party === 'me' ? 'them' : 'me')
  }
  const W = 760, H = 240, L = 70, R = 20, T = 16, B = 34
  const vals = [...sheet.offers.map((o) => o.amount), sheet.myReservation, sheet.theirReservation]
  let min = Math.min(...vals), max = Math.max(...vals)
  if (!Number.isFinite(min)) { min = 0; max = 1 }
  const pad = (max - min) * 0.12 || 1
  min -= pad; max += pad
  const n = Math.max(1, sheet.offers.length - 1)
  const x = (i: number) => L + (i / n) * (W - L - R)
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B)
  const line = (p: 'me' | 'them') => sheet.offers.map((o, i) => ({ o, i })).filter(({ o }) => o.party === p).map(({ o, i }) => x(i) + ',' + y(o.amount)).join(' ')
  const lastDeal = counters.lastTheirs
  const share = lastDeal != null ? zoneShare(zone, lastDeal, sheet.role) : null
  return (
    <section className="view" aria-label="Negotiation simulator">
      <div className="page-head">
        <div>
          <h2>Concession simulator: {sheet.scenario}</h2>
          <p>Log each offer from both sides as the negotiation unfolds. The studio tracks concessions, detects concession patterns, analyzes the counterparty's last offer and suggests your next counteroffer.</p>
        </div>
      </div>
      <div className="kpis">
        <div className="kpi"><div className="k">Your last offer</div><div className="v">{fmt(counters.lastMine)}</div></div>
        <div className="kpi"><div className="k">Counterparty last offer</div><div className="v">{fmt(counters.lastTheirs)}</div><div className="s">{share != null ? 'Gives you ' + Math.round(share * 100) + '% of ZOPA' : ''}</div></div>
        <div className="kpi"><div className="k">Spread</div><div className="v">{fmt(counters.spread)}</div><div className="s">Between latest offers</div></div>
        <div className="kpi"><div className="k">Your concessions</div><div className="v">{fmt(counters.myTotalConcession)}</div><div className="s">Total movement</div></div>
        <div className="kpi"><div className="k">Their concessions</div><div className="v">{fmt(counters.theirTotalConcession)}</div><div className="s">{counters.concessionRatio != null ? 'Ratio ' + counters.concessionRatio + '×' : 'Total movement'}</div></div>
        <div className="kpi"><div className="k">Suggested counteroffer</div><div className="v" style={{ color: 'var(--accent)' }}>{fmt(counters.suggestedCounter)}</div><div className="s">Diminishing concession</div></div>
      </div>
      <div className="cols-side-r">
        <div className="stack">
          <section className="card">
            <header><h3>Offer progression</h3><span className="muted">{sheet.unit}</span></header>
            <div className="card-body">
              {sheet.offers.length ? (
                <div className="chart-scroll">
                <svg viewBox={'0 0 ' + W + ' ' + H} width="100%" role="img" aria-label="Offer progression chart" style={{ display: 'block' }}>
                  {zone.exists && <rect x={L} y={y(zone.high)} width={W - L - R} height={Math.max(1, y(zone.low) - y(zone.high))} fill="var(--ok-soft)" />}
                  {[0, 1, 2, 3, 4].map((i) => { const v = min + ((max - min) * i) / 4; return <g key={i}><line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="var(--line)" /><text x={L - 8} y={y(v) + 4} textAnchor="end" fontSize={11} fill="var(--muted)">{fmt(v)}</text></g> })}
                  <line x1={L} x2={W - R} y1={y(sheet.myReservation)} y2={y(sheet.myReservation)} stroke="var(--accent)" strokeDasharray="4 3" />
                  <text x={W - R} y={y(sheet.myReservation) - 4} textAnchor="end" fontSize={10.5} fill="var(--accent)">Your reservation</text>
                  <polyline points={line('them')} fill="none" stroke="var(--violet)" strokeWidth={2} />
                  <polyline points={line('me')} fill="none" stroke="var(--accent)" strokeWidth={2} />
                  {sheet.offers.map((o, i) => <g key={i}><circle cx={x(i)} cy={y(o.amount)} r={4} fill={o.party === 'me' ? 'var(--accent)' : 'var(--violet)'} /><text x={x(i)} y={H - 12} textAnchor="middle" fontSize={11} fill="var(--muted)">{i + 1}</text></g>)}
                </svg>
                </div>
              ) : <div className="empty">No offers logged yet.</div>}
              <div className="chips small-text muted" style={{ marginTop: 6 }}><span><span className="badge info">You</span></span><span><span className="badge" style={{ color: 'var(--violet)', borderColor: 'var(--violet)' }}>Counterparty</span></span><span>Shaded band: ZOPA</span></div>
            </div>
          </section>
          <section className="card">
            <header><h3>Concession log</h3><button type="button" className="small danger" onClick={() => update({ offers: [] })}>Clear log</button></header>
            <div className="table-wrap">
              <table className="grid">
                <thead><tr><th>#</th><th>Party</th><th className="num">Offer</th><th className="num">Concession</th><th className="num">Change</th><th>Note</th><th></th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.index}>
                      <td className="muted num">{r.index + 1}</td>
                      <td>{r.party === 'me' ? 'You' : 'Counterparty'}</td>
                      <td className="num">{fmt(r.amount)}</td>
                      <td className="num">{r.concession === null ? '—' : fmt(r.concession)}</td>
                      <td className="num">{r.concessionPct === null ? '—' : r.concessionPct + '%'}</td>
                      <td className="muted">{r.note || ''}</td>
                      <td><button type="button" className="small" onClick={() => update({ offers: sheet.offers.filter((_, i) => i !== r.index) })}>Remove</button></td>
                    </tr>
                  ))}
                  {!rows.length && <tr><td colSpan={7} className="empty">Log the first offer below.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="card-body tools">
              <label className="inline">Party <select value={party} onChange={(e) => setParty(e.target.value as 'me' | 'them')}><option value="them">Counterparty</option><option value="me">You</option></select></label>
              <label className="inline">Offer <input type="number" style={{ width: 130 }} value={amount} onChange={(e) => setAmount(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') add() }} /></label>
              <label className="inline">Note <input type="text" style={{ width: 200 }} value={note} onChange={(e) => setNote(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') add() }} /></label>
              <button type="button" className="primary" onClick={add}>Add offer</button>
            </div>
          </section>
        </div>
        <div className="stack">
          <section className="card">
            <header><h3>Counteroffer analysis</h3></header>
            <div className="card-body stack" style={{ gap: 8 }}>
              <div className="note"><strong>Pattern: </strong>{counters.pattern}</div>
              {counters.suggestedCounter !== null && <div className="note ok"><strong>Suggested next counteroffer: </strong>{fmt(counters.suggestedCounter)}. Make smaller concessions than your previous one and ask for something in return.</div>}
              {counters.assessment.map((a, i) => <div key={i} className="note">{a}</div>)}
            </div>
          </section>
          <section className="card">
            <header><h3>Concession plan</h3>{!pro && <span className="pro-tag">PRO</span>}</header>
            {pro ? (
              <div className="table-wrap"><table className="grid"><thead><tr><th>Round</th><th className="num">Planned move</th><th className="num">Your position</th></tr></thead><tbody>
                {planRows(sheet, counters).map((r) => <tr key={r.round}><td>{r.round}</td><td className="num">{fmt(r.move)}</td><td className="num">{fmt(r.position)}</td></tr>)}
              </tbody></table></div>
            ) : <div className="card-body"><div className="lock-box"><strong>Concession planning is part of Pro</strong><span className="muted">Plan diminishing concessions across the next rounds toward your target.</span><button type="button" className="primary" onClick={() => requirePro('Concession plan')}>Unlock Pro</button></div></div>}
          </section>
        </div>
      </div>
    </section>
  )
}

function planRows(sheet: Sheet, counters: ReturnType<typeof analyzeCounters>) {
  const start = counters.lastMine ?? sheet.anchor ?? sheet.target ?? sheet.myReservation
  const goal = sheet.target ?? sheet.myReservation
  const total = goal - start
  const weights = [0.4, 0.3, 0.2, 0.1]
  let pos = start
  return weights.map((w, i) => { const move = total * w; pos += move; return { round: 'Round ' + (i + 1), move: Math.abs(move), position: pos } })
}

function Playbook({ sheet, update, pro }: { sheet: Sheet; update: (p: Partial<Sheet>) => void; pro: boolean }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [onlyScenario, setOnlyScenario] = useState(false)
  const cats = ['All', ...Array.from(new Set(OBJECTIONS.map((o) => o.category)))]
  const list = OBJECTIONS.map((o, i) => ({ o, i })).filter(({ o }) => (cat === 'All' || o.category === cat) && (!onlyScenario || o.scenarios.includes(sheet.scenarioId)) && (!q || (o.objection + ' ' + o.intent + ' ' + o.responses.join(' ')).toLowerCase().includes(q.toLowerCase())))
  const toggle = (text: string) => {
    if (!pro && !sheet.objections.includes(text)) { requirePro('Adding playbook responses to prep sheets'); return }
    update({ objections: sheet.objections.includes(text) ? sheet.objections.filter((t) => t !== text) : [...sheet.objections, text] })
  }
  return (
    <section className="view" aria-label="Objection playbook">
      <div className="page-head">
        <div><h2>Tactical objection-handling playbook</h2><p>Common objections and tactics, what they are usually trying to achieve, prepared responses, and what to avoid. Add responses to the current prep sheet.</p></div>
        <div className="tools">
          <input type="search" placeholder="Search objections" aria-label="Search objections" value={q} onChange={(e) => setQ(e.target.value)} />
          <label className="inline"><input type="checkbox" checked={onlyScenario} onChange={(e) => setOnlyScenario(e.target.checked)} /> Relevant to {sheet.scenario}</label>
        </div>
      </div>
      <div className="chips">{cats.map((c) => <button type="button" key={c} className="chip" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="playbook-grid">
        {list.map(({ o, i }) => {
          const locked = !pro && i >= FREE_OBJECTIONS
          const text = o.objection + ' — ' + o.responses[0]
          if (locked) return (
            <section className="card" key={o.id}>
              <header><h3>{o.objection} <span className="pro-tag">PRO</span></h3><span className="badge">{o.category}</span></header>
              <div className="card-body"><div className="lock-box"><span className="muted">The free tier includes {FREE_OBJECTIONS} of {OBJECTIONS.length} playbook entries.</span><button type="button" className="primary" onClick={() => requirePro('Full objection playbook')}>Unlock Pro</button></div></div>
            </section>
          )
          return (
            <section className="card" key={o.id}>
              <header><h3>{o.objection}</h3><span className="badge">{o.category}</span></header>
              <div className="card-body stack" style={{ gap: 8 }}>
                <div><span className="muted small-text">Likely intent</span><div>{o.intent}</div></div>
                <div><span className="muted small-text">Prepared responses</span><ol style={{ margin: '4px 0 0', paddingLeft: 18 }}>{o.responses.map((r, j) => <li key={j}>{r}</li>)}</ol></div>
                <div className="note warn"><strong>Avoid: </strong>{o.avoid}</div>
                <div><button type="button" className="small" onClick={() => toggle(text)}>{sheet.objections.includes(text) ? 'Remove from prep sheet' : 'Add to prep sheet'}{!pro && <span className="pro-tag">PRO</span>}</button></div>
              </div>
            </section>
          )
        })}
        {!list.length && <div className="empty">No objections match.</div>}
      </div>
    </section>
  )
}

function mdToHtml(md: string): string {
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))
  const lines = md.split('\n')
  let out = '', inList = false, inTable = false
  for (const line of lines) {
    if (/^\|/.test(line)) {
      if (/^\|\s*-/.test(line)) continue
      const cells = line.split('|').slice(1, -1).map((c) => c.trim())
      if (!inTable) { out += '<div class="table-wrap"><table class="grid"><thead><tr>' + cells.map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>'; inTable = true }
      else out += '<tr>' + cells.map((c) => '<td>' + esc(c) + '</td>').join('') + '</tr>'
      continue
    }
    if (inTable) { out += '</tbody></table></div>'; inTable = false }
    if (/^- /.test(line)) { if (!inList) { out += '<ul>'; inList = true } out += '<li>' + esc(line.slice(2)) + '</li>'; continue }
    if (inList) { out += '</ul>'; inList = false }
    if (/^## /.test(line)) out += "<h3 style='margin-top:14px;font-size:14px'>" + esc(line.slice(3)) + '</h3>'
    else if (/^# /.test(line)) out += "<h2 style='font-size:18px'>" + esc(line.slice(2)) + '</h2>'
    else if (/^---$/.test(line)) out += "<hr style='border:0;border-top:1px solid var(--line);margin:12px 0'>"
    else if (line.trim()) out += "<p style='margin-top:4px'>" + esc(line) + '</p>'
  }
  if (inList) out += '</ul>'
  if (inTable) out += '</tbody></table></div>'
  return out
}

function Sheets({ sheet, zone, counters, leverage, saved, setSheet, setSaved, pro, exportMd, exportJson, printSheet, saveSheet }: {
  sheet: Sheet; zone: Zone; counters: ReturnType<typeof analyzeCounters>; leverage: ReturnType<typeof leverageScore>; saved: Sheet[]; setSheet: (s: Sheet) => void; setSaved: (f: (l: Sheet[]) => Sheet[]) => void; pro: boolean
  exportMd: () => void; exportJson: () => void; printSheet: () => void; saveSheet: () => void
}) {
  const md = prepSheetMarkdown(sheet, zone, counters, pro ? leverage : null)
  return (
    <section className="view" aria-label="Prep sheets">
      <div className="page-head">
        <div><h2>Negotiation Prep Sheets</h2><p>Review the current prep sheet, open saved sheets, and export as Markdown or JSON, or print and save as PDF.</p></div>
        <div className="tools">
          <button type="button" onClick={saveSheet}>Save current</button>
          <button type="button" onClick={exportMd}>Export Markdown</button>
          <button type="button" onClick={exportJson}>Export JSON {!pro && <span className="pro-tag">PRO</span>}</button>
          <button type="button" className="primary" onClick={printSheet}>Printable report / PDF {!pro && <span className="pro-tag">PRO</span>}</button>
        </div>
      </div>
      <div className="cols-side">
        <section className="card">
          <header><h3>Saved prep sheets</h3><span className="muted">{saved.length}{!pro ? ' / ' + FREE_SHEETS + ' free' : ''}</span></header>
          <ul className="list">
            {saved.map((s) => (
              <li key={s.id} style={{ display: 'flex', alignItems: 'stretch' }}>
                <button type="button" className="row" aria-current={s.id === sheet.id} onClick={() => setSheet({ ...s })} style={{ flex: 1 }}><strong>{s.title}</strong><div className="muted small-text">{s.updatedAt.slice(0, 10)} · {s.offers.length} offers</div></button>
                <button type="button" className="small danger" style={{ margin: 8 }} onClick={() => setSaved((l) => l.filter((x) => x.id !== s.id))}>Delete</button>
              </li>
            ))}
            {!saved.length && <li className="empty">No saved prep sheets yet.</li>}
          </ul>
        </section>
        <section className="card"><div className="card-body" dangerouslySetInnerHTML={{ __html: mdToHtml(md) }} /></section>
      </div>
    </section>
  )
}
