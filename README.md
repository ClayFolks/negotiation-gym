# Negotiation Gym

A flight simulator for money conversations. Practice a salary offer, a raise, a bill, a rent renewal, a used-car desk, or a freelance rate. You pick the lines, a scripted counterpart answers, and you leave with a grade and words you can reuse.

**Live demo:** [clayfolks.github.io/negotiation-gym](https://clayfolks.github.io/negotiation-gym/)

Everything runs in the browser. No account, no analytics, no AI API, no backend. Progress stays in local storage on your device.

The people, companies, and dollar figures are fictional. This is educational practice, not financial, legal, tax, or career advice.

## Free vs. Pro

The web app is free for its core features (about 27% of the features). A one-time license key unlocks the rest.

**Free for everyone:**

- 2 of 6 rooms: first job offer and asking for a raise
- Basic results (money won and letter grade)
- 4 of 14 tactic cards
- Local progress basics

**Pro unlocks:**

- 4 rooms: phone/internet bill, rent renewal, used-car add-ons, freelance rate
- Full results: money left on the table, tactics used, lines said ready to copy
- Remaining 10 tactic cards
- Script builder (email / spoken script)
- Badges, best score per room, share-card PNG

- [$4.99 App Pro License](https://payhip.com/b/eBazN)
- [$19.99 ClayFolks All-Access Pass (All 12 Apps)](https://payhip.com/b/DQT94)

To activate, click **Unlock Pro** in the app and paste the license key from your Payhip download PDF.
The key is checked on your device, and Pro stays unlocked in that browser until you click **Clear / Lock**.

## Screenshots

![Home, with six practice rooms](docs/screenshots/home.png)

![A branching conversation, with a coaching note](docs/screenshots/dialogue.png)

![Result: grade, dollars, and the tactics you used](docs/screenshots/results.png)

![Tactic library](docs/screenshots/tactics.png)

![Script builder](docs/screenshots/script.png)

![Local progress: XP, streaks, and badges](docs/screenshots/progress.png)

![Dark mode](docs/screenshots/dark.png)

![Desktop layout](docs/screenshots/desktop.png)

## Features

- **Scenario engine.** Branching dialogues live in data, not in the UI. Each step has the counterpart's line, two to four choices, effects on hidden meters (dollars, rapport, nerve), and a coaching note. Every path ends. There are no dead ends.
- **Six rooms, six endings each.** First job offer, asking for a raise, lowering a phone or internet bill, a rent renewal, used-car add-ons, and a freelance rate.
- **Results.** Money won, money left on the table against the strongest line in that room, a letter grade, the tactics you used (with a one-line explanation), and the lines you said, ready to copy.
- **Tactic library.** Fourteen cards: anchoring, silence, BATNA, bundling, asking for time, mirroring, labeling, calibrated questions, market data, the flinch, if-then trades, walking away, summarizing to close, and why not to split the difference. Each card has when to use it, example phrasing, and a common mistake.
- **Script builder.** A short form (situation, their number, your number, a fact, your alternative, something you can trade) turns into an email or a spoken script you can edit and copy.
- **Progress.** XP, levels, streaks, badges, and a best score per room, stored locally. A result can be saved as a share-card PNG.
- **PWA.** Installable, works offline after the first load, relative asset paths for GitHub Pages. Dark mode, mobile-first layout, keyboard choices (1–4), and visible focus.

## Tech

React, TypeScript, Vite, Tailwind CSS, Vitest. The service worker is generated with `vite-plugin-pwa`. Vite `base` is `./`, so the manifest, icons, and service worker use relative paths and the same build works at a project-pages URL.

## Run locally

```bash
npm ci
npm test
npm run dev
```

Production build and preview:

```bash
npm run build
npm run preview
```

Node 20 or newer.

## Tests

`npm test` covers the dialogue engine (traversal, meter clamps, endings), every scenario (reachable nodes, no cycles, no dead ends, deal amounts match the path), scoring bands, the script builder, progress (XP, streaks, badges), routing, and the PWA manifest.

## Deploy

`.github/workflows/pages.yml` installs, tests, builds, uploads `dist`, and deploys with GitHub Pages. In the repository settings, set Pages to deploy from GitHub Actions. The site is served from `/negotiation-gym/`.

## Privacy

No network calls after the app is loaded. Scores, streaks, and drafts never leave the device. There are no trackers.

## Built with AI assistance

The scenarios, scoring, and interface were drafted with AI assistance and then checked with the unit tests and a browser pass. The running app does not call an AI API.

## License

MIT. Copyright (c) 2026 ClayFolks. See [LICENSE](LICENSE).
