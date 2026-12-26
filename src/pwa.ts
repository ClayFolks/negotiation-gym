import type { ManifestOptions } from 'vite-plugin-pwa'

export const pwaManifest: Partial<ManifestOptions> = {
  name: 'Negotiation Gym',
  short_name: 'NegGym',
  description:
    'Negotiation Prep & Concession Studio: BATNA, reservation point, anchor and ZOPA calculator, concession tracking, counteroffer analysis, objection playbook and prep sheets. Made by Farbod Yekta.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#0f141b',
  theme_color: '#0f141b',
  lang: 'en',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
