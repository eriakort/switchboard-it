export type AppView = 'start' | 'bridge' | 'roadmap' | 'arcade' | 'guide';

export type ThemeId = 'daylight' | 'warm-paper' | 'midnight' | 'terminal';

/**
 * Switch page. `targetId` is a curriculum module id for 'roadmap' and a
 * portfolio project id for 'guide'.
 */
export type NavigateFn = (view: AppView, gameId?: GameId, targetId?: string) => void;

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
  | 'cloud-architect'
  | 'ticket-queue';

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
  /**
   * Our rough estimate of study time before applying. Not sourced data and
   * not a hiring timeline — the UI always shows it with that caveat.
   */
  studyEstimate: string;
  entryRoles: string[];
  advancedRoles: string[];
  transferableStrengths: string[];
  certifications: Certification[];
  keyTools: string[];
  recommendedGame: GameId;
}

export interface Certification {
  name: string;
  issuer: string;
  /** A course teaches; a certification is an exam-backed credential. */
  kind: 'certification' | 'course';
  /** Official page, checked on CERTIFICATIONS_CHECKED_ON. */
  url: string;
  /** Anything a learner should know before booking (version changes etc.). */
  note?: string;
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
  'ticket-queue': number;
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
  theme: ThemeId;
  /** Ticked portfolio milestones, keyed `${projectId}:${milestoneId}`. */
  milestoneChecks: Record<string, boolean>;
  /** Ticked real-world lab checks, keyed `${gameId}:${checkId}`. */
  labChecks: Record<string, boolean>;
  /** Interview story drafts, keyed by StoryQuestion id. */
  stories: Record<string, StoryDraft>;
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

export type TicketPriority = 'P1' | 'P2' | 'P3' | 'P4';

/** One help-desk ticket: triage it, pick the next action, pick the user update. */
export interface TicketScenario {
  id: string;
  from: string;
  subject: string;
  body: string;
  impact: string;
  urgency: string;
  priority: TicketPriority;
  priorityReason: string;
  actions: {label: string; best: boolean; feedback: string}[];
  replies: {text: string; best: boolean; feedback: string}[];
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
  /** What a strong answer covers; shown after answering so learners can self-check. */
  rubric: string[];
  takeaway: string;
}

/** A common behavioural ("tell me about a time…") interview question. */
export interface StoryQuestion {
  id: string;
  question: string;
  /** What interviewers for IT roles usually listen for. */
  listenFor: string;
}

/** A learner's saved answer, in situation / task / action / result form. */
export interface StoryDraft {
  situation: string;
  task: string;
  action: string;
  result: string;
}

export interface ProjectMilestone {
  id: string;
  /** What to do. */
  task: string;
  /** The concrete thing the learner ends up with to show an employer. */
  evidence: string;
  /** Roadmap modules that teach what this milestone needs. */
  moduleIds: string[];
}

export type ProjectLevel = 'starter' | 'core' | 'stretch';

export interface CapstoneProject {
  id: string;
  track: TrackId;
  level: ProjectLevel;
  title: string;
  /** Rough effort estimate. */
  estimatedHours: string;
  summary: string;
  stackTags: string[];
  milestones: ProjectMilestone[];
  /** Résumé line with [placeholders] to fill with the learner's real results. */
  resumeTemplate: string;
  /** Cost, privacy or legal warnings shown before starting. */
  safetyNote?: string;
}

export interface RealLabStep {
  id: string;
  text: string;
  /** Optional commands, shown as code. One per line. */
  commands?: string[];
}

export interface RealLab {
  gameId: GameId;
  title: string;
  summary: string;
  /** Rough effort estimate. */
  timeEstimate: string;
  youWillNeed: string[];
  safety: string[];
  steps: RealLabStep[];
  /** Self-check list; ticks are saved in progress.labChecks. */
  checks: {id: string; text: string}[];
  /** What to keep as proof for a portfolio. */
  evidence: string;
  /** Portfolio project this lab feeds into, if any. */
  relatedProjectId?: string;
}
