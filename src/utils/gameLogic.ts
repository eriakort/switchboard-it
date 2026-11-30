import {CloudScenario, LogicGateChallenge} from '../types';

// ---------- Binary & Logic Circuit ----------

export type GateType = 'AND' | 'OR' | 'XOR';

export function evalGate(type: GateType, x: boolean, y: boolean): boolean {
  if (type === 'AND') return x && y;
  if (type === 'OR') return x || y;
  return x !== y;
}

/** Output of the two-gate circuit: gateB(gateA(A, B), C or NOT C). */
export function evaluateCircuit(
  challenge: Pick<LogicGateChallenge, 'gateA' | 'gateB' | 'invertC'>,
  switchA: boolean,
  switchB: boolean,
  switchC: boolean
): {gateAOut: boolean; cSignal: boolean; output: boolean} {
  const gateAOut = evalGate(challenge.gateA, switchA, switchB);
  const cSignal = challenge.invertC ? !switchC : switchC;
  const output = evalGate(challenge.gateB, gateAOut, cSignal);
  return {gateAOut, cSignal, output};
}

// ---------- Cloud Architect Sprint ----------

export interface StackConfig {
  waf: boolean;
  cdn: boolean;
  multiAzLb: boolean;
  computeNodes: number; // 1 to 6
  redisCache: boolean;
  readReplica: boolean;
}

export const MIN_COMPUTE_NODES = 1;
export const MAX_COMPUTE_NODES = 6;

export const DEFAULT_STACK: StackConfig = {
  waf: false,
  cdn: false,
  multiAzLb: false,
  computeNodes: 1,
  redisCache: false,
  readReplica: false,
};

export interface StackMetrics {
  monthlyCost: number;
  rpsCapacity: number;
  latencyMs: number;
  availability: number;
}

// Deterministic live engineering math
export function computeStackMetrics(stack: StackConfig): StackMetrics {
  const monthlyCost =
    180 + // Base Primary DB + Core VPC
    (stack.waf ? 140 : 0) +
    (stack.cdn ? 160 : 0) +
    (stack.multiAzLb ? 220 : 0) +
    stack.computeNodes * 190 +
    (stack.redisCache ? 260 : 0) +
    (stack.readReplica ? 310 : 0);

  const rpsCapacity = Math.round(
    stack.computeNodes *
      4800 *
      (stack.cdn ? 1.55 : 1) *
      (stack.redisCache ? 1.65 : 1) *
      (stack.readReplica ? 1.25 : 1)
  );

  const latencyMs = Math.max(
    18,
    Math.round(
      115 -
        (stack.cdn ? 34 : 0) -
        (stack.redisCache ? 36 : 0) -
        (stack.readReplica ? 14 : 0) -
        Math.min(18, stack.computeNodes * 3)
    )
  );

  let availability = 99.1;
  if (stack.multiAzLb) availability += 0.55;
  if (stack.computeNodes >= 2) availability += 0.2;
  if (stack.readReplica) availability += 0.1;
  if (stack.waf) availability += 0.04;
  availability = Math.min(99.99, Number(availability.toFixed(2)));

  return {monthlyCost, rpsCapacity, latencyMs, availability};
}

export interface StackCheck {
  meetsRps: boolean;
  meetsLatency: boolean;
  meetsUptime: boolean;
  meetsBudget: boolean;
  meetsSecurity: boolean;
  passedAll: boolean;
}

export function checkStack(
  metrics: StackMetrics,
  stack: StackConfig,
  scenario: CloudScenario
): StackCheck {
  const meetsRps = metrics.rpsCapacity >= scenario.targetRps;
  const meetsLatency = metrics.latencyMs <= scenario.maxLatencyMs;
  const meetsUptime = metrics.availability >= scenario.minAvailability;
  const meetsBudget = metrics.monthlyCost <= scenario.maxMonthlyBudget;
  const meetsSecurity = !scenario.requiresSecurityWaf || stack.waf;
  return {
    meetsRps,
    meetsLatency,
    meetsUptime,
    meetsBudget,
    meetsSecurity,
    passedAll: meetsRps && meetsLatency && meetsUptime && meetsBudget && meetsSecurity,
  };
}

/** Every stack the player can build with the UI controls. */
export function allPossibleStacks(): StackConfig[] {
  const stacks: StackConfig[] = [];
  const bools = [false, true];
  for (let n = MIN_COMPUTE_NODES; n <= MAX_COMPUTE_NODES; n++)
    for (const waf of bools)
      for (const cdn of bools)
        for (const multiAzLb of bools)
          for (const redisCache of bools)
            for (const readReplica of bools)
              stacks.push({waf, cdn, multiAzLb, computeNodes: n, redisCache, readReplica});
  return stacks;
}

// ---------- Help-Desk Ticket Queue ----------

export const TICKET_PRIORITIES = ['P1', 'P2', 'P3', 'P4'] as const;
export const TICKET_POINTS = {priority: 100, priorityNear: 40, action: 100, reply: 80} as const;
/** Share of the maximum score needed to pass the shift. */
export const TICKET_PASS_RATIO = 0.6;

/** Exact priority scores full points; one level off scores partial points. */
export function priorityPoints(chosen: string, correct: string): number {
  const a = TICKET_PRIORITIES.indexOf(chosen as (typeof TICKET_PRIORITIES)[number]);
  const b = TICKET_PRIORITIES.indexOf(correct as (typeof TICKET_PRIORITIES)[number]);
  if (a < 0 || b < 0) return 0;
  if (a === b) return TICKET_POINTS.priority;
  if (Math.abs(a - b) === 1) return TICKET_POINTS.priorityNear;
  return 0;
}

export const ticketMaxScore = (ticketCount: number) =>
  ticketCount * (TICKET_POINTS.priority + TICKET_POINTS.action + TICKET_POINTS.reply);

export const ticketPassScore = (ticketCount: number) =>
  Math.ceil(ticketMaxScore(ticketCount) * TICKET_PASS_RATIO);
