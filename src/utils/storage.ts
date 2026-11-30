import {GameId, TrackId, UserProgress} from '../types';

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
  },
  completedGames: [],
  completedDrills: [],
  soundEnabled: true,
};

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      highScores: {
        ...DEFAULT_PROGRESS.highScores,
        ...(parsed.highScores ?? {}),
      },
    };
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
    window.localStorage.removeItem(STORAGE_KEY);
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
  };
  return map[gameId];
}
