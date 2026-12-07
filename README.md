# Shaun J Barreto — Portfolio

An app-like developer portfolio built around a terminal-inspired shell: a fixed
header and dock, a folder-style home dashboard, route-level page transitions, and
a persistent monochrome visual system: phosphor green in dark mode, and neutral
greys with a light-orange accent for tags, markers, cursors, numbers, the
contribution calendar, and a small set of key controls in light mode. Brand
imagery keeps its colour. Page titles and the header wordmark share a JetBrains
Mono terminal treatment.

Live: [portfolio-seven-omega-20.vercel.app](https://portfolio-seven-omega-20.vercel.app/)

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Motion
- Vitest + Testing Library
- Lucide icons

## What's inside

- **Home** — a 30×15 dashboard with five launcher cards, a canvas Chopper
  mini-game, live GitHub activity, and a compact music player. Audio is local,
  never autoplays, keeps its own volume and mute controls, and keeps playing
  across routes. A header control takes over on every page except Home.
- **Chopper** — an endless side-scroller with progressive waves, drifting
  pylons, data cores, shields, combo multipliers, near-miss bonuses, pause,
  optional synthesized sound, and a persisted best score. Controls: Space, ↑,
  or tap to climb; P pauses; M toggles game sound.
- **GitHub activity** — a static snapshot of public contributions and curated
  repositories. No token is exposed in the client and there is no runtime API
  call.
- **About** — a bento "Profile OS" layout with availability, local time, focus
  areas, a toolbox, and compact hobby picks.
- **Projects** — a dossier index with status, role, timeline, outcome metrics,
  stack chips, a preview carousel, and links to each full case study at
  `/projects/:slug`.
- **Education** — an academic ledger plus a credential register with course
  descriptions, issuers, and the skills each course covered.
- **Skills** — an interactive constellation plus evidence-first cards. Statuses
  are `core`, `comfortable`, or `exploring`; there are deliberately no
  percentages.
- **Command palette** — press `⌘K` / `Ctrl+K` or use the header search button
  to jump between pages, projects, and actions.
- **Boot screen** — a one-per-session terminal boot sequence with process lines,
  a progress bar, and a skip control. It follows the active theme, uses the
  existing green/orange accents, and is bypassed under reduced motion.
- **Visitor counter** — a centered footer readout of site visits, counted once
  per browser session. It hides itself if the counter service is unreachable.
- **Theme** — dark/light mode with system-preference fallback, persisted in
  `localStorage`.
- **Interface sound** — a soft Web Audio tick on buttons and links, with a
  global mute in the header that persists across visits.
- **Matrix hover** — a pointer-reactive glyph field on cards and launcher tiles.
  The five home links use an extra-dense Evervault-style preset; project cards
  and content surfaces step down from there. It is colored by the active theme,
  boosted in light mode, and disabled under reduced motion.
- **Case studies** — metrics, constraints, phased approach, decision
  trade-offs, architecture, challenges, results, and reflection for every
  project.
- **SEO** — per-route titles, descriptions, canonical URLs, Open Graph/Twitter
  metadata, `Person` JSON-LD, `robots.txt`, and `sitemap.xml`.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev          # start the Vite dev server
npm run build        # type-check and build for production
npm run preview      # preview the production build
npm test             # run the Vitest suite
npm run lint         # run ESLint
npm run sync:github  # refresh the static GitHub snapshot
```

## GitHub snapshot

The homepage reads `src/Data/github.json`. It is refreshed by
`scripts/sync-github.mjs`, which pulls the public profile, repositories, and
contribution calendars from the GitHub REST API and a public contribution
calendar API.

The panel also refreshes the public contribution calendar in the browser when it
loads, using the committed snapshot as an instant fallback. Only public
contributions are available to the calendar API; private work still counts on
GitHub's own profile but not in this chart.

The workflow in `.github/workflows/sync-github.yml` runs daily and commits the
updated snapshot. To refresh it locally:

```bash
npm run sync:github
```

Set `GITHUB_TOKEN` in the environment to raise the REST API rate limit. The
token is only used by the sync script, never by the browser bundle.

## Project structure

```text
scripts/                  GitHub snapshot sync
src/components/           Pages and shared UI
src/components/sub-components/
                          GitHub panel, heatmap, constellation, palette, game
src/Data/                 Content, icons, GitHub snapshot and config
src/styles/               Page and component styles
src/types/                Shared TypeScript types
public/                   Favicon, OG image, resume, robots and sitemap
```

## Notes

- `src/Data/githubFallback.ts` keeps the GitHub panel renderable if the snapshot
  is missing or invalid.
- The case-study route, command palette, and route metadata are all added
  through `src/Routes.tsx` and `src/Layout.tsx`.
- Reduced-motion preferences are respected by the page transitions and global
  animation rules.
