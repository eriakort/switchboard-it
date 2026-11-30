# Switchboard IT — Career-to-IT Learning & Game Studio

An interactive prototype built to help career switchers transition from any non-technical background into IT—starting from Day 1 absolute beginner orientation through Tier 4 cloud architecture and incident response.

## Managing Content via GitHub

All curriculum content, career mappings, and game levels are separated into strictly typed data files so you can add modules, adjust difficulty, or collaborate via GitHub pull requests without touching UI logic:

- `src/data/careerTracks.ts` — Prior-career bridges (`PRIOR_BACKGROUNDS`), 5 target IT tracks (`CAREER_TRACKS`), interview drills (`INTERVIEW_DRILLS`), and recommended certifications with official links (`CERT`). **When you edit certifications, re-check each issuer's page and update `CERTIFICATIONS_CHECKED_ON`**; exams get renamed and retired. Study-time estimates (`studyEstimate`) are our rough guesses and must stay labelled as estimates.
- `src/data/portfolioProjects.ts` — Portfolio projects (`CAPSTONE_PROJECTS`), three per track: starter → core → stretch. Each milestone names the evidence the learner ends up with and the roadmap modules (`moduleIds`) that teach it. Résumé lines are templates with `[placeholders]`.
- `src/data/realLabs.ts` — "Now do it for real" labs (`REAL_LABS`), one per game: steps with real commands, safety notes, a self-check list and portfolio evidence. Keep commands limited to the learner's own machines.
- `src/data/curriculum.ts` — Day 1 Orientation (Tier 0) through Tier 4 Mastery (`CURRICULUM_MODULES`) with mental models, animated illustration bindings (`illustrationId`), command snippets, concept checks, and linked games.
- `src/data/gamesData.ts` — Levels and scenarios for the playable IT games:
  0. **PC & Request Builder** (Day 1 Beginner Hardware & Click Flow)
  1. **Binary & Logic Circuit** (`LOGIC_GATE_CHALLENGES`)
  2. **Packet Router** (`PACKET_TEMPLATES`)
  3. **Query & Merge Lab** (SQL Incident Filtering & Git Pull Request Flow)
  4. **Outage Responder** (`OUTAGE_SCENARIOS`)
  5. **Cloud Architect Sprint** (`CLOUD_SCENARIOS`)

## Local Development

```bash
npm install
npm run dev
```

## Testing

```bash
npm test            # run all tests once
npm run test:watch  # re-run on save
npm run check       # type-check + tests + build (same as CI)
```

- `src/data/data.test.ts` — content integrity: unique ids, valid cross-references (tracks, games, lessons, projects), quiz answers pointing at real options, Outage quick-commands that actually respond, SQL answers matching the rows the prompt promises, https links for every certification, no known-retired certifications, a starter/core/stretch project per track, a lab for every game, and every track lesson used by at least one portfolio milestone.
- `src/utils/gameLogic.test.ts` — every Logic Circuit and Cloud Architect level is winnable (brute-forces every possible stack) and isn't already won at the start.
- `src/components/games/games.test.tsx` — full playthroughs of the games plus regression tests for scoring bugs.
- `src/App.test.tsx` — every page and game opens without errors, including with corrupted saved progress.

If you edit `src/data/`, run `npm test`: a typo'd id or an unwinnable level will fail with a message naming the item.

GitHub Actions (`.github/workflows/ci.yml`) runs install, type-check, tests and build on every push to `main` and every pull request.

## Build

```bash
npm run build
```

## Deploying (GitHub Pages)

`.github/workflows/deploy-pages.yml` tests, builds and publishes `dist/` to GitHub Pages on every push to `main`. In the repository's **Settings → Pages**, the source must be **GitHub Actions**.

Pages serves the app from `/<repo-name>/`, so the workflow builds with `BASE_PATH` set to that path. To preview the same build locally:

```bash
BASE_PATH=/switchboard-it/ npm run build
```
