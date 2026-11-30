import {useState} from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2, Headset, Inbox, Play, XCircle} from 'lucide-react';
import {TICKET_SCENARIOS} from '../../data/gamesData';
import {TicketPriority} from '../../types';
import {
  priorityPoints,
  TICKET_POINTS,
  TICKET_PRIORITIES,
  ticketMaxScore,
  ticketPassScore,
} from '../../utils/gameLogic';
import {stableOptionOrder} from '../../utils/interview';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type Step = 'priority' | 'action' | 'reply';

const STEP_LABEL: Record<Step, string> = {
  priority: '1. Set priority',
  action: '2. Next action',
  reply: '3. Update the user',
};

const PRIORITY_LABEL: Record<TicketPriority, string> = {
  P1: 'P1 · Critical',
  P2: 'P2 · High',
  P3: 'P3 · Medium',
  P4: 'P4 · Low',
};

interface TicketResult {
  id: string;
  priority: number;
  action: number;
  reply: number;
}

interface TicketQueueGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function TicketQueueGame({bestScore, onFinishGame, onBack}: TicketQueueGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [ticketIdx, setTicketIdx] = useState(0);
  const [step, setStep] = useState<Step>('priority');
  /** The answer picked for the current step, or null while still choosing. */
  const [answer, setAnswer] = useState<string | number | null>(null);
  const [score, setScore] = useState(0);
  const [results, setResults] = useState<TicketResult[]>([]);

  const ticket = TICKET_SCENARIOS[ticketIdx] ?? TICKET_SCENARIOS[0];
  const maxScore = ticketMaxScore(TICKET_SCENARIOS.length);
  const passScore = ticketPassScore(TICKET_SCENARIOS.length);

  const startGame = () => {
    sound.click();
    setTicketIdx(0);
    setStep('priority');
    setAnswer(null);
    setScore(0);
    setResults([]);
    setGameState('PLAYING');
  };

  const record = (field: keyof Omit<TicketResult, 'id'>, points: number) => {
    setScore((s) => s + points);
    setResults((prev) => {
      const existing = prev.find((r) => r.id === ticket.id);
      const base = existing ?? {id: ticket.id, priority: 0, action: 0, reply: 0};
      const updated = {...base, [field]: points};
      return existing ? prev.map((r) => (r.id === ticket.id ? updated : r)) : [...prev, updated];
    });
    if (points > 0) sound.success();
    else sound.error();
  };

  const choosePriority = (p: TicketPriority) => {
    if (answer !== null) return;
    setAnswer(p);
    record('priority', priorityPoints(p, ticket.priority));
  };

  const chooseAction = (idx: number) => {
    if (answer !== null) return;
    setAnswer(idx);
    record('action', ticket.actions[idx].best ? TICKET_POINTS.action : 0);
  };

  const chooseReply = (idx: number) => {
    if (answer !== null) return;
    setAnswer(idx);
    record('reply', ticket.replies[idx].best ? TICKET_POINTS.reply : 0);
  };

  const next = () => {
    sound.click();
    setAnswer(null);
    if (step === 'priority') return setStep('action');
    if (step === 'action') return setStep('reply');
    if (ticketIdx + 1 < TICKET_SCENARIOS.length) {
      setTicketIdx((i) => i + 1);
      setStep('priority');
      return;
    }
    const passed = score >= passScore;
    if (passed) sound.victory();
    setGameState('ROUND_SUMMARY');
    onFinishGame(score, passed);
  };

  const isLastStep = step === 'reply' && ticketIdx + 1 === TICKET_SCENARIOS.length;

  const optionClass = (picked: boolean, good: boolean, locked: boolean) =>
    `w-full text-left p-3.5 text-sm rounded-lg border transition-colors ${
      locked ? 'cursor-default' : 'cursor-pointer hover:border-slate-300'
    } ${
      picked
        ? good
          ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
          : 'bg-amber-50 border-amber-500 text-amber-950'
        : locked && good
          ? 'bg-emerald-50/50 border-emerald-300 text-slate-800'
          : 'bg-white border-slate-200 text-slate-700'
    }`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              sound.click();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Games
          </button>
          <span className="text-slate-600" aria-hidden="true">|</span>
          <span className="text-sm font-semibold">Help-Desk Ticket Queue</span>
        </div>
        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          {gameState === 'PLAYING' && (
            <span>
              Ticket{' '}
              <strong className="text-sky-300">
                {ticketIdx + 1}/{TICKET_SCENARIOS.length}
              </strong>
            </span>
          )}
          <span>
            Score: <strong>{score}</strong>
          </span>
          <span className="text-slate-400">Best: {Math.max(bestScore, score)}</span>
        </div>
      </div>

      {gameState === 'TITLE_MENU' && (
        <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mx-auto">
            <Headset className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">Day 1–Tier 1 Game · Help Desk Fundamentals</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Help-Desk Ticket Queue</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Work a morning&apos;s queue of {TICKET_SCENARIOS.length} tickets. For each one: set the
              priority, choose the best next action, and pick the clearest update to send. This is most
              of what an entry-level IT support job looks like day to day.
            </p>
          </div>
          <div className="text-left bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 space-y-1">
            <p className="font-semibold text-slate-900">How priority usually works</p>
            <p>
              <strong>Impact</strong> (how many people, how badly) × <strong>urgency</strong> (how soon it
              hurts). P1 is high on both, such as the whole business being stopped. P4 is low on both, such
              as a planned request.
            </p>
            <p className="text-xs text-slate-500">
              Every organisation defines its levels a little differently; this game uses a common version.
            </p>
          </div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            Start Game
          </button>
        </div>
      )}

      {gameState === 'PLAYING' && (
        <div className="p-6 sm:p-8 space-y-6">
          {/* Ticket */}
          <article aria-label="Current ticket" className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Inbox className="w-3.5 h-3.5" aria-hidden="true" />
                From: {ticket.from}
              </span>
              <span className="font-mono">{STEP_LABEL[step]}</span>
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-base font-semibold text-slate-900">{ticket.subject}</h3>
              <p className="text-sm text-slate-700">{ticket.body}</p>
            </div>
          </article>

          {/* Step 1: priority */}
          {step === 'priority' && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">What priority should this ticket get?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Priority">
                {TICKET_PRIORITIES.map((p) => {
                  const picked = answer === p;
                  const locked = answer !== null;
                  return (
                    <button
                      key={p}
                      type="button"
                      disabled={locked && !picked && p !== ticket.priority}
                      aria-pressed={picked}
                      onClick={() => choosePriority(p)}
                      className={optionClass(picked, p === ticket.priority, locked) + ' text-center font-semibold disabled:opacity-60'}
                    >
                      {PRIORITY_LABEL[p]}
                    </button>
                  );
                })}
              </div>
              {answer !== null && (
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-800 space-y-1">
                  <p className="font-semibold">
                    {answer === ticket.priority
                      ? `Right: ${PRIORITY_LABEL[ticket.priority]}.`
                      : `Usually ${PRIORITY_LABEL[ticket.priority]}.`}{' '}
                    {answer !== ticket.priority &&
                      priorityPoints(String(answer), ticket.priority) > 0 &&
                      'Close: partial points.'}
                  </p>
                  <p>
                    <strong>Impact:</strong> {ticket.impact}. <strong>Urgency:</strong> {ticket.urgency}.
                  </p>
                  <p>{ticket.priorityReason}</p>
                </div>
              )}
            </div>
          )}

          {/* Step 2: action */}
          {step === 'action' && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">What do you do next?</p>
              <div className="space-y-2" role="group" aria-label="Next action">
                {stableOptionOrder(ticket.id, ticket.actions.map((a) => a.label)).map((idx) => {
                  const a = ticket.actions[idx];
                  return (
                    <button
                      key={a.label}
                      type="button"
                      aria-pressed={answer === idx}
                      onClick={() => chooseAction(idx)}
                      className={optionClass(answer === idx, a.best, answer !== null)}
                    >
                      {a.label}
                    </button>
                  );
                })}
              </div>
              {typeof answer === 'number' && (
                <Feedback good={ticket.actions[answer].best} text={ticket.actions[answer].feedback} />
              )}
            </div>
          )}

          {/* Step 3: reply */}
          {step === 'reply' && (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-slate-900">Which update do you send?</p>
              <div className="space-y-2" role="group" aria-label="User update">
                {stableOptionOrder(`${ticket.id}-reply`, ticket.replies.map((r) => r.text)).map((idx) => {
                  const r = ticket.replies[idx];
                  return (
                    <button
                      key={r.text}
                      type="button"
                      aria-pressed={answer === idx}
                      onClick={() => chooseReply(idx)}
                      className={optionClass(answer === idx, r.best, answer !== null)}
                    >
                      &ldquo;{r.text}&rdquo;
                    </button>
                  );
                })}
              </div>
              {typeof answer === 'number' && (
                <Feedback good={ticket.replies[answer].best} text={ticket.replies[answer].feedback} />
              )}
            </div>
          )}

          {answer !== null && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={next}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg cursor-pointer"
              >
                {isLastStep ? 'Finish shift' : step === 'reply' ? 'Next ticket' : 'Continue'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {gameState === 'ROUND_SUMMARY' && (
        <div className="p-8 sm:p-12 max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <div
              className={`w-12 h-12 rounded-xl border flex items-center justify-center mx-auto ${
                score >= passScore
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-amber-50 border-amber-200 text-amber-700'
              }`}
            >
              {score >= passScore ? (
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              ) : (
                <XCircle className="w-6 h-6" aria-hidden="true" />
              )}
            </div>
            <p className={`text-xs font-semibold ${score >= passScore ? 'text-emerald-700' : 'text-amber-700'}`}>
              {score >= passScore
                ? 'Shift complete · +250 XP Earned'
                : `Shift complete · ${passScore} points needed to master it`}
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
              <span className="text-base font-medium text-slate-500"> / {maxScore}</span>
            </h2>
          </div>

          <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
            <caption className="sr-only">Points per ticket</caption>
            <thead className="bg-slate-50 text-xs text-slate-600">
              <tr>
                <th scope="col" className="text-left p-2.5">Ticket</th>
                <th scope="col" className="p-2.5">Priority</th>
                <th scope="col" className="p-2.5">Action</th>
                <th scope="col" className="p-2.5">Update</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {TICKET_SCENARIOS.map((t) => {
                const r = results.find((x) => x.id === t.id);
                return (
                  <tr key={t.id} className="border-t border-slate-100">
                    <th scope="row" className="text-left font-normal p-2.5 text-slate-800">{t.subject}</th>
                    <td className="text-center p-2.5">{r?.priority ?? 0}</td>
                    <td className="text-center p-2.5">{r?.action ?? 0}</td>
                    <td className="text-center p-2.5">{r?.reply ?? 0}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Play Again
            </button>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Back to Arcade
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Feedback({good, text}: {good: boolean; text: string}) {
  return (
    <p
      className={`p-3.5 rounded-lg border text-sm ${
        good ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-amber-50 border-amber-200 text-amber-950'
      }`}
    >
      <span className="font-semibold">{good ? 'Good call. ' : 'Not the best option. '}</span>
      {text}
    </p>
  );
}
