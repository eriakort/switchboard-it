import {useState} from 'react';
import {motion} from 'motion/react';
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  Play,
  Server,
} from 'lucide-react';
import {CLOUD_SCENARIOS} from '../../data/gamesData';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface StackConfig {
  waf: boolean;
  cdn: boolean;
  multiAzLb: boolean;
  computeNodes: number; // 1 to 6
  redisCache: boolean;
  readReplica: boolean;
}

const DEFAULT_STACK: StackConfig = {
  waf: false,
  cdn: false,
  multiAzLb: false,
  computeNodes: 1,
  redisCache: false,
  readReplica: false,
};

interface CloudArchitectGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function CloudArchitectGame({
  bestScore,
  onFinishGame,
  onBack,
}: CloudArchitectGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stack, setStack] = useState<StackConfig>(DEFAULT_STACK);
  const [loadTested, setLoadTested] = useState(false);
  const [testPassed, setTestPassed] = useState(false);
  const [score, setScore] = useState(0);

  const scenario = CLOUD_SCENARIOS[scenarioIdx] ?? CLOUD_SCENARIOS[0];

  // Deterministic live engineering math
  const monthlyCost =
    180 + // Base Primary DB + Core VPC
    (stack.waf ? 140 : 0) +
    (stack.cdn ? 160 : 0) +
    (stack.multiAzLb ? 220 : 0) +
    stack.computeNodes * 190 +
    (stack.redisCache ? 260 : 0) +
    (stack.readReplica ? 310 : 0);

  const rpsCapacity =
    Math.round(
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

  const meetsRps = rpsCapacity >= scenario.targetRps;
  const meetsLatency = latencyMs <= scenario.maxLatencyMs;
  const meetsUptime = availability >= scenario.minAvailability;
  const meetsBudget = monthlyCost <= scenario.maxMonthlyBudget;
  const meetsSecurity = !scenario.requiresSecurityWaf || stack.waf;

  const startGame = () => {
    sound.click();
    setScenarioIdx(0);
    setStack(DEFAULT_STACK);
    setLoadTested(false);
    setTestPassed(false);
    setScore(0);
    setGameState('PLAYING');
  };

  const runLoadTest = () => {
    setLoadTested(true);
    const passedAll =
      meetsRps && meetsLatency && meetsUptime && meetsBudget && meetsSecurity;
    setTestPassed(passedAll);

    if (passedAll) {
      sound.success();
      const budgetHeadroomBonus = Math.max(
        0,
        Math.round((scenario.maxMonthlyBudget - monthlyCost) * 0.4)
      );
      setScore((s) => s + 350 + budgetHeadroomBonus);
    } else {
      sound.error();
    }
  };

  const nextScenario = () => {
    if (scenarioIdx + 1 < CLOUD_SCENARIOS.length) {
      sound.click();
      setScenarioIdx((i) => i + 1);
      setStack(DEFAULT_STACK);
      setLoadTested(false);
      setTestPassed(false);
    } else {
      sound.victory();
      setGameState('ROUND_SUMMARY');
      onFinishGame(score, true);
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
          <span className="text-sm font-semibold">Cloud Architect Sprint</span>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          <span>
            Contract:{' '}
            <strong className="text-sky-300">
              {scenarioIdx + 1}/{CLOUD_SCENARIOS.length}
            </strong>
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
            <Server className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Tier 3–4 Game · Cloud Architecture, Scale & Cost Trade-offs
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Cloud Architect Sprint
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Design resilient cloud stacks under strict latency, uptime, throughput, and monthly budget constraints. Toggle caching, load balancing, WAF, and replicas—then run a live load test.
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
          {/* Client Brief */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-medium text-sky-700">
              {scenario.difficulty} Contract · Client SLA Specification
            </p>
            <h3 className="text-xl font-bold text-slate-900">{scenario.title}</h3>
            <p className="text-sm text-slate-700">{scenario.clientBrief}</p>
          </div>

          {/* Live SLA Telemetry Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 font-mono tabular-nums">
            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-[11px] text-slate-500 block">Capacity (RPS)</span>
              <span className="text-base font-bold text-slate-900">
                {rpsCapacity.toLocaleString()}/s
              </span>
              <span
                className={`text-[11px] block mt-0.5 ${
                  meetsRps ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                Target ≥ {scenario.targetRps.toLocaleString()} ({meetsRps ? 'PASS' : 'LOW'})
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-[11px] text-slate-500 block">p95 Latency</span>
              <span className="text-base font-bold text-slate-900">{latencyMs} ms</span>
              <span
                className={`text-[11px] block mt-0.5 ${
                  meetsLatency ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                Max ≤ {scenario.maxLatencyMs} ms ({meetsLatency ? 'PASS' : 'SLOW'})
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-[11px] text-slate-500 block">Availability</span>
              <span className="text-base font-bold text-slate-900">{availability}%</span>
              <span
                className={`text-[11px] block mt-0.5 ${
                  meetsUptime ? 'text-emerald-700' : 'text-amber-700'
                }`}
              >
                Min ≥ {scenario.minAvailability}% ({meetsUptime ? 'PASS' : 'RISK'})
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-[11px] text-slate-500 block">Monthly Cost</span>
              <span className="text-base font-bold text-slate-900">${monthlyCost}</span>
              <span
                className={`text-[11px] block mt-0.5 ${
                  meetsBudget ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                Cap ≤ ${scenario.maxMonthlyBudget} ({meetsBudget ? 'OK' : 'OVER'})
              </span>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-3.5">
              <span className="text-[11px] text-slate-500 block">Edge WAF</span>
              <span className="text-base font-bold text-slate-900">
                {stack.waf ? 'Active' : 'Disabled'}
              </span>
              <span
                className={`text-[11px] block mt-0.5 ${
                  meetsSecurity ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {meetsSecurity ? 'PASS · PROTECTED' : 'REQUIRED'}
              </span>
            </div>
          </div>

          {/* Two-Zone Sandbox: Architecture Canvas + Control Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Architecture Diagram */}
            <div className="lg:col-span-7 bg-slate-900 rounded-xl p-5 text-white">
              <p className="text-xs font-mono text-slate-400 mb-3">
                LIVE CLOUD TOPOLOGY BLUEPRINT
              </p>
              <svg
                viewBox="0 0 600 260"
                className="w-full h-auto"
                role="img"
                aria-label="Interactive cloud architecture topology diagram"
              >
                {/* Connecting Flow Lines */}
                <line x1="80" y1="130" x2="155" y2="130" stroke={stack.waf || stack.cdn ? '#38bdf8' : '#475569'} strokeWidth="2.5" />
                <line x1="255" y1="130" x2="315" y2="130" stroke={stack.multiAzLb ? '#10b981' : '#38bdf8'} strokeWidth="2.5" />
                <line x1="415" y1="130" x2="475" y2="90" stroke={stack.redisCache ? '#34d399' : '#334155'} strokeWidth="2.5" strokeDasharray={stack.redisCache ? undefined : '5 5'} />
                <line x1="415" y1="130" x2="475" y2="185" stroke={stack.readReplica ? '#38bdf8' : '#f59e0b'} strokeWidth="2.5" />

                {/* Animated Traffic Pulse: Edge -> Compute */}
                <motion.circle
                  cy={130}
                  r="4.5"
                  fill={stack.cdn ? '#34d399' : '#38bdf8'}
                  animate={{cx: [110, 315]}}
                  transition={{
                    duration: Math.max(0.55, 1.3 - stack.computeNodes * 0.1),
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />

                {/* Animated Traffic Pulse: Compute -> Redis Cache (when enabled) */}
                {stack.redisCache && (
                  <motion.circle
                    r="4.5"
                    fill="#34d399"
                    animate={{cx: [415, 475], cy: [130, 86]}}
                    transition={{duration: 0.75, repeat: Infinity, ease: 'easeOut'}}
                  />
                )}

                {/* Animated Traffic Pulse: Compute -> DB */}
                <motion.circle
                  r="4.5"
                  fill={stack.redisCache || stack.readReplica ? '#38bdf8' : '#f59e0b'}
                  animate={{cx: [415, 475], cy: [130, 182]}}
                  transition={{
                    duration: stack.redisCache ? 1.7 : 0.85,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />

                {/* Edge Node: WAF + CDN */}
                <rect
                  x="15"
                  y="90"
                  width="95"
                  height="80"
                  rx="8"
                  fill={stack.waf || stack.cdn ? '#0c4a6e' : '#1e293b'}
                  stroke={stack.waf && stack.cdn ? '#38bdf8' : '#64748b'}
                  strokeWidth="2"
                />
                <text x="62" y="122" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  EDGE
                </text>
                <text x="62" y="140" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
                  {stack.waf ? 'WAF ON' : 'NO WAF'}
                </text>
                <text x="62" y="155" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
                  {stack.cdn ? 'CDN ON' : 'NO CDN'}
                </text>

                {/* Load Balancer */}
                <rect
                  x="155"
                  y="95"
                  width="100"
                  height="70"
                  rx="8"
                  fill={stack.multiAzLb ? '#065f46' : '#1e293b'}
                  stroke={stack.multiAzLb ? '#10b981' : '#64748b'}
                  strokeWidth="2"
                />
                <text x="205" y="126" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  GATEWAY
                </text>
                <text x="205" y="144" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                  {stack.multiAzLb ? 'Multi-AZ LB' : 'Single Route'}
                </text>

                {/* Compute Cluster */}
                <rect
                  x="315"
                  y="85"
                  width="100"
                  height="90"
                  rx="8"
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />
                <text x="365" y="118" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  COMPUTE
                </text>
                <text x="365" y="138" textAnchor="middle" fill="#38bdf8" fontSize="13" fontWeight="bold" fontFamily="monospace">
                  {stack.computeNodes}x Nodes
                </text>
                <text x="365" y="156" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                  ${stack.computeNodes * 190}/mo
                </text>

                {/* Redis Cache */}
                <rect
                  x="475"
                  y="45"
                  width="110"
                  height="65"
                  rx="8"
                  fill={stack.redisCache ? '#065f46' : '#1e293b'}
                  stroke={stack.redisCache ? '#10b981' : '#475569'}
                  strokeWidth="2"
                />
                <text x="530" y="74" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  REDIS CACHE
                </text>
                <text x="530" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                  {stack.redisCache ? 'ACTIVE ($260)' : 'BYPASSED'}
                </text>

                {/* Database + Replica */}
                <rect
                  x="475"
                  y="145"
                  width="110"
                  height="75"
                  rx="8"
                  fill={stack.readReplica ? '#0c4a6e' : '#1e293b'}
                  stroke={stack.readReplica ? '#38bdf8' : '#64748b'}
                  strokeWidth="2"
                />
                <text x="530" y="176" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  POSTGRES DB
                </text>
                <text x="530" y="194" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                  {stack.readReplica ? 'Primary + Replica' : 'Primary Only'}
                </text>
              </svg>
            </div>

            {/* Infrastructure Control Deck */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
              <p className="text-xs font-semibold text-slate-800">
                Toggle & Scale Infrastructure Layers
              </p>

              {/* Compute Slider */}
              <div className="bg-white border border-slate-200 rounded-lg p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-800">
                  <label htmlFor="compute-nodes-slider">
                    Compute App Nodes
                  </label>
                  <span className="font-mono tabular-nums text-sky-700">
                    {stack.computeNodes} nodes (${stack.computeNodes * 190}/mo)
                  </span>
                </div>
                <input
                  id="compute-nodes-slider"
                  type="range"
                  min={1}
                  max={6}
                  value={stack.computeNodes}
                  onChange={(e) => {
                    sound.click();
                    setLoadTested(false);
                    setStack((s) => ({
                      ...s,
                      computeNodes: Number(e.target.value),
                    }));
                  }}
                  className="w-full accent-sky-600 cursor-pointer"
                />
              </div>

              {/* Layer Toggles */}
              <div className="space-y-2">
                {(
                  [
                    {key: 'waf', label: 'Edge WAF Firewall', price: '$140/mo'},
                    {key: 'cdn', label: 'Global Asset CDN', price: '$160/mo'},
                    {key: 'multiAzLb', label: 'Multi-AZ Load Balancer', price: '$220/mo'},
                    {key: 'redisCache', label: 'Redis In-Memory Cache', price: '$260/mo'},
                    {key: 'readReplica', label: 'DB Read Replica', price: '$310/mo'},
                  ] as const
                ).map((item) => {
                  const enabled = stack[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        sound.toggle(!enabled);
                        setLoadTested(false);
                        setStack((s) => ({...s, [item.key]: !enabled}));
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                        enabled
                          ? 'bg-sky-50 border-sky-600 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono tabular-nums">
                        {enabled ? `ON · ${item.price}` : `OFF · +${item.price}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={runLoadTest}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <Activity className="w-4 h-4" aria-hidden="true" />
                Run Load Test
              </button>
            </div>
          </div>

          {loadTested && (
            <div
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                testPassed
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="space-y-1 text-sm">
                <p className="font-semibold">
                  {testPassed
                    ? 'Load Test Passed — All SLA & Budget Targets Met'
                    : 'Load Test Failed — Adjust Architecture Trade-offs'}
                </p>
                <p className="text-xs">
                  {testPassed
                    ? scenario.insight
                    : 'Inspect the red/amber metrics above (Capacity, Latency, Availability, Budget, or WAF) and rebalance your stack.'}
                </p>
              </div>
              {testPassed && (
                <button
                  type="button"
                  onClick={nextScenario}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {scenarioIdx + 1 < CLOUD_SCENARIOS.length
                    ? 'Next Contract'
                    : 'Finish Sprint'}
                </button>
              )}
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
              Cloud Architecture Mastery · +250 XP Earned
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              You balanced throughput, tail latency, 99.99% availability, security, and monthly FinOps budgets across both production contracts.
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
