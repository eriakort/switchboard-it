import {lazy, Suspense, type ReactNode} from 'react';
import {motion} from 'motion/react';
import {CheckCircle2, Compass, Cpu, Database, Headset, Layers, Play} from 'lucide-react';
import cloudArchitectImg from '../assets/images/game-cloud-architect.webp';
import outageResponderImg from '../assets/images/game-outage-responder.webp';
import packetRouterImg from '../assets/images/game-packet-router.webp';
import {getBackgroundBridge} from '../data/backgroundBridges';
import {REAL_LABS} from '../data/realLabs';
import {GameId, NavigateFn, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {labCheckKey} from '../utils/storage';
import {RealLabPanel} from './RealLabPanel';
import {ResilientImage} from './ResilientImage';

// Each game is downloaded only when it is opened.
const BinaryCircuitGame = lazy(() => import('./games/BinaryCircuitGame').then((m) => ({default: m.BinaryCircuitGame})));
const CloudArchitectGame = lazy(() => import('./games/CloudArchitectGame').then((m) => ({default: m.CloudArchitectGame})));
const DayOneBuilderGame = lazy(() => import('./games/DayOneBuilderGame').then((m) => ({default: m.DayOneBuilderGame})));
const OutageResponderGame = lazy(() => import('./games/OutageResponderGame').then((m) => ({default: m.OutageResponderGame})));
const PacketRouterGame = lazy(() => import('./games/PacketRouterGame').then((m) => ({default: m.PacketRouterGame})));
const QueryMergeGame = lazy(() => import('./games/QueryMergeGame').then((m) => ({default: m.QueryMergeGame})));
const TicketQueueGame = lazy(() => import('./games/TicketQueueGame').then((m) => ({default: m.TicketQueueGame})));

interface ArcadeViewProps {
  activeGameId: GameId | null;
  progress: UserProgress;
  onSelectGame: (gameId: GameId | null) => void;
  onFinishGame: (gameId: GameId, score: number, passed: boolean) => void;
  onToggleLabCheck: (key: string) => void;
  onNavigate: NavigateFn;
}

interface GameCatalogItem {
  id: GameId;
  tierLabel: string;
  title: string;
  subject: string;
  description: string;
  image?: string;
}

const GAME_CATALOG: GameCatalogItem[] = [
  {
    id: 'day1-builder',
    tierLabel: 'Day 1 · Absolute Beginning',
    title: 'PC & Request Builder',
    subject: 'Hardware Slots & First Click Flow',
    description:
      'Start here with zero experience: install CPU, RAM, SSD, and NIC onto an animated motherboard, then wire DHCP and DNS to load a webpage.',
  },
  {
    id: 'ticket-queue',
    tierLabel: 'Day 1–Tier 1 · Help Desk',
    title: 'Help-Desk Ticket Queue',
    subject: 'Priority, Next Steps & User Updates',
    description:
      'Work a real-feeling morning queue: decide what is urgent, choose the right next step, and write updates people actually understand.',
  },
  {
    id: 'binary-circuit',
    tierLabel: 'Tier 1 · Foundations',
    title: 'Binary & Logic Circuit',
    subject: 'Bits, ASCII & Boolean Gates',
    description:
      'Toggle 8-bit hardware switches to encode decimal & ASCII values, then wire signals through live AND, OR, XOR, and NOT gates.',
  },
  {
    id: 'packet-router',
    tierLabel: 'Tier 2 · Networking',
    title: 'Packet Router',
    subject: 'Ports, Subnets & Firewall Defense',
    description:
      'Inspect incoming packet headers across 3 escalating waves—forwarding valid HTTPS/DNS traffic while dropping brute-force & SQLi attacks.',
    image: packetRouterImg,
  },
  {
    id: 'query-merge',
    tierLabel: 'Tier 2 · Data & Git',
    title: 'Query & Merge Lab',
    subject: 'SQL Filtering & Git Branch Releases',
    description:
      'Run precision SQL queries against live incident tables, then deploy a safe production configuration fix using Git branches and Pull Requests.',
  },
  {
    id: 'outage-responder',
    tierLabel: 'Tier 2–3 · Linux & Ops',
    title: 'Outage Responder',
    subject: 'CLI Logs, Disk & Process Triage',
    description:
      'Diagnose live production outages using real Linux commands (cat, df -h, ps aux, ss, systemctl) while watching topology health recover.',
    image: outageResponderImg,
  },
  {
    id: 'cloud-architect',
    tierLabel: 'Tier 3–4 · Advanced',
    title: 'Cloud Architect Sprint',
    subject: 'High Availability, Cache & FinOps',
    description:
      'Balance CDNs, Multi-AZ load balancers, Redis caches, and read replicas to survive 45k req/s spikes without blowing client budgets.',
    image: cloudArchitectImg,
  },
];

export function ArcadeView({
  activeGameId,
  progress,
  onSelectGame,
  onFinishGame,
  onToggleLabCheck,
  onNavigate,
}: ArcadeViewProps) {
  const bridge = getBackgroundBridge(progress.selectedBackgroundId);

  // Every game is followed by its "now do it for real" lab.
  const withLab = (gameId: GameId, game: ReactNode) => {
    const gameBridge = bridge ? bridge.gameBridges[gameId] : null;
    return (
      <div className="space-y-8">
        {bridge && gameBridge && (
          <section className="bg-sky-50 border border-sky-200 rounded-xl p-4 sm:p-5 space-y-1">
            <p className="text-xs font-semibold text-sky-800 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
              Connect the Dots · {bridge.shortLabel} Lens
            </p>
            <p className="text-sm text-slate-800">{gameBridge.whyThisFitsYou}</p>
            <p className="text-xs text-slate-600">
              <span className="font-semibold text-slate-700">Familiar scenario:</span>{' '}
              {gameBridge.familiarScenario}
            </p>
          </section>
        )}
        <Suspense
          fallback={
            <div
              role="status"
              className="h-96 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-sm text-slate-500"
            >
              Loading game…
            </div>
          }
        >
          {game}
        </Suspense>
        <RealLabPanel
          lab={REAL_LABS[gameId]}
          labChecks={progress.labChecks}
          onToggleLabCheck={onToggleLabCheck}
          onNavigate={onNavigate}
        />
      </div>
    );
  };

  if (activeGameId === 'day1-builder') {
    return withLab(
      'day1-builder',
      <DayOneBuilderGame
        bestScore={progress.highScores['day1-builder']}
        onFinishGame={(score, passed) =>
          onFinishGame('day1-builder', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'binary-circuit') {
    return withLab(
      'binary-circuit',
      <BinaryCircuitGame
        bestScore={progress.highScores['binary-circuit']}
        onFinishGame={(score, passed) =>
          onFinishGame('binary-circuit', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'packet-router') {
    return withLab(
      'packet-router',
      <PacketRouterGame
        bestScore={progress.highScores['packet-router']}
        onFinishGame={(score, passed) =>
          onFinishGame('packet-router', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'query-merge') {
    return withLab(
      'query-merge',
      <QueryMergeGame
        bestScore={progress.highScores['query-merge']}
        onFinishGame={(score, passed) =>
          onFinishGame('query-merge', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'outage-responder') {
    return withLab(
      'outage-responder',
      <OutageResponderGame
        bestScore={progress.highScores['outage-responder']}
        onFinishGame={(score, passed) =>
          onFinishGame('outage-responder', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'ticket-queue') {
    return withLab(
      'ticket-queue',
      <TicketQueueGame
        bestScore={progress.highScores['ticket-queue']}
        onFinishGame={(score, passed) => onFinishGame('ticket-queue', score, passed)}
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'cloud-architect') {
    return withLab(
      'cloud-architect',
      <CloudArchitectGame
        bestScore={progress.highScores['cloud-architect']}
        onFinishGame={(score, passed) =>
          onFinishGame('cloud-architect', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  return (
    <div className="space-y-8">
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-700 mb-1">
            Interactive Training Games · Day 1 Beginner to Cloud Scale
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            IT Subject Arcade
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {bridge
              ? `Tailored for ${bridge.shortLabel} (${bridge.familiarAnchor}): every simulation below connects to scenarios you already know.`
              : 'Start with PC & Request Builder on Day 1, then advance through binary circuits, packet routing, SQL & Git workflows, Linux outage triage, and cloud architecture.'}
          </p>
        </div>
        <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
          {progress.completedGames.length} / {GAME_CATALOG.length} Games Mastered
        </span>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GAME_CATALOG.map((game) => {
          const mastered = progress.completedGames.includes(game.id);
          const best = progress.highScores[game.id];
          const gameBridge = bridge ? bridge.gameBridges[game.id] : null;

          return (
            <article
              key={game.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {game.image ? (
                  <ResilientImage
                    src={game.image}
                    alt={`${game.title} isometric technical artwork`}
                    fallbackTitle={game.title}
                    width={1200}
                    height={896}
                    className="w-full h-52 object-cover border-b border-slate-200"
                  />
                ) : game.id === 'day1-builder' ? (
                  <div className="w-full h-52 bg-slate-900 border-b border-slate-800 p-6 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs font-mono text-sky-300">
                      <span>DAY 1 HARDWARE &amp; CLICK FLOW</span>
                      <Layers className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    </div>
                    <svg
                      viewBox="0 0 420 90"
                      className="w-full h-24"
                      role="img"
                      aria-label="Animated Day 1 hardware and network flow preview"
                    >
                      <line x1="50" y1="45" x2="370" y2="45" stroke="#334155" strokeWidth="4" />
                      <motion.circle
                        cx={50}
                        cy={45}
                        r="6"
                        fill="#38bdf8"
                        animate={{cx: [50, 370]}}
                        transition={{duration: 2, repeat: Infinity, ease: 'linear'}}
                      />
                      {[
                        {x: 20, label: 'CPU'},
                        {x: 120, label: 'RAM'},
                        {x: 225, label: 'DHCP'},
                        {x: 330, label: 'DNS'},
                      ].map((node) => (
                        <g key={node.label}>
                          <rect
                            x={node.x}
                            y="24"
                            width="68"
                            height="42"
                            rx="8"
                            fill="#0f172a"
                            stroke="#38bdf8"
                            strokeWidth="1.5"
                          />
                          <text
                            x={node.x + 34}
                            y="49"
                            textAnchor="middle"
                            fill="#fff"
                            fontSize="11"
                            fontWeight="bold"
                            fontFamily="monospace"
                          >
                            {node.label}
                          </text>
                        </g>
                      ))}
                    </svg>
                    <p className="text-xs font-mono text-slate-400">
                      Build a PC + Trace Your First Web Request
                    </p>
                  </div>
                ) : game.id === 'ticket-queue' ? (
                  <div className="w-full h-52 bg-slate-900 border-b border-slate-800 p-6 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs font-mono text-sky-300">
                      <span>INCOMING QUEUE</span>
                      <Headset className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    </div>
                    <ul className="space-y-1.5 text-xs font-mono" aria-hidden="true">
                      {[
                        ['P1', 'Checkout down for all customers', 'bg-rose-500'],
                        ['P2', 'CEO laptop offline, meeting at 10', 'bg-amber-500'],
                        ['P3', 'Floor 3 printer jammed', 'bg-sky-500'],
                      ].map(([p, text, color]) => (
                        <li key={p} className="flex items-center gap-2">
                          <span className={`px-1.5 py-0.5 rounded ${color} text-slate-950 font-bold`}>{p}</span>
                          <span className="text-slate-300 truncate">{text}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs font-mono text-slate-400">Triage · Act · Communicate</p>
                  </div>
                ) : game.id === 'query-merge' ? (
                  <div className="w-full h-52 bg-slate-900 border-b border-slate-800 p-6 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs font-mono text-sky-300">
                      <span>SQL QUERIES &amp; GIT MERGE FLOW</span>
                      <Database className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    </div>
                    <svg
                      viewBox="0 0 420 90"
                      className="w-full h-24"
                      role="img"
                      aria-label="Animated Git branch and merge preview"
                    >
                      <line x1="30" y1="30" x2="390" y2="30" stroke="#475569" strokeWidth="3.5" />
                      <path
                        d="M 100 30 C 130 30 130 68 165 68 L 285 68 C 320 68 320 30 350 30"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="3"
                      />
                      <motion.circle
                        cx={100}
                        cy={30}
                        r="5.5"
                        fill="#10b981"
                        animate={{cx: [100, 225, 350], cy: [30, 68, 30]}}
                        transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
                      />
                      <circle cx="60" cy="30" r="7" fill="#10b981" />
                      <circle cx="225" cy="68" r="7" fill="#38bdf8" />
                      <circle cx="360" cy="30" r="8" fill="#10b981" />
                    </svg>
                    <p className="text-xs font-mono text-slate-400">
                      Filter Incident Tables + Ship Safe Pull Requests
                    </p>
                  </div>
                ) : (
                  <div className="w-full h-52 bg-slate-900 border-b border-slate-800 p-6 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between text-xs font-mono text-sky-300">
                      <span>01001001 01010100</span>
                      <Cpu className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    </div>
                    <div className="grid grid-cols-8 gap-1.5 font-mono text-center">
                      {[128, 64, 32, 16, 8, 4, 2, 1].map((w, idx) => (
                        <div
                          key={w}
                          className={`py-2 rounded border text-xs tabular-nums ${
                            idx === 1 || idx === 7
                              ? 'bg-sky-600 border-sky-400 text-white'
                              : 'bg-slate-800 border-slate-700 text-slate-400'
                          }`}
                        >
                          {idx === 1 || idx === 7 ? '1' : '0'}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs font-mono text-slate-400">
                      64 + 1 = 65 (ASCII &apos;A&apos;) · Interactive Bit &amp; Gate Lab
                    </p>
                  </div>
                )}

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {game.tierLabel} · {game.subject}
                    </span>
                    {mastered && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Mastered
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{game.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {game.description}
                  </p>
                  {bridge && gameBridge && (
                    <div className="bg-sky-50 border border-sky-200 rounded-lg p-3 space-y-1 text-xs mt-2">
                      <p className="font-semibold text-sky-800 flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                        From {bridge.shortLabel}
                      </p>
                      <p className="text-slate-800 leading-relaxed">{gameBridge.whyThisFitsYou}</p>
                      <p className="text-slate-600">
                        <span className="font-semibold text-slate-700">Anchor:</span>{' '}
                        {gameBridge.familiarScenario}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-600 tabular-nums space-x-3">
                  <span>Best Score: {best}</span>
                  <span>
                    Real lab:{' '}
                    {
                      REAL_LABS[game.id].checks.filter(
                        (c) => progress.labChecks[labCheckKey(game.id, c.id)]
                      ).length
                    }
                    /{REAL_LABS[game.id].checks.length}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onSelectGame(game.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Launch Game
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
