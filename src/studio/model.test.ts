import { describe, expect, it } from 'vitest'
import { analyzeCounters, computeZone, concessionTable, fileSlug, leverageScore, prepSheetJSON, prepSheetMarkdown, zoneShare, type PrepSheet } from './model'
import { OBJECTIONS, SCENARIOS } from './content'

describe('ZOPA calculator', () => {
  it('finds a positive zone for a buyer', () => {
    const z = computeZone({ role: 'buyer', myReservation: 210000, theirReservation: 168000, anchor: 160000, target: 175000 })
    expect(z.exists).toBe(true)
    expect(z.low).toBe(168000)
    expect(z.high).toBe(210000)
    expect(z.width).toBe(42000)
    expect(z.midpoint).toBe(189000)
    expect(z.anchorAssessment).toMatch(/Aggressive/)
    expect(z.targetAssessment).toMatch(/inside/)
  })
  it('handles seller roles and negative zones', () => {
    const z = computeZone({ role: 'seller', myReservation: 118000, theirReservation: 138000 })
    expect(z.exists).toBe(true)
    expect(z.low).toBe(118000)
    const n = computeZone({ role: 'seller', myReservation: 150000, theirReservation: 130000 })
    expect(n.exists).toBe(false)
    expect(n.gap).toBe(20000)
  })
  it('computes the share of the zone captured', () => {
    const z = computeZone({ role: 'buyer', myReservation: 100, theirReservation: 50 })
    expect(zoneShare(z, 60, 'buyer')).toBeCloseTo(0.8)
    expect(zoneShare(z, 60, 'seller')).toBeCloseTo(0.2)
  })
})

describe('concessions and counteroffers', () => {
  const offers = SCENARIOS[0].offers
  it('tracks concessions per party for a seller', () => {
    const rows = concessionTable(offers, 'seller')
    expect(rows[0].concession).toBeNull()
    expect(rows[2].party).toBe('them')
    expect(rows[2].concession).toBe(6000)
    expect(rows[3].concession).toBe(4000)
    expect(rows[4].concession).toBe(3000)
  })
  it('suggests a counteroffer within the reservation point', () => {
    const a = analyzeCounters(offers, 'seller', 118000, 134000)
    expect(a.lastMine).toBe(135000)
    expect(a.lastTheirs).toBe(130000)
    expect(a.spread).toBe(5000)
    expect(a.suggestedCounter).not.toBeNull()
    expect(a.suggestedCounter!).toBeGreaterThanOrEqual(130000)
    expect(a.pattern).toMatch(/Diminishing|Steady/)
  })
  it('scores leverage', () => {
    const strong = leverageScore({ myBatnaStrength: 5, theirBatnaStrength: 1, myTimePressure: 1, theirTimePressure: 5, myNeed: 1, theirNeed: 5, competition: 5 })
    expect(strong.score).toBe(100)
    const weak = leverageScore({ myBatnaStrength: 1, theirBatnaStrength: 5, myTimePressure: 5, theirTimePressure: 1, myNeed: 5, theirNeed: 1, competition: 1 })
    expect(weak.score).toBe(-100)
    expect(leverageScore({ myBatnaStrength: 3, theirBatnaStrength: 3, myTimePressure: 3, theirTimePressure: 3, myNeed: 3, theirNeed: 3, competition: 3 }).label).toBe('Balanced')
  })
})

describe('content and exports', () => {
  it('has the five required scenarios and a playbook', () => {
    expect(SCENARIOS.map((s) => s.id)).toEqual(['salary', 'saas', 'vendor', 'realestate', 'freelance'])
    expect(OBJECTIONS.length).toBeGreaterThanOrEqual(12)
  })
  it('exports a prep sheet as Markdown and JSON', () => {
    const p = SCENARIOS[1]
    const sheet: PrepSheet = { title: p.name, scenario: p.name, role: p.role, currency: '$', unit: p.unit, myReservation: p.myReservation, theirReservation: p.theirReservation, myBatna: p.myBatna, theirBatna: p.theirBatna, target: p.target, anchor: p.anchor, interests: p.interests, issues: p.issues, offers: p.offers, objections: ['Prepared'], notes: '' }
    const z = computeZone({ role: p.role, myReservation: p.myReservation, theirReservation: p.theirReservation, anchor: p.anchor, target: p.target })
    const c = analyzeCounters(p.offers, p.role, p.myReservation, p.target)
    const md = prepSheetMarkdown(sheet, z, c, { score: 12, label: 'Moderate leverage' })
    expect(md).toContain('# Negotiation Prep Sheet: SaaS enterprise renewal')
    expect(md).toContain('| # | Party | Offer | Concession |')
    expect(md).toContain('Copyright (c) 2026 ClayFolks')
    expect(JSON.parse(prepSheetJSON(sheet, z, c)).sheet.title).toBe(p.name)
    expect(fileSlug('SaaS enterprise renewal', 'md')).toBe('saas-enterprise-renewal.md')
  })
})
