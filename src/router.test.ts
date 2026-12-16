import { describe, expect, it } from 'vitest'
import { formatMoney, transcriptScript } from './format'
import { href, parseHash } from './router'
import { shareCaption } from './share'

describe('routing and share copy', () => {
  it('reads hashes for play, tactics, and a script role', () => {
    expect(parseHash('')).toEqual({ name: 'home' })
    expect(parseHash('#/play/salary').name).toBe('play')
    expect(parseHash('#/tactics/anchoring')).toEqual({ name: 'tactic', id: 'anchoring' })
    expect(parseHash('#/script?role=bill')).toEqual({ name: 'script', role: 'bill' })
    expect(parseHash('#/script?role=nope')).toEqual({ name: 'script' })
    expect(parseHash('#/nope')).toEqual({ name: 'home' })
    expect(href({ name: 'script', role: 'rent' })).toBe('#/script?role=rent')
  })

  it('formats money, a reusable script, and a share card', () => {
    expect(formatMoney(68000)).toBe('$68,000')
    expect(formatMoney(0)).toBe('$0')
    expect(formatMoney(-12)).toBe('-$12')
    expect(transcriptScript(['  A  ', '', 'B'])).toBe('A\n\nB')
    const card = shareCaption({
      scenarioTitle: 'The offer call',
      grade: 'A',
      moneyLine: 'Won $8,000 more base salary per year',
      endingTitle: 'Signed at the top',
    })
    expect(card.grade).toBe('A')
    expect(card.title).toBe('The offer call')
    expect(card.moneyLine).toContain('$8,000')
    expect(card.footer).toContain('Educational')
  })
})
