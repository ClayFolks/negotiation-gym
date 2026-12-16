import type { ManifestOptions } from 'vite-plugin-pwa'

export const pwaManifest: Partial<ManifestOptions> = {
  name: 'Negotiation Gym',
  short_name: 'NegGym',
  description:
    'An offline flight simulator for salary, rent, bill, and rate conversations. Made by Farbod Yekta.',
  start_url: './',
  scope: './',
  display: 'standalone',
  background_color: '#f3eee4',
  theme_color: '#143f34',
  lang: 'en',
  icons: [
    { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}
