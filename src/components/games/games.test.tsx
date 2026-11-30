/**
 * Game flow tests: each game can be played start to finish, and known
 * scoring bugs (double-clicks, repeated submits) stay fixed.
 */
import {act, fireEvent, render, screen, within} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {BinaryCircuitGame, BYTE_ROUNDS} from './BinaryCircuitGame';
import {CloudArchitectGame} from './CloudArchitectGame';
import {GIT_RESCUE_STEPS, QueryMergeGame, SQL_CHALLENGES} from './QueryMergeGame';
import {OutageResponderGame} from './OutageResponderGame';
import {DayOneBuilderGame} from './DayOneBuilderGame';
import {PacketRouterGame} from './PacketRouterGame';
import {TicketQueueGame} from './TicketQueueGame';
import {
  CLOUD_SCENARIOS,
  LOGIC_GATE_CHALLENGES,
  OUTAGE_SCENARIOS,
  TICKET_SCENARIOS,
} from '../../data/gamesData';
import {
  allPossibleStacks,
  checkStack,
  computeStackMetrics,
  evaluateCircuit,
  ticketMaxScore,
} from '../../utils/gameLogic';

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

const click = (el: Element) => fireEvent.click(el);
const button = (name: string | RegExp) => screen.getByRole('button', {name});
const advance = (ms = 2000) =>
  act(() => {
    vi.advanceTimersByTime(ms);
  });

/** Reads the in-game "Score: N" counter. */
function currentScore(): number {
  const el = [...document.querySelectorAll('*')].find((e) =>
    /^Score:\s*\d+$/.test(e.textContent?.trim() ?? '')
  );
  if (!el) throw new Error('Score counter not found');
  return Number(el.textContent!.replace(/\D/g, ''));
}

function startGame() {
  click(button(/start game/i));
}

// ---------- Binary & Logic Circuit ----------

function clickBit(weight: number) {
  const btn = screen
    .getAllByRole('button')
    .find((b) => b.querySelector('span')?.textContent === String(weight));
  if (!btn) throw new Error(`bit ${weight} not found`);
  click(btn);
}

function setByte(value: number) {
  for (const w of [128, 64, 32, 16, 8, 4, 2, 1]) if (value & w) clickBit(w);
}

describe('Binary & Logic Circuit', () => {
  it('can be played to the end and reports a pass', () => {
    const onFinishGame = vi.fn();
    render(<BinaryCircuitGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();

    for (const round of BYTE_ROUNDS) {
      setByte(round.targetValue);
      click(button(/submit byte/i));
      advance();
    }

    for (const challenge of LOGIC_GATE_CHALLENGES) {
      const combos = [false, true].flatMap((a) =>
        [false, true].flatMap((b) => [false, true].map((c) => [a, b, c] as const))
      );
      const [a, b, c] = combos.find(([a, b, c]) => evaluateCircuit(challenge, a, b, c).output)!;
      if (a) click(button(/switch a/i));
      if (b) click(button(/switch b/i));
      if (c) click(button(/switch c/i));
      click(button(/verify circuit output/i));
      advance();
    }

    expect(onFinishGame).toHaveBeenCalledTimes(1);
    expect(onFinishGame).toHaveBeenCalledWith(expect.any(Number), true);
    expect(onFinishGame.mock.calls[0][0]).toBeGreaterThan(0);
  });

  it('regression: double-clicking Submit Byte scores once and does not skip a round', () => {
    render(<BinaryCircuitGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();
    setByte(BYTE_ROUNDS[0].targetValue);

    const submit = button(/submit byte/i);
    click(submit);
    click(submit);
    expect(currentScore()).toBe(120);

    advance();
    expect(screen.getByText(BYTE_ROUNDS[1].label)).toBeInTheDocument();
  });
});

// ---------- Query & Merge Lab ----------

describe('Query & Merge Lab', () => {
  it('can be played to the end and reports a pass', () => {
    const onFinishGame = vi.fn();
    render(<QueryMergeGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();

    for (const challenge of SQL_CHALLENGES) {
      const correct = challenge.options.find((o) => o.correct)!;
      click(screen.getByText(correct.sql));
      advance();
    }
    for (const step of GIT_RESCUE_STEPS) {
      click(screen.getByText(step.cmd));
    }
    advance();

    expect(onFinishGame).toHaveBeenCalledTimes(1);
    expect(onFinishGame).toHaveBeenCalledWith(expect.any(Number), true);
  });

  it('regression: double-clicking the correct query scores once and does not skip a challenge', () => {
    render(<QueryMergeGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();

    const correct = screen.getByText(SQL_CHALLENGES[0].options.find((o) => o.correct)!.sql);
    click(correct);
    click(correct);
    expect(currentScore()).toBe(160);

    advance();
    expect(screen.getByText(SQL_CHALLENGES[1].prompt)).toBeInTheDocument();
  });
});

// ---------- Outage Responder ----------

describe('Outage Responder', () => {
  it('can resolve every incident and complete the shift', () => {
    const onFinishGame = vi.fn();
    render(<OutageResponderGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();

    OUTAGE_SCENARIOS.forEach((scenario, i) => {
      const input = screen.getByRole('textbox');
      fireEvent.change(input, {target: {value: scenario.fixCommand}});
      fireEvent.submit(input.closest('form')!);
      expect(screen.getByText(/\[RESOLVED\]/)).toBeInTheDocument();
      click(button(i + 1 < OUTAGE_SCENARIOS.length ? /next incident/i : /complete shift/i));
    });

    expect(onFinishGame).toHaveBeenCalledTimes(1);
    expect(onFinishGame).toHaveBeenCalledWith(expect.any(Number), true);
  });

  it('rejects an unknown command without crashing', () => {
    render(<OutageResponderGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();
    const input = screen.getByRole('textbox');
    fireEvent.change(input, {target: {value: 'rm -rf /'}});
    fireEvent.submit(input.closest('form')!);
    expect(screen.getByText(/produced no match/i)).toBeInTheDocument();
  });
});

// ---------- Cloud Architect Sprint ----------

const TOGGLE_LABELS = {
  waf: /edge waf firewall/i,
  cdn: /global asset cdn/i,
  multiAzLb: /multi-az load balancer/i,
  redisCache: /redis in-memory cache/i,
  readReplica: /db read replica/i,
} as const;

function cheapestWinningStack(scenario: (typeof CLOUD_SCENARIOS)[number]) {
  return allPossibleStacks()
    .map((stack) => ({stack, metrics: computeStackMetrics(stack)}))
    .filter(({stack, metrics}) => checkStack(metrics, stack, scenario).passedAll)
    .sort((a, b) => a.metrics.monthlyCost - b.metrics.monthlyCost)[0];
}

function buildStack(stack: ReturnType<typeof cheapestWinningStack>['stack']) {
  fireEvent.change(screen.getByLabelText(/compute app nodes/i), {
    target: {value: String(stack.computeNodes)},
  });
  for (const key of Object.keys(TOGGLE_LABELS) as (keyof typeof TOGGLE_LABELS)[]) {
    if (stack[key]) click(button(TOGGLE_LABELS[key]));
  }
}

describe('Cloud Architect Sprint', () => {
  it('can pass every contract and finish the sprint', () => {
    const onFinishGame = vi.fn();
    render(<CloudArchitectGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();

    CLOUD_SCENARIOS.forEach((scenario, i) => {
      buildStack(cheapestWinningStack(scenario).stack);
      click(button(/run load test/i));
      expect(screen.getByText(/load test passed/i)).toBeInTheDocument();
      click(button(i + 1 < CLOUD_SCENARIOS.length ? /next contract/i : /finish sprint/i));
    });

    expect(onFinishGame).toHaveBeenCalledTimes(1);
    expect(onFinishGame).toHaveBeenCalledWith(expect.any(Number), true);
  });

  it('regression: re-running a passed load test does not award points again', () => {
    render(<CloudArchitectGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();
    const {stack, metrics} = cheapestWinningStack(CLOUD_SCENARIOS[0]);
    buildStack(stack);

    const run = button(/run load test/i);
    click(run);
    const afterFirst = currentScore();
    expect(afterFirst).toBe(
      350 + Math.round((CLOUD_SCENARIOS[0].maxMonthlyBudget - metrics.monthlyCost) * 0.4)
    );

    click(run);
    click(run);
    expect(currentScore()).toBe(afterFirst);

    // Tweaking the stack and re-running must not re-award either.
    click(button(TOGGLE_LABELS.waf));
    click(button(TOGGLE_LABELS.waf));
    click(run);
    expect(screen.getByText(/load test passed/i)).toBeInTheDocument();
    expect(currentScore()).toBe(afterFirst);
  });

  it('a failing stack scores nothing', () => {
    render(<CloudArchitectGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();
    click(button(/run load test/i));
    expect(screen.getByText(/load test failed/i)).toBeInTheDocument();
    expect(currentScore()).toBe(0);
  });
});

// ---------- Smoke tests for the remaining games ----------

describe.each([
  ['PC & Request Builder', DayOneBuilderGame],
  ['Packet Router', PacketRouterGame],
])('%s', (_name, Game) => {
  it('opens and starts without crashing', () => {
    const onBack = vi.fn();
    render(<Game bestScore={0} onFinishGame={vi.fn()} onBack={onBack} />);
    startGame();
    expect(currentScore()).toBe(0);
  });
});

// ---------- Help-Desk Ticket Queue ----------

describe('Help-Desk Ticket Queue', () => {
  const PRIORITY_NAME = {P1: /P1/, P2: /P2/, P3: /P3/, P4: /P4/} as const;

  function play(pickBest: boolean) {
    for (const t of TICKET_SCENARIOS) {
      const wrongPriority = t.priority === 'P4' ? 'P1' : 'P4';
      click(within(screen.getByRole('group', {name: 'Priority'})).getByRole('button', {
        name: PRIORITY_NAME[pickBest ? t.priority : wrongPriority],
      }));
      click(button(/continue/i));

      const action = t.actions.find((a) => a.best === pickBest)!;
      click(within(screen.getByRole('group', {name: 'Next action'})).getByText(action.label));
      click(button(/continue/i));

      const reply = t.replies.find((r) => r.best === pickBest)!;
      click(within(screen.getByRole('group', {name: 'User update'})).getByText(reply.text, {exact: false}));
      click(button(/next ticket|finish shift/i));
    }
  }

  it('a perfect shift scores the maximum and passes', () => {
    const onFinishGame = vi.fn();
    render(<TicketQueueGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();
    play(true);
    expect(onFinishGame).toHaveBeenCalledWith(ticketMaxScore(TICKET_SCENARIOS.length), true);
  });

  it('a poor shift finishes but does not pass', () => {
    const onFinishGame = vi.fn();
    render(<TicketQueueGame bestScore={0} onFinishGame={onFinishGame} onBack={vi.fn()} />);
    startGame();
    play(false);
    expect(onFinishGame).toHaveBeenCalledWith(expect.any(Number), false);
    expect(screen.getByText(/points needed to master it/i)).toBeInTheDocument();
  });

  it('clicking an answer twice scores it once', () => {
    render(<TicketQueueGame bestScore={0} onFinishGame={vi.fn()} onBack={vi.fn()} />);
    startGame();
    const p = within(screen.getByRole('group', {name: 'Priority'})).getByRole('button', {
      name: PRIORITY_NAME[TICKET_SCENARIOS[0].priority],
    });
    click(p);
    click(p);
    expect(currentScore()).toBe(100);
  });
});
