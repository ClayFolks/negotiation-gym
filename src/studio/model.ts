// Made by Farbod Yekta.
// Negotiation Gym - Negotiation Prep & Concession Studio: pure calculation logic (no DOM, no React).

export type Side = 'buyer' | 'seller'

export interface ZoneInput {
  /** Role of the user. A buyer pays; a seller receives. */
  role: Side
  /** The user's own reservation point (walk-away value). */
  myReservation: number
  /** The user's estimate of the counterparty's reservation point. */
  theirReservation: number
  myBatna?: number | null
  theirBatna?: number | null
  anchor?: number | null
  target?: number | null
}

export interface ZoneResult {
  exists: boolean
  low: number
  high: number
  width: number
  midpoint: number | null
  buyerReservation: number
  sellerReservation: number
  gap: number
  anchorAssessment: string | null
  targetAssessment: string | null
  notes: string[]
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100
}

/** Compute ZOPA from reservation points. For a buyer, theirReservation is the seller's minimum; for a seller it is the buyer's maximum. */
export function computeZone(input: ZoneInput): ZoneResult {
  const buyerReservation = input.role === 'buyer' ? input.myReservation : input.theirReservation
  const sellerReservation = input.role === 'buyer' ? input.theirReservation : input.myReservation
  const low = sellerReservation
  const high = buyerReservation
  const exists = high >= low
  const width = exists ? high - low : 0
  const gap = exists ? 0 : low - high
  const midpoint = exists ? (low + high) / 2 : null
  const notes: string[] = []
  if (!exists) notes.push('No zone of possible agreement: the gap is ' + round2(gap) + '. Improve your BATNA, add issues, or revisit reservation points.')
  else notes.push('Positive bargaining zone of ' + round2(width) + ', from ' + round2(low) + ' to ' + round2(high) + '.')
  let anchorAssessment: string | null = null
  if (input.anchor != null && Number.isFinite(input.anchor)) {
    const a = input.anchor
    if (input.role === 'buyer') {
      if (a > buyerReservation) anchorAssessment = 'Your opening offer is above your own maximum. Reconsider.'
      else if (exists && a < low) anchorAssessment = 'Aggressive anchor below the estimated counterparty reservation; expect resistance, but it sets a favorable reference point.'
      else if (exists && a <= midpoint!) anchorAssessment = 'Anchor inside the zone on your side of the midpoint: ambitious but credible.'
      else anchorAssessment = 'Anchor concedes much of the zone before the first counteroffer.'
    } else {
      if (a < sellerReservation) anchorAssessment = 'Your opening ask is below your own minimum. Reconsider.'
      else if (exists && a > high) anchorAssessment = 'Aggressive anchor above the estimated counterparty reservation; expect resistance, but it sets a favorable reference point.'
      else if (exists && a >= midpoint!) anchorAssessment = 'Anchor inside the zone on your side of the midpoint: ambitious but credible.'
      else anchorAssessment = 'Anchor concedes much of the zone before the first counteroffer.'
    }
  }
  let targetAssessment: string | null = null
  if (input.target != null && Number.isFinite(input.target)) {
    const t = input.target
    const worse = input.role === 'buyer' ? t > buyerReservation : t < sellerReservation
    if (worse) targetAssessment = 'Target is worse than your reservation point; the target should be on your side of the walk-away value.'
    else if (exists && t >= low && t <= high) targetAssessment = 'Target lies inside the bargaining zone.'
    else targetAssessment = 'Target lies outside the estimated zone; it may require moving the counterparty reservation or adding issues.'
  }
  return { exists, low, high, width, midpoint, buyerReservation, sellerReservation, gap, anchorAssessment, targetAssessment, notes }
}

/** Share of the ZOPA captured by the user at a given price (0..1), or null if no zone. */
export function zoneShare(zone: ZoneResult, price: number, role: Side): number | null {
  if (!zone.exists || zone.width === 0) return null
  const share = role === 'buyer' ? (zone.high - price) / zone.width : (price - zone.low) / zone.width
  return Math.max(0, Math.min(1, share))
}

export interface Offer {
  party: 'me' | 'them'
  amount: number
  note?: string
}

export interface ConcessionRow {
  index: number
  party: 'me' | 'them'
  amount: number
  concession: number | null
  concessionPct: number | null
  note?: string
}

/** Concession tracking per party. A buyer concedes by raising; a seller concedes by lowering. */
export function concessionTable(offers: Offer[], role: Side): ConcessionRow[] {
  const prev: Record<string, number | undefined> = {}
  return offers.map((o, index) => {
    const p = prev[o.party]
    let concession: number | null = null
    let concessionPct: number | null = null
    if (p !== undefined) {
      const movesUp = (o.party === 'me' && role === 'buyer') || (o.party === 'them' && role === 'seller')
      concession = round2(movesUp ? o.amount - p : p - o.amount)
      concessionPct = p !== 0 ? round2((concession / Math.abs(p)) * 100) : null
    }
    prev[o.party] = o.amount
    return { index, party: o.party, amount: o.amount, concession, concessionPct, note: o.note }
  })
}

export interface CounterAnalysis {
  lastMine: number | null
  lastTheirs: number | null
  spread: number | null
  myTotalConcession: number
  theirTotalConcession: number
  concessionRatio: number | null
  suggestedCounter: number | null
  pattern: string
  assessment: string[]
}

/** Analyze the offer sequence and suggest a counteroffer using diminishing concessions. */
export function analyzeCounters(offers: Offer[], role: Side, reservation: number, target?: number | null): CounterAnalysis {
  const rows = concessionTable(offers, role)
  const mine = rows.filter((r) => r.party === 'me')
  const theirs = rows.filter((r) => r.party === 'them')
  const lastMine = mine.length ? mine[mine.length - 1].amount : null
  const lastTheirs = theirs.length ? theirs[theirs.length - 1].amount : null
  const spread = lastMine !== null && lastTheirs !== null ? round2(Math.abs(lastTheirs - lastMine)) : null
  const sum = (rs: ConcessionRow[]) => round2(rs.reduce((s, r) => s + Math.max(0, r.concession ?? 0), 0))
  const myTotalConcession = sum(mine)
  const theirTotalConcession = sum(theirs)
  const concessionRatio = myTotalConcession > 0 ? round2(theirTotalConcession / myTotalConcession) : null
  const assessment: string[] = []
  let pattern = 'Not enough offers'
  const theirConcessions = theirs.map((r) => r.concession).filter((c): c is number => c !== null)
  if (theirConcessions.length >= 2) {
    const a = theirConcessions[theirConcessions.length - 2]
    const b = theirConcessions[theirConcessions.length - 1]
    if (b <= 0) pattern = 'Counterparty holding firm'
    else if (b < a * 0.75) pattern = 'Diminishing concessions: counterparty may be nearing its limit'
    else if (b > a * 1.25) pattern = 'Increasing concessions: counterparty may have more room'
    else pattern = 'Steady concessions'
  } else if (theirConcessions.length === 1) pattern = 'One counterparty concession recorded'

  let suggestedCounter: number | null = null
  if (lastTheirs !== null) {
    const lastMyConcession = mine.length ? mine[mine.length - 1].concession : null
    const base = lastMyConcession && lastMyConcession > 0 ? lastMyConcession : spread !== null ? spread * 0.3 : Math.abs(reservation) * 0.03
    const step = Math.max(0, base * 0.6)
    if (lastMine === null) {
      suggestedCounter = target != null ? target : role === 'buyer' ? lastTheirs * 0.85 : lastTheirs * 1.15
    } else {
      suggestedCounter = role === 'buyer' ? Math.min(lastMine + step, lastTheirs) : Math.max(lastMine - step, lastTheirs)
    }
    suggestedCounter = role === 'buyer' ? Math.min(suggestedCounter, reservation) : Math.max(suggestedCounter, reservation)
    suggestedCounter = round2(suggestedCounter)
  }
  if (concessionRatio !== null) {
    if (concessionRatio < 0.8) assessment.push('You have conceded more than the counterparty. Slow down and ask for reciprocity.')
    else if (concessionRatio > 1.25) assessment.push('The counterparty has conceded more than you. Keep asking for justified movement.')
    else assessment.push('Concessions are roughly balanced.')
  }
  if (lastTheirs !== null) {
    const within = role === 'buyer' ? lastTheirs <= reservation : lastTheirs >= reservation
    assessment.push(within ? "The counterparty's last offer is within your reservation point." : "The counterparty's last offer is still beyond your reservation point.")
  }
  return { lastMine, lastTheirs, spread, myTotalConcession, theirTotalConcession, concessionRatio, suggestedCounter, pattern, assessment }
}

export interface LeverageInput {
  myBatnaStrength: number
  theirBatnaStrength: number
  myTimePressure: number
  theirTimePressure: number
  myNeed: number
  theirNeed: number
  competition: number
}

/** Leverage score from -100 (counterparty stronger) to +100 (you stronger). */
export function leverageScore(i: LeverageInput): { score: number; label: string; factors: { factor: string; value: number }[] } {
  const clamp = (n: number) => Math.max(1, Math.min(5, Number(n) || 3))
  const factors = [
    { factor: 'BATNA strength', value: (clamp(i.myBatnaStrength) - clamp(i.theirBatnaStrength)) * 10 },
    { factor: 'Time pressure', value: (clamp(i.theirTimePressure) - clamp(i.myTimePressure)) * 6 },
    { factor: 'Dependence on the deal', value: (clamp(i.theirNeed) - clamp(i.myNeed)) * 6 },
    { factor: 'Alternatives / competition', value: (clamp(i.competition) - 3) * 4 },
  ]
  const score = Math.max(-100, Math.min(100, Math.round(factors.reduce((s, f) => s + f.value, 0) * (100 / 92))))
  const label = score >= 35 ? 'Strong leverage' : score >= 10 ? 'Moderate leverage' : score > -10 ? 'Balanced' : score > -35 ? 'Moderate disadvantage' : 'Significant disadvantage'
  return { score, label, factors }
}

export interface PrepSheet {
  title: string
  scenario: string
  role: Side
  currency: string
  unit: string
  myReservation: number
  theirReservation: number
  myBatna: string
  theirBatna: string
  target: number | null
  anchor: number | null
  interests: string
  issues: string
  offers: Offer[]
  objections: string[]
  notes: string
}

export function formatMoney(n: number | null | undefined, currency = '$'): string {
  if (n == null || !Number.isFinite(n)) return '—'
  const abs = Math.abs(n)
  const s = abs >= 1000 ? abs.toLocaleString('en-US', { maximumFractionDigits: 0 }) : abs.toLocaleString('en-US', { maximumFractionDigits: 2 })
  return (n < 0 ? '-' : '') + currency + s
}

export function prepSheetMarkdown(p: PrepSheet, zone: ZoneResult, counters: CounterAnalysis, leverage?: { score: number; label: string } | null): string {
  const f = (n: number | null | undefined) => formatMoney(n, p.currency) + (p.unit ? ' ' + p.unit : '')
  const L: string[] = []
  L.push('# Negotiation Prep Sheet: ' + (p.title || 'Untitled negotiation'))
  L.push('')
  L.push('- Scenario: ' + p.scenario)
  L.push('- Your role: ' + (p.role === 'buyer' ? 'Buyer / payer' : 'Seller / receiver'))
  L.push('')
  L.push('## Positions')
  L.push('')
  L.push('| Item | Value |')
  L.push('| --- | --- |')
  L.push('| Your BATNA | ' + (p.myBatna || '—') + ' |')
  L.push('| Your reservation point | ' + f(p.myReservation) + ' |')
  L.push('| Estimated counterparty reservation point | ' + f(p.theirReservation) + ' |')
  L.push('| Counterparty BATNA (estimate) | ' + (p.theirBatna || '—') + ' |')
  L.push('| Target | ' + f(p.target) + ' |')
  L.push('| Planned anchor | ' + f(p.anchor) + ' |')
  L.push('')
  L.push('## Bargaining zone (ZOPA)')
  L.push('')
  if (zone.exists) L.push('- Zone: ' + f(zone.low) + ' to ' + f(zone.high) + ' (width ' + f(zone.width) + ', midpoint ' + f(zone.midpoint) + ')')
  else L.push('- No positive zone. Gap: ' + f(zone.gap))
  if (zone.anchorAssessment) L.push('- Anchor: ' + zone.anchorAssessment)
  if (zone.targetAssessment) L.push('- Target: ' + zone.targetAssessment)
  if (leverage) L.push('- Leverage: ' + leverage.label + ' (' + (leverage.score > 0 ? '+' : '') + leverage.score + ')')
  L.push('')
  if (p.interests) { L.push('## Interests'); L.push(''); L.push(p.interests); L.push('') }
  if (p.issues) { L.push('## Issues and tradable variables'); L.push(''); L.push(p.issues); L.push('') }
  if (p.offers.length) {
    L.push('## Offer and concession log')
    L.push('')
    L.push('| # | Party | Offer | Concession |')
    L.push('| --- | --- | --- | --- |')
    for (const r of concessionTable(p.offers, p.role)) L.push('| ' + (r.index + 1) + ' | ' + (r.party === 'me' ? 'You' : 'Counterparty') + ' | ' + f(r.amount) + ' | ' + (r.concession === null ? '—' : f(r.concession)) + ' |')
    L.push('')
    L.push('- Pattern: ' + counters.pattern)
    if (counters.suggestedCounter !== null) L.push('- Suggested next counteroffer: ' + f(counters.suggestedCounter))
    for (const a of counters.assessment) L.push('- ' + a)
    L.push('')
  }
  if (p.objections.length) { L.push('## Prepared objection responses'); L.push(''); for (const o of p.objections) L.push('- ' + o); L.push('') }
  if (p.notes) { L.push('## Notes'); L.push(''); L.push(p.notes); L.push('') }
  L.push('---')
  L.push('Generated with Negotiation Gym. Copyright (c) 2026 ClayFolks. Preparation aid only.')
  return L.join('\n')
}

export function prepSheetJSON(p: PrepSheet, zone: ZoneResult, counters: CounterAnalysis): string {
  return JSON.stringify({ type: 'negotiation-gym-prep-sheet', version: 2, exportedAt: new Date().toISOString(), sheet: p, zone, counters }, null, 2)
}

export function fileSlug(title: string, ext: string): string {
  const base = String(title || 'negotiation-prep').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'negotiation-prep'
  return base + '.' + ext
}
