import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { pwaManifest } from './pwa'

describe('manifest credit', () => {
  it('keeps the maker credit in the PWA manifest description', () => {
    expect(pwaManifest.description).toContain('Made by Farbod Yekta.')
    const source = readFileSync(new URL('./pwa.ts', import.meta.url), 'utf8')
    expect(source).toContain('Made by Farbod Yekta.')
    const vite = readFileSync(new URL('../vite.config.ts', import.meta.url), 'utf8')
    expect(vite).toContain('manifest: pwaManifest')
  })
})
