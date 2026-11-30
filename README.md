# Switchboard IT — Career-to-IT Learning & Game Studio

An interactive prototype built to help career switchers transition from any non-technical background into IT—starting from Day 1 absolute beginner orientation through Tier 4 cloud architecture and incident response.

## Managing Content via GitHub

All curriculum content, career mappings, and game levels are separated into strictly typed data files so you can add modules, adjust difficulty, or collaborate via GitHub pull requests without touching UI logic:

- `src/data/careerTracks.ts` — Prior-career bridges (`PRIOR_BACKGROUNDS`), 5 target IT tracks (`CAREER_TRACKS`), and interview drills (`INTERVIEW_DRILLS`).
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

- `src/data/data.test.ts` — content integrity: unique ids, valid cross-references (tracks, games), quiz answers pointing at real options, Outage quick-commands that actually respond, SQL answers matching the rows the prompt promises.
- `src/utils/gameLogic.test.ts` — every Logic Circuit and Cloud Architect level is winnable (brute-forces every possible stack) and isn't already won at the start.
- `src/components/games/games.test.tsx` — full playthroughs of the games plus regression tests for scoring bugs.
- `src/App.test.tsx` — every page and game opens without errors, including with corrupted saved progress.

If you edit `src/data/`, run `npm test`: a typo'd id or an unwinnable level will fail with a message naming the item.

GitHub Actions (`.github/workflows/ci.yml`) runs install, type-check, tests and build on every push to `main` and every pull request.

## Build

```bash
npm run build
```
