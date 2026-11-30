# Switchboard IT — Career-to-IT Learning & Game Studio

An interactive prototype built to help career switchers transition from any non-technical background into IT—from foundational hardware and networking concepts to advanced Linux troubleshooting and cloud architecture.

## Managing Content via GitHub

All curriculum content, career mappings, and game levels are separated into strictly typed data files so you can add modules, adjust difficulty, or collaborate via GitHub pull requests without touching UI logic:

- `src/data/careerTracks.ts` — Prior-career bridges (`PRIOR_BACKGROUNDS`), 5 target IT tracks (`CAREER_TRACKS`), and interview drills (`INTERVIEW_DRILLS`).
- `src/data/curriculum.ts` — 4-tier progressive modules (`CURRICULUM_MODULES`) with mental models, command snippets, concept checks, and linked games.
- `src/data/gamesData.ts` — Levels and scenarios for the 4 playable IT games:
  1. **Binary & Logic Circuit** (`LOGIC_GATE_CHALLENGES`)
  2. **Packet Router** (`PACKET_TEMPLATES`)
  3. **Outage Responder** (`OUTAGE_SCENARIOS`)
  4. **Cloud Architect Sprint** (`CLOUD_SCENARIOS`)

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
