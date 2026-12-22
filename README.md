# MyGreenPath: Green Card Planner

See every route to a green card — and every deadline on the way.

Web-first green-card navigation, planning, checklist, and deadline app for international students and other applicants. Built with **Next.js** + **React**, deployable free on **Vercel**, and ready for **Capacitor** (iOS / Android).

**Live:** [https://mygreenpath.app](https://mygreenpath.app)

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> Educational planning tool — not legal advice. Confirm deadlines and forms on official USCIS / State Department / DOL sources before filing.

## Features

- Nine major green-card route maps with states, clocks, and paperwork
- Student-lane checklist with session progress
- All-paths map + side-by-side route comparison
- Hard-deadline center with official source links
- Route finder quiz (starting point for research, not an eligibility ruling)
- Adaptive layout for desktop, tablet, and phone (Capacitor-friendly safe areas)
- Optional top AdSense banner slot

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel (free)

```bash
npx vercel
```

Or import this repo in the Vercel dashboard. Build command: `next build` (static export to `out/`).

## Capacitor (iOS / Android)

```bash
npm run cap:sync
npx cap add ios      # once — macOS + Xcode
npx cap add android # once — Android Studio
npm run cap:icons    # generate iOS/Android icons from resources/icon.png
npm run cap:ios
# or
npm run cap:android
```

The same mark is the website favicon (`src/app/icon.png`, `public/icon.svg`) and the mobile home-screen icon (`resources/icon.png`, 1024×1024).

## Top ads (AdSense)

Add **`mygreenpath.app`** under AdSense → **Sites** (not the `*.vercel.app` URL). Copy `.env.example` → `.env.local` and set:

```bash
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_ADSENSE_SLOT_TOP=xxxxxxxxxx
```

Also set the same vars in Vercel → Project → Environment Variables, then redeploy. Without them, a labeled placeholder keeps the layout stable. For native store builds, prefer AdMob via a Capacitor plugin.

## Project layout

| Path | Purpose |
|------|---------|
| `src/app` | Next.js App Router entry + global styles |
| `resources/` | Capacitor source icon (1024×1024) |
| `src/components` | UI (tabs, explorer, finder, deadlines, ads) |
| `src/data` | Route graph, clocks, finder questions |
| `prototype/` | Original single-file HTML prototype |
| `BUILD_SPEC.md` | Production product / build specification |
| `LICENSE` | MIT License |
| `.env.example` | AdSense env var template |

## Notes

- Checklist progress is in-session only (resets on reload).
- Immigration content should be re-verified against official sources before public launch.
- This is general information and planning — not legal advice and not an eligibility determination.

## License

MIT © 2026 Aaron Lam. See [LICENSE](LICENSE).
