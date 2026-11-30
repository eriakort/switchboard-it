export type AppView = 'start' | 'bridge' | 'roadmap' | 'arcade' | 'guide';

export type TrackId =
  | 'support'
  | 'cloud'
  | 'security'
  | 'data'
  | 'engineering';

export type TierNumber = 0 | 1 | 2 | 3 | 4;

export type GameId =
  | 'day1-builder'
  | 'binary-circuit'
  | 'packet-router'
  | 'query-merge'
  | 'outage-responder'
  | 'cloud-architect';

export type IllustrationId =
  | 'hardware-bus'
  | 'os-layers'
  | 'click-journey'
  | 'troubleshooting-loop'
  | 'binary-bits'
  | 'ports-doors'
  | 'cli-logs'
  | 'firewall-shield'
  | 'git-workflow'
  | 'tls-handshake'
  | 'rest-api-status'
  | 'cloud-scale'
  | 'observability-pillars'
  | 'data-pipeline';

export interface PriorBackground {
  id: string;
  label: string;
  examples: string;
  superpower: string;
  primaryTrack: TrackId;
  secondaryTrack: TrackId;
  bridgeReason: string;
  firstWeekAction: string;
}

export interface CareerTrack {
  id: TrackId;
  name: string;
  tagline: string;
  rampMonths: string;
  entryRoles: string[];
  advancedRoles: string[];
  transferableStrengths: string[];
  starterCerts: string[];
  keyTools: string[];
  recommendedGame: GameId;
}

export interface LessonCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CurriculumModule {
  id: string;
  tier: TierNumber;
  tierLabel: string;
  track: TrackId | 'all';
  title: string;
  durationMinutes: number;
  summary: string;
  mentalModel: string;
  keyConcepts: string[];
  handsOnSnippet: {
    label: string;
    code: string;
  };
  check: LessonCheck;
  linkedGame?: GameId;
  illustrationId?: IllustrationId;
}

export interface GameHighScores {
  'day1-builder': number;
  'binary-circuit': number;
  'packet-router': number;
  'query-merge': number;
  'outage-responder': number;
  'cloud-architect': number;
}

export interface UserProgress {
  selectedBackgroundId: string | null;
  selectedTrackId: TrackId;
  workStyle: 'hands-on' | 'analytical' | 'protective' | 'builders';
  completedModuleIds: string[];
  highScores: GameHighScores;
  completedGames: GameId[];
  completedDrills: string[];
  soundEnabled: boolean;
}

export interface LogicGateChallenge {
  id: string;
  title: string;
  tierLabel: string;
  description: string;
  gateA: 'AND' | 'OR' | 'XOR';
  gateB: 'AND' | 'OR';
  invertC: boolean;
  hint: string;
}

export interface NetworkPacketTemplate {
  id: string;
  wave: 1 | 2 | 3;
  sourceIp: string;
  destPort: number;
  protocol: 'TCP' | 'UDP';
  serviceName: string;
  payloadSummary: string;
  encrypted: boolean;
  expectedAction: 'web' | 'infra' | 'block';
  reason: string;
}

export interface OutageScenario {
  id: string;
  title: string;
  difficulty: 'Intro' | 'Intermediate' | 'Advanced';
  symptom: string;
  affectedService: string;
  initialTopology: {
    dns: 'nominal' | 'degraded' | 'down';
    gateway: 'nominal' | 'degraded' | 'down';
    app: 'nominal' | 'degraded' | 'down';
    db: 'nominal' | 'degraded' | 'down';
  };
  files: Record<string, string>;
  commandOutputs: Record<string, string>;
  quickCommands: string[];
  hints: [string, string, string];
  fixCommand: string;
  successMessage: string;
  rootCauseSummary: string;
}

export interface CloudScenario {
  id: string;
  title: string;
  difficulty: 'Intermediate' | 'Advanced';
  clientBrief: string;
  targetRps: number;
  maxLatencyMs: number;
  minAvailability: number;
  maxMonthlyBudget: number;
  requiresSecurityWaf: boolean;
  insight: string;
}

export interface InterviewDrill {
  id: string;
  track: TrackId;
  level: 'Entry' | 'Mid-Level';
  prompt: string;
  context: string;
  options: {
    label: string;
    isStrong: boolean;
    feedback: string;
  }[];
  takeaway: string;
}

export interface CapstoneProject {
  id: string;
  track: TrackId;
  title: string;
  estimatedHours: string;
  summary: string;
  stackTags: string[];
  milestones: string[];
  resumeBullet: string;
}
