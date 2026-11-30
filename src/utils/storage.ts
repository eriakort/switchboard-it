import {GameId, StoryDraft, ThemeId, TrackId, UserProgress} from '../types';

const STORAGE_KEY = 'switchboard_it_progress_v1';

export const DEFAULT_PROGRESS: UserProgress = {
  selectedBackgroundId: null,
  selectedTrackId: 'support',
  workStyle: 'hands-on',
  completedModuleIds: [],
  highScores: {
    'day1-builder': 0,
    'binary-circuit': 0,
    'packet-router': 0,
    'query-merge': 0,
    'outage-responder': 0,
    'cloud-architect': 0,
    'ticket-queue': 0,
  },
  completedGames: [],
  completedDrills: [],
  soundEnabled: true,
  theme: 'daylight',
  milestoneChecks: {},
  labChecks: {},
  stories: {},
};

const TRACK_IDS: readonly TrackId[] = ['support', 'cloud', 'security', 'data', 'engineering'];
const THEME_IDS: readonly ThemeId[] = ['daylight', 'warm-paper', 'midnight', 'terminal'];
const WORK_STYLES: readonly UserProgress['workStyle'][] = [
  'hands-on',
  'analytical',
  'protective',
  'builders',
];

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

/** Keeps only `key: true` entries with string keys; drops anything else. */
const checkRecord = (v: unknown): Record<string, boolean> => {
  if (!isRecord(v)) return {};
  const out: Record<string, boolean> = {};
  for (const [key, value] of Object.entries(v)) {
    if (value === true) out[key] = true;
  }
  return out;
};

export const STORY_FIELD_MAX = 2000;
const STORY_FIELDS = ['situation', 'task', 'action', 'result'] as const;

/** Keeps story drafts whose fields are strings; trims over-long text. */
const storyRecord = (v: unknown): Record<string, StoryDraft> => {
  if (!isRecord(v)) return {};
  const out: Record<string, StoryDraft> = {};
  for (const [key, draft] of Object.entries(v)) {
    if (!isRecord(draft)) continue;
    const clean = {} as StoryDraft;
    for (const f of STORY_FIELDS) {
      const value = draft[f];
      clean[f] = typeof value === 'string' ? value.slice(0, STORY_FIELD_MAX) : '';
    }
    if (STORY_FIELDS.some((f) => clean[f].trim() !== '')) out[key] = clean;
  }
  return out;
};

const stringArray = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];

/**
 * Rebuilds progress from untrusted saved data (old app versions, manual edits,
 * corrupted storage). Any field with the wrong shape falls back to its default
 * instead of crashing the app later (e.g. `.includes` on a non-array).
 */
export function sanitizeProgress(raw: unknown): UserProgress {
  if (!isRecord(raw)) return {...DEFAULT_PROGRESS, milestoneChecks: {}, labChecks: {}, stories: {}};

  const gameIds = Object.keys(DEFAULT_PROGRESS.highScores) as GameId[];
  const savedScores = isRecord(raw.highScores) ? raw.highScores : {};
  const highScores = {...DEFAULT_PROGRESS.highScores};
  for (const id of gameIds) {
    const value = savedScores[id];
    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      highScores[id] = value;
    }
  }

  return {
    selectedBackgroundId:
      typeof raw.selectedBackgroundId === 'string' ? raw.selectedBackgroundId : null,
    selectedTrackId: TRACK_IDS.includes(raw.selectedTrackId as TrackId)
      ? (raw.selectedTrackId as TrackId)
      : DEFAULT_PROGRESS.selectedTrackId,
    workStyle: WORK_STYLES.includes(raw.workStyle as UserProgress['workStyle'])
      ? (raw.workStyle as UserProgress['workStyle'])
      : DEFAULT_PROGRESS.workStyle,
    completedModuleIds: stringArray(raw.completedModuleIds),
    highScores,
    completedGames: stringArray(raw.completedGames).filter((id): id is GameId =>
      gameIds.includes(id as GameId)
    ),
    completedDrills: stringArray(raw.completedDrills),
    soundEnabled:
      typeof raw.soundEnabled === 'boolean' ? raw.soundEnabled : DEFAULT_PROGRESS.soundEnabled,
    theme: THEME_IDS.includes(raw.theme as ThemeId)
      ? (raw.theme as ThemeId)
      : DEFAULT_PROGRESS.theme,
    milestoneChecks: checkRecord(raw.milestoneChecks),
    labChecks: checkRecord(raw.labChecks),
    stories: storyRecord(raw.stories),
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function resetProgress(): UserProgress {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }
  return DEFAULT_PROGRESS;
}

export function calculateXp(progress: UserProgress): number {
  const moduleXp = progress.completedModuleIds.length * 100;
  const gameXp = progress.completedGames.length * 250;
  const drillXp = progress.completedDrills.length * 75;
  return moduleXp + gameXp + drillXp;
}

export function getMasteryRank(xp: number): string {
  if (xp >= 2400) return 'Principal Systems Architect';
  if (xp >= 1500) return 'Senior Operations Engineer';
  if (xp >= 800) return 'Practitioner Specialist';
  if (xp >= 300) return 'Apprentice Technologist';
  return 'Day 1 Explorer';
}

export function getTrackLabel(trackId: TrackId): string {
  const map: Record<TrackId, string> = {
    support: 'IT Support & SysAdmin',
    cloud: 'Cloud & DevOps',
    security: 'Cybersecurity',
    data: 'Data & Analytics',
    engineering: 'Software Engineering',
  };
  return map[trackId];
}

export function getGameLabel(gameId: GameId): string {
  const map: Record<GameId, string> = {
    'day1-builder': 'PC & Request Builder',
    'binary-circuit': 'Binary & Logic Circuit',
    'packet-router': 'Packet Router',
    'query-merge': 'Query & Merge Lab',
    'outage-responder': 'Outage Responder',
    'cloud-architect': 'Cloud Architect Sprint',
    'ticket-queue': 'Help-Desk Ticket Queue',
  };
  return map[gameId];
}

export const milestoneKey = (projectId: string, milestoneId: string) =>
  `${projectId}:${milestoneId}`;

export const labCheckKey = (gameId: GameId, checkId: string) => `${gameId}:${checkId}`;
