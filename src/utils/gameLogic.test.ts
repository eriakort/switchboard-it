import {describe, expect, it} from 'vitest';
import {CLOUD_SCENARIOS, LOGIC_GATE_CHALLENGES} from '../data/gamesData';
import {
  allPossibleStacks,
  checkStack,
  computeStackMetrics,
  DEFAULT_STACK,
  evalGate,
  evaluateCircuit,
} from './gameLogic';

describe('evalGate', () => {
  it.each([
    ['AND', false, false, false],
    ['AND', true, false, false],
    ['AND', true, true, true],
    ['OR', false, false, false],
    ['OR', true, false, true],
    ['XOR', true, true, false],
    ['XOR', true, false, true],
  ] as const)('%s(%s, %s) = %s', (gate, x, y, out) => {
    expect(evalGate(gate, x, y)).toBe(out);
  });
});

describe('Binary & Logic Circuit levels', () => {
  const combos = [false, true].flatMap((a) =>
    [false, true].flatMap((b) => [false, true].map((c) => [a, b, c] as const))
  );

  it.each(LOGIC_GATE_CHALLENGES.map((c) => [c.id, c] as const))(
    '%s can be solved with some switch combination',
    (_id, challenge) => {
      const solvable = combos.some(([a, b, c]) => evaluateCircuit(challenge, a, b, c).output);
      expect(solvable).toBe(true);
    }
  );

  it.each(LOGIC_GATE_CHALLENGES.map((c) => [c.id, c] as const))(
    '%s is not already solved with all switches off',
    (_id, challenge) => {
      expect(evaluateCircuit(challenge, false, false, false).output).toBe(false);
    }
  );
});

describe('Cloud Architect math', () => {
  it('prices the default stack at base + one node', () => {
    expect(computeStackMetrics(DEFAULT_STACK).monthlyCost).toBe(180 + 190);
  });

  it('caps availability at 99.99 and latency floor at 18ms', () => {
    for (const stack of allPossibleStacks()) {
      const m = computeStackMetrics(stack);
      expect(m.availability).toBeLessThanOrEqual(99.99);
      expect(m.latencyMs).toBeGreaterThanOrEqual(18);
    }
  });

  it('adding a compute node never lowers capacity', () => {
    for (const stack of allPossibleStacks()) {
      if (stack.computeNodes >= 6) continue;
      const more = {...stack, computeNodes: stack.computeNodes + 1};
      expect(computeStackMetrics(more).rpsCapacity).toBeGreaterThan(
        computeStackMetrics(stack).rpsCapacity
      );
    }
  });
});

describe('Cloud Architect levels', () => {
  it.each(CLOUD_SCENARIOS.map((s) => [s.id, s] as const))(
    '%s has at least one stack that passes every target',
    (_id, scenario) => {
      const winners = allPossibleStacks().filter(
        (stack) => checkStack(computeStackMetrics(stack), stack, scenario).passedAll
      );
      expect(winners.length).toBeGreaterThan(0);
    }
  );

  it.each(CLOUD_SCENARIOS.map((s) => [s.id, s] as const))(
    '%s is not passed by the starting stack',
    (_id, scenario) => {
      expect(
        checkStack(computeStackMetrics(DEFAULT_STACK), DEFAULT_STACK, scenario).passedAll
      ).toBe(false);
    }
  );
});
