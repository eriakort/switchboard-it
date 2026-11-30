import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  GitBranch,
  Play,
  RotateCcw,
} from 'lucide-react';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface IncidentRow {
  id: number;
  service: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'OPEN' | 'RESOLVED';
  latencyMs: number;
  team: string;
}

export const SAMPLE_TABLE: IncidentRow[] = [
  {id: 101, service: 'checkout-api', severity: 'HIGH', status: 'OPEN', latencyMs: 840, team: 'Platform'},
  {id: 102, service: 'auth-portal', severity: 'MEDIUM', status: 'RESOLVED', latencyMs: 42, team: 'Security'},
  {id: 103, service: 'billing-db', severity: 'HIGH', status: 'OPEN', latencyMs: 1250, team: 'Data'},
  {id: 104, service: 'cdn-edge', severity: 'LOW', status: 'RESOLVED', latencyMs: 19, team: 'Cloud'},
  {id: 105, service: 'search-index', severity: 'HIGH', status: 'OPEN', latencyMs: 690, team: 'Platform'},
];

interface SqlChallenge {
  id: string;
  prompt: string;
  targetDescription: string;
  options: {
    sql: string;
    correct: boolean;
    matchedIds: number[];
    explanation: string;
  }[];
}

export const SQL_CHALLENGES: SqlChallenge[] = [
  {
    id: 'sql-1',
    prompt: 'Filter all OPEN incidents with HIGH severity so the on-call engineer sees urgent failures only.',
    targetDescription: 'Matches rows #101, #103, #105',
    options: [
      {
        sql: "SELECT id, service FROM incidents WHERE status = 'OPEN' AND severity = 'HIGH';",
        correct: true,
        matchedIds: [101, 103, 105],
        explanation: 'Exact filter: AND requires both OPEN status and HIGH severity.',
      },
      {
        sql: "SELECT id, service FROM incidents WHERE status = 'RESOLVED';",
        correct: false,
        matchedIds: [102, 104],
        explanation: 'That returns already resolved low/medium services instead of active HIGH outages.',
      },
      {
        sql: 'SELECT * FROM incidents WHERE latency_ms < 50;',
        correct: false,
        matchedIds: [102, 104],
        explanation: 'Fast services under 50ms are healthy, not the urgent outages.',
      },
    ],
  },
  {
    id: 'sql-2',
    prompt: 'Find only the Platform team incident that is currently OPEN and exceeding 800ms latency.',
    targetDescription: 'Matches row #101 (checkout-api)',
    options: [
      {
        sql: "SELECT * FROM incidents WHERE team = 'Platform' OR latency_ms > 800;",
        correct: false,
        matchedIds: [101, 103, 105],
        explanation: 'OR matches too broadly—including billing-db (Data) and search-index (690ms).',
      },
      {
        sql: "SELECT id, service, latency_ms FROM incidents WHERE team = 'Platform' AND latency_ms > 800;",
        correct: true,
        matchedIds: [101],
        explanation: 'Precision query: isolates checkout-api (840ms) owned by Platform.',
      },
      {
        sql: "SELECT team, COUNT(*) FROM incidents GROUP BY team;",
        correct: false,
        matchedIds: [101, 102, 103, 104, 105],
        explanation: 'GROUP BY summarizes counts per team rather than isolating the slow >800ms Platform row.',
      },
    ],
  },
];

export const GIT_RESCUE_STEPS = [
  {
    id: 'branch',
    cmd: 'git checkout -b fix/timeout-config',
    detail: 'Create an isolated branch instead of editing main directly',
  },
  {
    id: 'commit',
    cmd: 'git commit -m "Increase API timeout to 5s"',
    detail: 'Record a clean, descriptive snapshot on your branch',
  },
  {
    id: 'pr',
    cmd: 'Open Pull Request & Run Automated Tests',
    detail: 'Verify CI checks pass and get peer review before merge',
  },
  {
    id: 'merge',
    cmd: 'Merge to main (Safe Production Release)',
    detail: 'Ship tested config safely with full rollback history',
  },
];

interface QueryMergeGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function QueryMergeGame({
  bestScore,
  onFinishGame,
  onBack,
}: QueryMergeGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [phase, setPhase] = useState<'sql' | 'git'>('sql');
  const [sqlIdx, setSqlIdx] = useState(0);
  const [highlightedIds, setHighlightedIds] = useState<number[]>([]);
  const [gitStepsDone, setGitStepsDone] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{ok: boolean; text: string} | null>(
    null
  );
  // Blocks re-clicks during the pause after a correct query, so a double-click
  // can't score twice or skip the next challenge.
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    },
    []
  );

  const currentSql = SQL_CHALLENGES[sqlIdx] ?? SQL_CHALLENGES[0];

  const startGame = () => {
    sound.click();
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = null;
    setIsTransitioning(false);
    setGameState('PLAYING');
    setPhase('sql');
    setSqlIdx(0);
    setHighlightedIds([]);
    setGitStepsDone([]);
    setScore(0);
    setStreak(0);
    setFeedback(null);
  };

  const handleRunSql = (opt: SqlChallenge['options'][number]) => {
    if (isTransitioning) return;
    setHighlightedIds(opt.matchedIds);
    if (opt.correct) {
      const pts = 160 + streak * 30;
      const nextScore = score + pts;
      setScore(nextScore);
      setStreak((s) => s + 1);
      sound.success();
      setFeedback({ok: true, text: `${opt.explanation} (+${pts} pts)`});

      setIsTransitioning(true);
      transitionTimer.current = setTimeout(() => {
        transitionTimer.current = null;
        setIsTransitioning(false);
        if (sqlIdx + 1 < SQL_CHALLENGES.length) {
          setSqlIdx((i) => i + 1);
          setHighlightedIds([]);
          setFeedback(null);
        } else {
          setPhase('git');
          setHighlightedIds([]);
          setFeedback(null);
        }
      }, 950);
    } else {
      sound.error();
      setStreak(0);
      setFeedback({ok: false, text: opt.explanation});
    }
  };

  const handlePickGitStep = (stepId: string) => {
    if (gitStepsDone.includes(stepId)) return;
    const expected = GIT_RESCUE_STEPS[gitStepsDone.length];
    if (stepId === expected.id) {
      const pts = 140 + streak * 25;
      const nextScore = score + pts;
      const nextDone = [...gitStepsDone, stepId];
      setScore(nextScore);
      setStreak((s) => s + 1);
      setGitStepsDone(nextDone);
      sound.success();
      setFeedback({
        ok: true,
        text: `Executed ${expected.cmd} (+${pts} pts)`,
      });

      if (nextDone.length === GIT_RESCUE_STEPS.length) {
        setTimeout(() => {
          sound.victory();
          setGameState('ROUND_SUMMARY');
          onFinishGame(nextScore, true);
        }, 850);
      }
    } else {
      sound.error();
      setStreak(0);
      setFeedback({
        ok: false,
        text: 'Unsafe order! Follow standard Git workflow: Branch -> Commit -> Pull Request -> Merge.',
      });
    }
  };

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
          <span className="text-sm font-semibold">Query &amp; Merge Lab</span>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          <span>
            Phase:{' '}
            <strong className="text-sky-300">
              {phase === 'sql' ? '1. SQL Query' : '2. Git Release'}
            </strong>
          </span>
          <span>
            Streak: <strong className="text-emerald-400">{streak}x</strong>
          </span>
          <span>
            Score: <strong>{score}</strong>
          </span>
          <span className="text-slate-400">Best: {Math.max(bestScore, score)}</span>
        </div>
      </div>

      {/* State 1: Title Menu */}
      {gameState === 'TITLE_MENU' && (
        <div className="p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center mx-auto">
            <Database className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Tier 2 Game · SQL Analytics &amp; Git Version Control
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Query &amp; Merge Lab
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Query live incident records with precision SQL filters, then ship a safe configuration fix using an animated Git branch and Pull Request workflow.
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

      {/* State 2A: SQL Query Builder */}
      {gameState === 'PLAYING' && phase === 'sql' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-sky-800 tabular-nums">
                SQL Challenge {sqlIdx + 1} of {SQL_CHALLENGES.length} · {currentSql.targetDescription}
              </p>
              <p className="text-base font-bold text-slate-900 mt-1">
                {currentSql.prompt}
              </p>
            </div>
          </div>

          {/* Live Relational Database Table */}
          <div className="border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left text-xs font-mono tabular-nums">
              <thead className="bg-slate-900 text-slate-200">
                <tr>
                  <th className="px-4 py-3">id</th>
                  <th className="px-4 py-3">service</th>
                  <th className="px-4 py-3">severity</th>
                  <th className="px-4 py-3">status</th>
                  <th className="px-4 py-3">latency_ms</th>
                  <th className="px-4 py-3">team</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {SAMPLE_TABLE.map((row) => {
                  const isMatched = highlightedIds.includes(row.id);
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors ${
                        isMatched ? 'bg-sky-50 font-semibold text-slate-900' : 'bg-white text-slate-700'
                      }`}
                    >
                      <td className="px-4 py-2.5">{row.id}</td>
                      <td className="px-4 py-2.5">{row.service}</td>
                      <td className="px-4 py-2.5">{row.severity}</td>
                      <td className="px-4 py-2.5">{row.status}</td>
                      <td className="px-4 py-2.5">{row.latencyMs}</td>
                      <td className="px-4 py-2.5">{row.team}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Query Choices */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-700">
              Select the SQL Query to Execute
            </p>
            {currentSql.options.map((opt) => (
              <button
                key={opt.sql}
                type="button"
                onClick={() => handleRunSql(opt)}
                disabled={isTransitioning}
                className="disabled:opacity-60 disabled:cursor-not-allowed w-full text-left p-4 rounded-xl border border-slate-200 hover:border-sky-600 bg-slate-950 text-sky-200 font-mono text-xs sm:text-sm transition-colors cursor-pointer"
              >
                {opt.sql}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      )}

      {/* State 2B: Animated Git Branch & Merge */}
      {gameState === 'PLAYING' && phase === 'git' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-sky-800">
                Part 2: Ship a Safe Production Config Fix with Git
              </p>
              <p className="text-base font-bold text-slate-900 mt-1">
                Execute the 4 Git steps in safe order without pushing untested edits straight to main.
              </p>
            </div>
            <GitBranch className="w-6 h-6 text-sky-700 shrink-0" aria-hidden="true" />
          </div>

          {/* Live Animated Git Commit Graph */}
          <div className="bg-slate-900 rounded-xl p-5 text-white overflow-x-auto">
            <svg
              viewBox="0 0 620 150"
              className="w-full min-w-[500px] h-auto"
              role="img"
              aria-label="Animated Git branch and Pull Request merge diagram"
            >
              {/* Main branch line */}
              <line x1="40" y1="45" x2="570" y2="45" stroke="#475569" strokeWidth="4" />
              {/* Feature branch line */}
              <path
                d="M 140 45 C 170 45 170 110 210 110 L 420 110 C 460 110 460 45 495 45"
                fill="none"
                stroke={gitStepsDone.length >= 1 ? '#38bdf8' : '#334155'}
                strokeWidth="3.5"
              />
              {/* Main nodes */}
              <circle cx="65" cy="45" r="10" fill="#10b981" />
              <circle cx="140" cy="45" r="10" fill="#10b981" />
              <text x="65" y="24" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                main (v1.0)
              </text>

              {/* Feature branch commit */}
              <motion.circle
                cx="260"
                cy="110"
                r="10"
                fill={gitStepsDone.length >= 2 ? '#38bdf8' : '#334155'}
                animate={{scale: gitStepsDone.length >= 2 ? 1.15 : 1}}
              />
              <text x="260" y="136" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
                fix/timeout-config
              </text>

              {/* PR Verified node */}
              <motion.circle
                cx="390"
                cy="110"
                r="10"
                fill={gitStepsDone.length >= 3 ? '#fbbf24' : '#334155'}
                animate={{scale: gitStepsDone.length >= 3 ? 1.15 : 1}}
              />
              <text x="390" y="136" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
                CI + PR Check
              </text>

              {/* Safe Merge to Main */}
              <motion.circle
                cx="515"
                cy="45"
                r="12"
                fill={gitStepsDone.length >= 4 ? '#10b981' : '#334155'}
                animate={{scale: gitStepsDone.length >= 4 ? 1.2 : 1}}
              />
              <text x="515" y="24" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
                {gitStepsDone.length >= 4 ? 'RELEASED v1.1' : 'Target: main'}
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              GIT_RESCUE_STEPS[2],
              GIT_RESCUE_STEPS[0],
              GIT_RESCUE_STEPS[3],
              GIT_RESCUE_STEPS[1],
            ].map((step) => {
              const used = gitStepsDone.includes(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  disabled={used}
                  onClick={() => handlePickGitStep(step.id)}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    used
                      ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-white border-slate-200 hover:border-sky-600 text-slate-900'
                  }`}
                >
                  <p className="text-xs font-mono font-semibold text-sky-700">
                    {step.cmd}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">{step.detail}</p>
                </button>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                feedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              sound.click();
              setGitStepsDone([]);
              setFeedback(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Git Sequence
          </button>
        </div>
      )}

      {/* State 3: Summary */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="p-8 sm:p-12 max-w-xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-emerald-700">
              SQL &amp; Git Mastery Complete · +250 XP Earned
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              You isolated production incidents with SQL queries and deployed a peer-reviewed Git branch safely into main.
            </p>
          </div>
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
