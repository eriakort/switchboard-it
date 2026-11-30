import {CheckCircle2, Cpu, Play} from 'lucide-react';
import {GameId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {ResilientImage} from './ResilientImage';
import {BinaryCircuitGame} from './games/BinaryCircuitGame';
import {CloudArchitectGame} from './games/CloudArchitectGame';
import {OutageResponderGame} from './games/OutageResponderGame';
import {PacketRouterGame} from './games/PacketRouterGame';

interface ArcadeViewProps {
  activeGameId: GameId | null;
  progress: UserProgress;
  onSelectGame: (gameId: GameId | null) => void;
  onFinishGame: (gameId: GameId, score: number, passed: boolean) => void;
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
    id: 'binary-circuit',
    tierLabel: 'Tier 1 · Introduction',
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
    image: '/src/assets/images/game_packet_router_1796048365008.jpg',
  },
  {
    id: 'outage-responder',
    tierLabel: 'Tier 2–3 · Linux & Ops',
    title: 'Outage Responder',
    subject: 'CLI Logs, Disk & Process Triage',
    description:
      'Diagnose live production outages using real Linux commands (cat, df -h, ps aux, ss, systemctl) while watching topology health recover.',
    image: '/src/assets/images/game_outage_responder_1796048365877.jpg',
  },
  {
    id: 'cloud-architect',
    tierLabel: 'Tier 3–4 · Advanced',
    title: 'Cloud Architect Sprint',
    subject: 'High Availability, Cache & FinOps',
    description:
      'Balance CDNs, Multi-AZ load balancers, Redis caches, and read replicas to survive 45k req/s spikes without blowing client budgets.',
    image: '/src/assets/images/game_cloud_architect_1796048366239.jpg',
  },
];

export function ArcadeView({
  activeGameId,
  progress,
  onSelectGame,
  onFinishGame,
}: ArcadeViewProps) {
  if (activeGameId === 'binary-circuit') {
    return (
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
    return (
      <PacketRouterGame
        bestScore={progress.highScores['packet-router']}
        onFinishGame={(score, passed) =>
          onFinishGame('packet-router', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'outage-responder') {
    return (
      <OutageResponderGame
        bestScore={progress.highScores['outage-responder']}
        onFinishGame={(score, passed) =>
          onFinishGame('outage-responder', score, passed)
        }
        onBack={() => onSelectGame(null)}
      />
    );
  }

  if (activeGameId === 'cloud-architect') {
    return (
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
            Interactive Training Games · Learn IT Mechanics by Playing
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            IT Subject Arcade
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            Every game maps directly to a real IT competency—from how CPUs read binary switches to defending firewalls, fixing Linux outages, and scaling cloud systems.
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
                    className="w-full h-52 object-cover border-b border-slate-200"
                  />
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
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-slate-600 tabular-nums">
                  Best Score: {best}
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
