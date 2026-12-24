import { describe, expect, it } from 'vitest'
import { buildScript, type ScriptInput } from './builder'

const base: ScriptInput = {
  role: 'salary',
  topic: 'Junior analyst offer',
  yourName: 'Sam Okoye',
  theirName: 'Priya',
  currentOffer: '$68,000',
  target: '$76,000',
  market: 'Listings run $74,000 to $80,000',
  alternative: 'Another process is open',
  trade: 'I can start on the 2nd',
  channel: 'email',
}

describe('script builder', () => {
  it('writes an email with the offer, the ask, the market, and a subject', () => {
    const text = buildScript(base)
    expect(text.startsWith('Subject: Junior analyst offer')).toBe(true)
    expect(text).toContain('Hi Priya,')
    expect(text).toContain('$68,000')
    expect(text).toContain('$76,000')
    expect(text).toContain('Listings run $74,000 to $80,000')
    expect(text).toContain('I can start on the 2nd')
    expect(text).toContain('Another process is open')
    expect(text).toContain('Thank you,\nSam Okoye')
    expect(text).toContain('not financial or legal advice')
  })

  it('writes a spoken script without a subject line', () => {
    const text = buildScript({ ...base, channel: 'spoken' })
    expect(text.includes('Subject:')).toBe(false)
    expect(text).toContain('What would make that possible?')
    expect(text).toContain('$76,000')
  })

  it('omits blank fields instead of printing placeholders', () => {
    const text = buildScript({
      ...base,
      yourName: '   ',
      theirName: '',
      market: '',
      alternative: '',
      trade: '',
      target: '',
      currentOffer: '',
    })
    expect(text).toContain('Hello,')
    expect(text).not.toContain('undefined')
    expect(text).not.toContain('{{')
    expect(text).not.toContain('The fact I can point to')
    expect(text).toContain('Thank you.')
    expect(text).toContain('I would like to land on a number')
  })

  it('changes the frame for a bill, a lease, a car, and a rate', () => {
    expect(buildScript({ ...base, role: 'bill', currentOffer: '$89' })).toContain('bill')
    expect(buildScript({ ...base, role: 'rent', topic: 'Renewal' })).toContain('renew')
    expect(buildScript({ ...base, role: 'car' })).toContain('add-on')
    expect(buildScript({ ...base, role: 'freelance', target: '$80 an hour' })).toContain('rate')
    expect(buildScript({ ...base, role: 'raise' })).toContain('cycle')
  })

  it('truncates a pasted novel and survives an unknown role', () => {
    const long = 'word '.repeat(400)
    const text = buildScript({ ...base, target: long, role: 'nope' as ScriptInput['role'] })
    expect(text.length).toBeLessThan(2500)
    expect(text).toContain('offer')
    expect(() => buildScript({ ...base, channel: 'pager' as ScriptInput['channel'] })).not.toThrow()
  })
})

import { formatNegotiationReport } from '../format'

it('formatNegotiationReport formats debrief and transcript', () => {
  const txt = formatNegotiationReport('Salary Offer', 'Won $8,000', 88, [
    { speaker: 'You', text: 'Based on market benchmarks, I am targeting $128k.' },
    { speaker: 'Counterpart', text: 'We can meet at $125k plus a sign-on bonus.' },
  ])
  expect(txt).toContain('Salary Offer')
  expect(txt).toContain('Score: 88/100')
  expect(txt).toContain('1. [You]')
})
