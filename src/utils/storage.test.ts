import {describe, expect, it} from 'vitest';
import {
  calculateXp,
  DEFAULT_PROGRESS,
  getGameLabel,
  getMasteryRank,
  getTrackLabel,
  loadProgress,
  resetProgress,
  sanitizeProgress,
  saveProgress,
} from './storage';
import {GameId, TrackId, UserProgress} from '../types';

const STORAGE_KEY = 'switchboard_it_progress_v1';
const ALL_GAMES = Object.keys(DEFAULT_PROGRESS.highScores) as GameId[];
const ALL_TRACKS: TrackId[] = ['support', 'cloud', 'security', 'data', 'engineering'];

describe('loadProgress / saveProgress', () => {
  it('returns defaults when nothing is saved', () => {
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);
  });

  it('round-trips saved progress', () => {
    const progress: UserProgress = {
      ...DEFAULT_PROGRESS,
      selectedTrackId: 'security',
      completedModuleIds: ['t0-hardware-anatomy'],
      completedGames: ['packet-router'],
      highScores: {...DEFAULT_PROGRESS.highScores, 'packet-router': 900},
      soundEnabled: false,
    };
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);
  });

  it('falls back to defaults on invalid JSON instead of crashing', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not json');
    expect(loadProgress()).toEqual(DEFAULT_PROGRESS);
  });

  it('resetProgress clears storage and returns defaults', () => {
    saveProgress({...DEFAULT_PROGRESS, completedDrills: ['x']});
    expect(resetProgress()).toEqual(DEFAULT_PROGRESS);
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});

describe('sanitizeProgress', () => {
  it.each([null, undefined, 42, 'text', [], true])('returns defaults for %p', (raw) => {
    expect(sanitizeProgress(raw)).toEqual(DEFAULT_PROGRESS);
  });

  it('replaces wrongly typed fields with defaults', () => {
    const result = sanitizeProgress({
      completedModuleIds: 'not-an-array',
      completedGames: {},
      completedDrills: 7,
      highScores: 'bad',
      selectedTrackId: 'astronaut',
      workStyle: 'chaotic',
      soundEnabled: 'yes',
      selectedBackgroundId: 12,
    });
    expect(result).toEqual(DEFAULT_PROGRESS);
  });

  it('keeps valid values and drops invalid entries inside lists and scores', () => {
    const result = sanitizeProgress({
      completedModuleIds: ['m1', 3, null, 'm2'],
      completedGames: ['packet-router', 'not-a-game'],
      highScores: {'packet-router': 500, 'binary-circuit': -1, 'cloud-architect': NaN, bogus: 10},
      selectedTrackId: 'cloud',
      workStyle: 'builders',
      soundEnabled: false,
      selectedBackgroundId: 'teacher',
    });
    expect(result.completedModuleIds).toEqual(['m1', 'm2']);
    expect(result.completedGames).toEqual(['packet-router']);
    expect(result.highScores['packet-router']).toBe(500);
    expect(result.highScores['binary-circuit']).toBe(0);
    expect(result.highScores['cloud-architect']).toBe(0);
    expect(result.highScores).not.toHaveProperty('bogus');
    expect(result.selectedTrackId).toBe('cloud');
    expect(result.workStyle).toBe('builders');
    expect(result.soundEnabled).toBe(false);
    expect(result.selectedBackgroundId).toBe('teacher');
  });

  it('keeps only true entries in milestone and lab checks', () => {
    const result = sanitizeProgress({
      milestoneChecks: {'cap-support:vm-users': true, 'x:y': false, 'a:b': 'yes', 'c:d': 1},
      labChecks: ['not', 'a', 'record'],
    });
    expect(result.milestoneChecks).toEqual({'cap-support:vm-users': true});
    expect(result.labChecks).toEqual({});
  });

  it('round-trips milestone and lab checks through storage', () => {
    const progress: UserProgress = {
      ...DEFAULT_PROGRESS,
      milestoneChecks: {'cap-cloud:ci': true},
      labChecks: {'outage-responder:running': true},
    };
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);
  });

  it('keeps valid story drafts, fills missing parts, trims over-long text and drops junk', () => {
    const result = sanitizeProgress({
      stories: {
        'why-it': {situation: 'S', task: 'T', action: 'A', result: 'R'},
        'mistake': {situation: 'only this', task: 42},
        'empty': {situation: '', task: '', action: '', result: ''},
        'junk': 'not a draft',
        'long': {situation: 'x'.repeat(5000)},
      },
    });
    expect(result.stories['why-it']).toEqual({situation: 'S', task: 'T', action: 'A', result: 'R'});
    expect(result.stories['mistake']).toEqual({situation: 'only this', task: '', action: '', result: ''});
    expect(result.stories).not.toHaveProperty('empty');
    expect(result.stories).not.toHaveProperty('junk');
    expect(result.stories['long'].situation).toHaveLength(2000);
  });

  it('never returns an object that shares the defaults (no accidental mutation)', () => {
    const result = sanitizeProgress({});
    expect(result.highScores).not.toBe(DEFAULT_PROGRESS.highScores);
  });
});

describe('XP and ranks', () => {
  it('weights modules, games and drills', () => {
    expect(
      calculateXp({
        ...DEFAULT_PROGRESS,
        completedModuleIds: ['a', 'b'],
        completedGames: ['packet-router'],
        completedDrills: ['d'],
      })
    ).toBe(2 * 100 + 250 + 75);
  });

  it.each([
    [0, 'Day 1 Explorer'],
    [299, 'Day 1 Explorer'],
    [300, 'Apprentice Technologist'],
    [800, 'Practitioner Specialist'],
    [1500, 'Senior Operations Engineer'],
    [2400, 'Principal Systems Architect'],
    [99999, 'Principal Systems Architect'],
  ])('xp %i → %s', (xp, rank) => {
    expect(getMasteryRank(xp)).toBe(rank);
  });
});

describe('labels', () => {
  it('has a label for every track and game', () => {
    for (const t of ALL_TRACKS) expect(getTrackLabel(t)).toBeTruthy();
    for (const g of ALL_GAMES) expect(getGameLabel(g)).toBeTruthy();
  });
});
