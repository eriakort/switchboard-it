import {FormEvent, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Play,
  Terminal,
} from 'lucide-react';
import {OUTAGE_SCENARIOS} from '../../data/gamesData';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface TerminalLine {
  type: 'cmd' | 'out' | 'success' | 'error';
  text: string;
}

interface OutageResponderGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function OutageResponderGame({
  bestScore,
  onFinishGame,
  onBack,
}: OutageResponderGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [commandInput, setCommandInput] = useState('');
  const [logs, setLogs] = useState<TerminalLine[]>([]);
  const [hintLevel, setHintLevel] = useState(0);
  const [commandsUsed, setCommandsUsed] = useState(0);
  const [score, setScore] = useState(0);
  const [resolvedCurrent, setResolvedCurrent] = useState(false);

  const scenario = OUTAGE_SCENARIOS[scenarioIdx] ?? OUTAGE_SCENARIOS[0];

  const initScenario = (idx: number) => {
    const sc = OUTAGE_SCENARIOS[idx];
    setScenarioIdx(idx);
    setResolvedCurrent(false);
    setHintLevel(0);
    setCommandsUsed(0);
    setCommandInput('');
    setLogs([
      {
        type: 'out',
        text: `Alert opened: ${sc.title}`,
      },
      {
        type: 'out',
        text: `Symptom: ${sc.symptom}`,
      },
      {
        type: 'out',
        text: 'Type "help" or click a diagnostic command below to investigate.',
      },
    ]);
  };

  const startGame = () => {
    sound.click();
    setScore(0);
    setGameState('PLAYING');
    initScenario(0);
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd || resolvedCurrent) return;

    const nextLogs: TerminalLine[] = [...logs, {type: 'cmd', text: `$ ${cmd}`}];

    if (cmd === 'clear') {
      sound.click();
      setLogs([]);
      setCommandInput('');
      return;
    }

    if (cmd === 'help') {
      sound.click();
      nextLogs.push({
        type: 'out',
        text: `Available helpers: ${scenario.quickCommands.join('  |  ')}  |  clear`,
      });
      setLogs(nextLogs);
      setCommandInput('');
      return;
    }

    setCommandsUsed((c) => c + 1);

    if (cmd === scenario.fixCommand) {
      sound.success();
      const earned = Math.max(120, 320 - hintLevel * 40 - commandsUsed * 15);
      const nextScore = score + earned;
      setScore(nextScore);
      setResolvedCurrent(true);
      nextLogs.push({
        type: 'success',
        text: `[RESOLVED] ${scenario.successMessage} (+${earned} pts)`,
      });
      setLogs(nextLogs);
      setCommandInput('');
      return;
    }

    const matchedOutput = scenario.commandOutputs[cmd];
    if (matchedOutput) {
      sound.click();
      nextLogs.push({type: 'out', text: matchedOutput});
    } else {
      sound.error();
      nextLogs.push({
        type: 'error',
        text: `bash: "${cmd}" produced no match in this incident sandbox. Try "help" or a quick command.`,
      });
    }

    setLogs(nextLogs);
    setCommandInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(commandInput);
  };

  const handleNextIncident = () => {
    if (scenarioIdx + 1 < OUTAGE_SCENARIOS.length) {
      sound.click();
      initScenario(scenarioIdx + 1);
    } else {
      sound.victory();
      setGameState('ROUND_SUMMARY');
      onFinishGame(score, true);
    }
  };

  const topology = resolvedCurrent
    ? {dns: 'nominal', gateway: 'nominal', app: 'nominal', db: 'nominal'}
    : scenario.initialTopology;

  const nodeStyle = (status: string) => {
    if (status === 'nominal') {
      return {
        border: 'border-emerald-500 bg-emerald-950/60 text-emerald-200',
        stroke: '#10b981',
        fill: '#064e3b',
        label: 'NOMINAL',
      };
    }
    if (status === 'degraded') {
      return {
        border: 'border-amber-500 bg-amber-950/60 text-amber-200',
        stroke: '#f59e0b',
        fill: '#451a03',
        label: 'DEGRADED',
      };
    }
    return {
      border: 'border-red-500 bg-red-950/70 text-red-200',
      stroke: '#ef4444',
      fill: '#450a0a',
      label: 'DOWN',
    };
  };

  // Determine how far traffic travels cleanly before hitting a degraded/down tier
  const firstBrokenIndex = (
    [topology.dns, topology.gateway, topology.app, topology.db] as const
  ).findIndex((st) => st !== 'nominal');
  const maxReachX =
    firstBrokenIndex === -1
      ? 575
      : firstBrokenIndex === 0
        ? 95
        : firstBrokenIndex === 1
          ? 245
          : firstBrokenIndex === 2
            ? 405
            : 575;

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
          <span className="text-sm font-semibold">Outage Responder</span>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          <span>
            Incident:{' '}
            <strong className="text-sky-300">
              {scenarioIdx + 1}/{OUTAGE_SCENARIOS.length}
            </strong>
          </span>
          <span>
            Commands: <strong>{commandsUsed}</strong>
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
            <Terminal className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Tier 2–3 Game · Linux CLI & Production Troubleshooting
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Outage Responder
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Step into the on-call hot seat across 3 real production incidents. Read system logs, inspect ports, disk usage, and CPU processes, and run the exact Linux command to restore service.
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

      {/* State 2: Active Play */}
      {gameState === 'PLAYING' && (
        <div className="p-6 sm:p-8 space-y-6">
          {/* Incident Brief & Live Topology */}
          <div className="bg-slate-900 text-white rounded-xl p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs text-sky-400">
                  {scenario.difficulty} Incident · Service: {scenario.affectedService}
                </p>
                <h3 className="text-lg font-bold mt-0.5">{scenario.title}</h3>
              </div>
              <span
                className={`text-xs font-mono font-semibold px-3 py-1 rounded-md self-start ${
                  resolvedCurrent
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                    : 'bg-red-950 text-red-300 border border-red-800'
                }`}
              >
                {resolvedCurrent ? 'SERVICE RESTORED' : 'INCIDENT ACTIVE'}
              </span>
            </div>

            <p className="text-sm text-slate-300">{scenario.symptom}</p>

            {/* Live Animated Request Flow Topology SVG */}
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
              <svg
                viewBox="0 0 660 112"
                className="w-full min-w-[520px] h-auto select-none"
                role="img"
                aria-label="Live production topology showing request flow and failing tier"
              >
                <line x1="85" y1="56" x2="575" y2="56" stroke="#1e293b" strokeWidth="4" />
                <line
                  x1="85"
                  y1="56"
                  x2={maxReachX}
                  y2="56"
                  stroke={firstBrokenIndex === -1 ? '#10b981' : '#f59e0b'}
                  strokeWidth="4"
                />
                <motion.circle
                  key={`${scenario.id}-${resolvedCurrent}`}
                  cy={56}
                  r="6"
                  fill={firstBrokenIndex === -1 ? '#10b981' : '#ef4444'}
                  animate={
                    firstBrokenIndex === -1
                      ? {cx: [85, 575]}
                      : {cx: [85, maxReachX, Math.max(85, maxReachX - 35)]}
                  }
                  transition={{duration: 1.5, repeat: Infinity, ease: 'easeInOut'}}
                />

                {(
                  [
                    {key: 'dns', title: '1. DNS', cx: 95},
                    {key: 'gateway', title: '2. NGINX', cx: 250},
                    {key: 'app', title: '3. APP API', cx: 410},
                    {key: 'db', title: '4. POSTGRES', cx: 565},
                  ] as const
                ).map((node) => {
                  const st = nodeStyle(topology[node.key]);
                  return (
                    <g key={node.key}>
                      <rect
                        x={node.cx - 64}
                        y="22"
                        width="128"
                        height="68"
                        rx="9"
                        fill={st.fill}
                        stroke={st.stroke}
                        strokeWidth="2"
                      />
                      <text
                        x={node.cx}
                        y="50"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="11"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {node.title}
                      </text>
                      <text
                        x={node.cx}
                        y="70"
                        textAnchor="middle"
                        fill={st.stroke}
                        fontSize="9.5"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {st.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Interactive Terminal */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden text-slate-100">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>oncall@prod-bastion:~</span>
              <span>Linux Troubleshooting Shell</span>
            </div>

            <div className="p-4 h-60 overflow-y-auto font-mono text-xs sm:text-sm space-y-2 leading-relaxed">
              {logs.map((entry, i) => (
                <pre
                  key={i}
                  className={`whitespace-pre-wrap font-mono ${
                    entry.type === 'cmd'
                      ? 'text-sky-300 font-semibold'
                      : entry.type === 'success'
                        ? 'text-emerald-400 font-semibold'
                        : entry.type === 'error'
                          ? 'text-amber-400'
                          : 'text-slate-300'
                  }`}
                >
                  {entry.text}
                </pre>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-4 py-3 bg-slate-900 border-t border-slate-800"
            >
              <span className="font-mono text-sky-400 text-sm">$</span>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                disabled={resolvedCurrent}
                placeholder={
                  resolvedCurrent
                    ? 'Incident resolved — click Next Incident below'
                    : 'Type a Linux command (or click a helper below)...'
                }
                className="flex-1 bg-transparent text-sm font-mono text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={resolvedCurrent}
                className="px-3.5 py-1.5 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-700 text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
              >
                Run
              </button>
            </form>
          </div>

          {/* Clickable Quick Command Helpers (Zero dead-end for newcomers) */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Quick Command Helpers (Click to Run)
            </p>
            <div className="flex flex-wrap gap-2">
              {scenario.quickCommands.map((qCmd) => (
                <button
                  key={qCmd}
                  type="button"
                  disabled={resolvedCurrent}
                  onClick={() => runCommand(qCmd)}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-800 font-mono text-xs rounded-md border border-slate-200 transition-colors cursor-pointer"
                >
                  {qCmd}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Tier Hint System & Next Control */}
          {hintLevel > 0 && (
            <div className="p-3.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900 space-y-1">
              {scenario.hints.slice(0, hintLevel).map((h, i) => (
                <p key={h}>
                  Hint {i + 1}: {h}
                </p>
              ))}
            </div>
          )}

          {resolvedCurrent && (
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-semibold">Root Cause Verified</p>
                <p className="text-xs text-emerald-900 mt-0.5">
                  {scenario.rootCauseSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNextIncident}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                {scenarioIdx + 1 < OUTAGE_SCENARIOS.length
                  ? 'Next Incident'
                  : 'Complete Shift'}
              </button>
            </div>
          )}

          {!resolvedCurrent && (
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setHintLevel((h) => Math.min(3, h + 1));
                }}
                disabled={hintLevel >= 3}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 disabled:opacity-40 cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {hintLevel === 0
                  ? 'Need a Hint? (Tier 1 of 3)'
                  : hintLevel < 3
                    ? `Reveal Next Hint (${hintLevel}/3)`
                    : 'All Hints Shown'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* State 3: Round Summary */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="p-8 sm:p-12 max-w-xl mx-auto text-center space-y-6">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold text-emerald-700">
              All 3 Outages Resolved · +250 XP Earned
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              You diagnosed a crashed upstream service, cleared a 100%-full database disk, and terminated a runaway CPU process using real Linux workflows.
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
