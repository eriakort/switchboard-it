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

## Build

```bash
npm run build
```
