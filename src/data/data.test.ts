/**
 * Content integrity checks. These catch the mistakes that are easy to make
 * when editing src/data by hand or in a pull request: duplicate ids, broken
 * cross-references, quiz answers that point at a missing option, levels that
 * can't be finished, and so on.
 */
import {describe, expect, it} from 'vitest';
import {CURRICULUM_MODULES} from './curriculum';
import {
  CAPSTONE_PROJECTS,
  CAREER_TRACKS,
  INTERVIEW_DRILLS,
  PRIOR_BACKGROUNDS,
} from './careerTracks';
import {
  CLOUD_SCENARIOS,
  LOGIC_GATE_CHALLENGES,
  OUTAGE_SCENARIOS,
  PACKET_TEMPLATES,
} from './gamesData';
import {DEFAULT_PROGRESS} from '../utils/storage';
import {
  GIT_RESCUE_STEPS,
  SAMPLE_TABLE,
  SQL_CHALLENGES,
} from '../components/games/QueryMergeGame';
import {CLICK_SEQUENCE, HARDWARE_SLOTS} from '../components/games/DayOneBuilderGame';
import {BYTE_ROUNDS} from '../components/games/BinaryCircuitGame';
import {GameId, TrackId} from '../types';

const GAME_IDS = Object.keys(DEFAULT_PROGRESS.highScores) as GameId[];
const TRACK_IDS = Object.keys(CAREER_TRACKS) as TrackId[];

function expectUniqueIds(items: {id: string}[]) {
  const ids = items.map((i) => i.id);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  expect(dupes, `duplicate ids: ${dupes.join(', ')}`).toEqual([]);
}

function expectNonEmpty(value: unknown, where: string) {
  expect(typeof value === 'string' && value.trim().length > 0, `${where} is empty`).toBe(true);
}

describe('unique ids', () => {
  it.each([
    ['CURRICULUM_MODULES', CURRICULUM_MODULES],
    ['PRIOR_BACKGROUNDS', PRIOR_BACKGROUNDS],
    ['INTERVIEW_DRILLS', INTERVIEW_DRILLS],
    ['CAPSTONE_PROJECTS', CAPSTONE_PROJECTS],
    ['LOGIC_GATE_CHALLENGES', LOGIC_GATE_CHALLENGES],
    ['PACKET_TEMPLATES', PACKET_TEMPLATES],
    ['OUTAGE_SCENARIOS', OUTAGE_SCENARIOS],
    ['CLOUD_SCENARIOS', CLOUD_SCENARIOS],
    ['SQL_CHALLENGES', SQL_CHALLENGES],
    ['GIT_RESCUE_STEPS', GIT_RESCUE_STEPS],
    ['HARDWARE_SLOTS', HARDWARE_SLOTS],
    ['CLICK_SEQUENCE', CLICK_SEQUENCE],
  ] as const)('%s', (_name, items) => {
    expect(items.length).toBeGreaterThan(0);
    expectUniqueIds(items as unknown as {id: string}[]);
  });
});

describe('career tracks', () => {
  it('each CAREER_TRACKS key matches its id and recommends a real game', () => {
    for (const [key, track] of Object.entries(CAREER_TRACKS)) {
      expect(track.id).toBe(key);
      expect(GAME_IDS).toContain(track.recommendedGame);
      expect(track.entryRoles.length).toBeGreaterThan(0);
    }
  });

  it('prior backgrounds point at existing, distinct tracks', () => {
    for (const bg of PRIOR_BACKGROUNDS) {
      expect(TRACK_IDS, bg.id).toContain(bg.primaryTrack);
      expect(TRACK_IDS, bg.id).toContain(bg.secondaryTrack);
      expect(bg.primaryTrack, `${bg.id} primary == secondary`).not.toBe(bg.secondaryTrack);
    }
  });

  it('every interview drill has a real track and exactly one strong answer', () => {
    for (const drill of INTERVIEW_DRILLS) {
      expect(TRACK_IDS, drill.id).toContain(drill.track);
      expect(drill.options.length, drill.id).toBeGreaterThanOrEqual(2);
      expect(drill.options.filter((o) => o.isStrong).length, drill.id).toBe(1);
    }
  });

  it('every capstone project has a real track and milestones', () => {
    for (const p of CAPSTONE_PROJECTS) {
      expect(TRACK_IDS, p.id).toContain(p.track);
      expect(p.milestones.length, p.id).toBeGreaterThan(0);
      expectNonEmpty(p.resumeBullet, `${p.id}.resumeBullet`);
    }
  });
});

describe('curriculum', () => {
  it.each(CURRICULUM_MODULES.map((m) => [m.id, m] as const))('%s is well formed', (_id, m) => {
    expect([0, 1, 2, 3, 4]).toContain(m.tier);
    expect(['all', ...TRACK_IDS]).toContain(m.track);
    expect(m.durationMinutes).toBeGreaterThan(0);
    expectNonEmpty(m.title, `${m.id}.title`);
    expectNonEmpty(m.handsOnSnippet.code, `${m.id}.handsOnSnippet.code`);

    // Concept check: answer index must point at a real option
    expect(m.check.options.length).toBeGreaterThanOrEqual(2);
    expect(Number.isInteger(m.check.correctIndex)).toBe(true);
    expect(m.check.correctIndex).toBeGreaterThanOrEqual(0);
    expect(m.check.correctIndex).toBeLessThan(m.check.options.length);
    expect(new Set(m.check.options).size, 'duplicate quiz options').toBe(m.check.options.length);

    if (m.linkedGame) expect(GAME_IDS).toContain(m.linkedGame);
  });

  it('covers every tier from Day 1 (0) through Tier 4', () => {
    const tiers = new Set(CURRICULUM_MODULES.map((m) => m.tier));
    expect([...tiers].sort()).toEqual([0, 1, 2, 3, 4]);
  });
});

describe('Binary & Logic Circuit data', () => {
  it('byte targets fit in 8 bits and ASCII labels match their value', () => {
    for (const r of BYTE_ROUNDS) {
      expect(r.targetValue).toBeGreaterThanOrEqual(1);
      expect(r.targetValue).toBeLessThanOrEqual(255);
      if (r.asciiChar) expect(r.asciiChar.charCodeAt(0)).toBe(r.targetValue);
    }
  });
});

describe('Packet Router data', () => {
  it('packets have valid ports and every wave 1–3 has packets', () => {
    for (const p of PACKET_TEMPLATES) {
      expect(p.destPort, p.id).toBeGreaterThanOrEqual(1);
      expect(p.destPort, p.id).toBeLessThanOrEqual(65535);
      expect(['web', 'infra', 'block']).toContain(p.expectedAction);
      expectNonEmpty(p.reason, `${p.id}.reason`);
    }
    for (const wave of [1, 2, 3]) {
      expect(PACKET_TEMPLATES.some((p) => p.wave === wave), `wave ${wave}`).toBe(true);
    }
  });
});

describe('Outage Responder data', () => {
  it.each(OUTAGE_SCENARIOS.map((s) => [s.id, s] as const))('%s is playable', (_id, s) => {
    expectNonEmpty(s.fixCommand, `${s.id}.fixCommand`);
    expect(s.hints).toHaveLength(3);
    // Every quick-command button must do something (show output or fix the incident),
    // otherwise clicking it prints a confusing "no match" error.
    for (const cmd of s.quickCommands) {
      const handled = cmd === s.fixCommand || cmd in s.commandOutputs;
      expect(handled, `quick command "${cmd}" has no output`).toBe(true);
    }
    // The fix must be discoverable: mentioned in the last hint.
    expect(s.hints[2]).toContain(s.fixCommand);
  });
});

describe('Cloud Architect data', () => {
  it('targets are sane numbers', () => {
    for (const s of CLOUD_SCENARIOS) {
      expect(s.targetRps, s.id).toBeGreaterThan(0);
      expect(s.maxLatencyMs, s.id).toBeGreaterThan(0);
      expect(s.minAvailability, s.id).toBeLessThanOrEqual(100);
      expect(s.maxMonthlyBudget, s.id).toBeGreaterThan(0);
    }
  });
});

describe('Query & Merge Lab data', () => {
  const tableIds = SAMPLE_TABLE.map((r) => r.id);

  it.each(SQL_CHALLENGES.map((c) => [c.id, c] as const))('%s', (_id, c) => {
    expect(c.options.filter((o) => o.correct)).toHaveLength(1);
    for (const o of c.options) {
      for (const id of o.matchedIds) expect(tableIds, `row #${id} not in table`).toContain(id);
    }
    // The row numbers promised in the prompt must match the correct answer.
    const promised = [...c.targetDescription.matchAll(/#(\d+)/g)].map((m) => Number(m[1]));
    const correct = c.options.find((o) => o.correct)!;
    expect([...correct.matchedIds].sort()).toEqual(promised.sort());
  });
});

describe('PC & Request Builder data', () => {
  it('has hardware clues and an ordered click journey', () => {
    for (const slot of HARDWARE_SLOTS) expectNonEmpty(slot.clue, `${slot.id}.clue`);
    expect(CLICK_SEQUENCE.length).toBeGreaterThanOrEqual(2);
  });
});
