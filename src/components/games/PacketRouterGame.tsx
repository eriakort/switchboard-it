import {useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  Globe,
  Play,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {PACKET_TEMPLATES} from '../../data/gamesData';
import {NetworkPacketTemplate} from '../../types';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';
type RouteAction = 'web' | 'infra' | 'block';

interface PacketAuditItem {
  packet: NetworkPacketTemplate;
  chosen: RouteAction;
  correct: boolean;
}

interface PacketRouterGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function PacketRouterGame({
  bestScore,
  onFinishGame,
  onBack,
}: PacketRouterGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [index, setIndex] = useState(0);
  const [hp, setHp] = useState(100);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [auditLog, setAuditLog] = useState<PacketAuditItem[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lastFeedback, setLastFeedback] = useState<{
    correct: boolean;
    action: RouteAction;
    message: string;
  } | null>(null);

  const currentPacket = PACKET_TEMPLATES[index] ?? PACKET_TEMPLATES[0];
  const isInternalOrigin =
    currentPacket.sourceIp.startsWith('10.') ||
    currentPacket.sourceIp.startsWith('172.16.');

  const startGame = () => {
    sound.click();
    setGameState('PLAYING');
    setIndex(0);
    setHp(100);
    setScore(0);
    setStreak(0);
    setAuditLog([]);
    setIsTransitioning(false);
    setLastFeedback(null);
  };

  const handleRoute = (action: RouteAction) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const isCorrect = action === currentPacket.expectedAction;
    let nextHp = hp;
    let nextScore = score;

    if (isCorrect) {
      const pts = 100 + streak * 25;
      nextScore = score + pts;
      setScore(nextScore);
      setStreak((s) => s + 1);
      sound.success();
      setLastFeedback({
        correct: true,
        action,
        message: `Routed correctly (+${pts} pts): ${currentPacket.reason}`,
      });
    } else {
      nextHp = Math.max(0, hp - 20);
      setHp(nextHp);
      setStreak(0);
      sound.error();
      setLastFeedback({
        correct: false,
        action,
        message: `Security/Routing error (-20 HP): ${currentPacket.reason}`,
      });
    }

    setAuditLog((prev) => [
      ...prev,
      {packet: currentPacket, chosen: action, correct: isCorrect},
    ]);

    if (nextHp <= 0 || index + 1 >= PACKET_TEMPLATES.length) {
      const survived = nextHp > 0;
      setTimeout(() => {
        if (survived) {
          sound.victory();
        }
        setIsTransitioning(false);
        setGameState('ROUND_SUMMARY');
        onFinishGame(nextScore, survived);
      }, 750);
    } else {
      setTimeout(() => {
        setIndex((i) => i + 1);
        setIsTransitioning(false);
      }, 650);
    }
  };

  const hpStatusLabel =
    hp >= 70 ? 'STABLE' : hp >= 40 ? 'DEGRADED' : 'CRITICAL';

  const activeRouteColor = lastFeedback
    ? lastFeedback.correct
      ? '#10b981'
      : '#ef4444'
    : '#38bdf8';

  const targetBranchY =
    lastFeedback?.action === 'web'
      ? 42
      : lastFeedback?.action === 'infra'
        ? 100
        : lastFeedback?.action === 'block'
          ? 158
          : 100;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* HUD Header */}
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
          <span className="text-sm font-semibold">Packet Router</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono tabular-nums">
          <span>
            HP:{' '}
            <strong
              className={
                hp >= 70
                  ? 'text-emerald-400'
                  : hp >= 40
                    ? 'text-amber-400'
                    : 'text-red-400'
              }
            >
              {hp}/100 · {hpStatusLabel}
            </strong>
          </span>
          <span>
            Wave: <strong className="text-sky-300">{currentPacket.wave}/3</strong>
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
            <ShieldCheck className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Tier 2 Game · Networking, Ports & Firewall Defense
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Packet Router
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Act as the edge gateway firewall. Inspect 12 incoming network packets across 3 escalating waves and route legitimate traffic while dropping dangerous exposures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Route to Web App</p>
              <p className="mt-1">Clean HTTPS (443) or internal health checks (80).</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Route to Infra</p>
              <p className="mt-1">Internal DNS (53), VPN SSH (22), or private DB (5432).</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Block at Firewall</p>
              <p className="mt-1">Telnet (23), public DB/SMB scans, plaintext logins, SQLi.</p>
            </div>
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
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
            <span>
              Packet {index + 1} of {PACKET_TEMPLATES.length} · Wave {currentPacket.wave}
            </span>
            <span>Private Internal Range: 10.20.x.x / 172.16.x.x</span>
          </div>

          {/* Live Animated Gateway Packet Conduit */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono text-slate-400">
              <span>LIVE GATEWAY CONDUIT</span>
              <span>
                {isInternalOrigin ? 'TRUSTED PRIVATE SUBNET' : 'UNTRUSTED PUBLIC INTERNET'} · PORT{' '}
                {currentPacket.destPort} ({currentPacket.protocol})
              </span>
            </div>
            <svg
              viewBox="0 0 720 200"
              className="w-full h-44 sm:h-48 select-none"
              role="img"
              aria-label={`Live network conduit showing packet from ${currentPacket.sourceIp} to port ${currentPacket.destPort}`}
            >
              {/* Ingress Path: Origin -> Firewall */}
              <line
                x1="154"
                y1="100"
                x2="300"
                y2="100"
                stroke={isInternalOrigin ? '#10b981' : '#f59e0b'}
                strokeWidth="3"
                strokeDasharray="6 6"
              />

              {/* Branch Rails: Firewall -> Web / Infra / Drop */}
              <path
                d="M 426 100 C 470 100, 480 42, 530 42"
                fill="none"
                stroke={
                  lastFeedback?.action === 'web' && isTransitioning
                    ? activeRouteColor
                    : '#1e293b'
                }
                strokeWidth={lastFeedback?.action === 'web' && isTransitioning ? '3.5' : '2.5'}
              />
              <path
                d="M 426 100 L 530 100"
                fill="none"
                stroke={
                  lastFeedback?.action === 'infra' && isTransitioning
                    ? activeRouteColor
                    : '#1e293b'
                }
                strokeWidth={lastFeedback?.action === 'infra' && isTransitioning ? '3.5' : '2.5'}
              />
              <path
                d="M 426 100 C 470 100, 480 158, 530 158"
                fill="none"
                stroke={
                  lastFeedback?.action === 'block' && isTransitioning
                    ? activeRouteColor
                    : '#1e293b'
                }
                strokeWidth={lastFeedback?.action === 'block' && isTransitioning ? '3.5' : '2.5'}
              />

              {/* Animated Incoming Packet Traveling to Firewall */}
              {!isTransitioning && (
                <motion.g
                  key={`ingress-${currentPacket.id}-${index}`}
                  initial={{x: 160, y: 100, opacity: 0}}
                  animate={{x: [160, 286], y: 100, opacity: [0.3, 1]}}
                  transition={{duration: 1.4, repeat: Infinity, ease: 'easeInOut'}}
                >
                  <rect
                    x="-16"
                    y="-12"
                    width="32"
                    height="24"
                    rx="5"
                    fill={currentPacket.encrypted ? '#0284c7' : '#d97706'}
                    stroke="#f8fafc"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontFamily="IBM Plex Mono, monospace"
                    fontWeight="700"
                  >
                    :{currentPacket.destPort}
                  </text>
                </motion.g>
              )}

              {/* Animated Routed Packet on Decision */}
              {isTransitioning && lastFeedback && (
                <motion.g
                  key={`egress-${currentPacket.id}-${index}`}
                  initial={{x: 426, y: 100, opacity: 1}}
                  animate={{x: 528, y: targetBranchY, opacity: 1}}
                  transition={{duration: 0.45, ease: 'easeOut'}}
                >
                  <circle r="10" fill={activeRouteColor} stroke="#f8fafc" strokeWidth="2" />
                </motion.g>
              )}

              {/* Left Node: Source Origin */}
              <rect
                x="14"
                y="56"
                width="140"
                height="88"
                rx="10"
                fill="#0f172a"
                stroke={isInternalOrigin ? '#10b981' : '#f59e0b'}
                strokeWidth="2"
              />
              <text
                x="84"
                y="82"
                textAnchor="middle"
                fill={isInternalOrigin ? '#6ee7b7' : '#fcd34d'}
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
              >
                {isInternalOrigin ? 'INTERNAL SUBNET' : 'PUBLIC INTERNET'}
              </text>
              <text
                x="84"
                y="104"
                textAnchor="middle"
                fill="#f8fafc"
                fontSize="12"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
              >
                {currentPacket.sourceIp}
              </text>
              <text
                x="84"
                y="126"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {currentPacket.encrypted ? 'TLS Encrypted' : 'Plaintext'}
              </text>

              {/* Center Node: Edge Firewall Inspector */}
              <rect
                x="300"
                y="48"
                width="126"
                height="104"
                rx="10"
                fill="#1e293b"
                stroke="#38bdf8"
                strokeWidth="2"
              />
              <text
                x="363"
                y="76"
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
              >
                EDGE FIREWALL
              </text>
              <text
                x="363"
                y="102"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="15"
                fontFamily="IBM Plex Mono, monospace"
                fontWeight="700"
              >
                Port {currentPacket.destPort}
              </text>
              <text
                x="363"
                y="124"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="11"
                fontFamily="IBM Plex Mono, monospace"
              >
                Proto: {currentPacket.protocol}
              </text>

              {/* Right Nodes: 3 Destination Lanes */}
              <rect
                x="530"
                y="18"
                width="174"
                height="48"
                rx="8"
                fill="#0f172a"
                stroke={
                  lastFeedback?.action === 'web' && isTransitioning
                    ? activeRouteColor
                    : '#0284c7'
                }
                strokeWidth="2"
              />
              <text
                x="617"
                y="39"
                textAnchor="middle"
                fill="#38bdf8"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
              >
                Web App Lane
              </text>
              <text
                x="617"
                y="55"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                HTTPS :443 · Health :80
              </text>

              <rect
                x="530"
                y="76"
                width="174"
                height="48"
                rx="8"
                fill="#0f172a"
                stroke={
                  lastFeedback?.action === 'infra' && isTransitioning
                    ? activeRouteColor
                    : '#64748b'
                }
                strokeWidth="2"
              />
              <text
                x="617"
                y="97"
                textAnchor="middle"
                fill="#e2e8f0"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
              >
                Infra / DNS Lane
              </text>
              <text
                x="617"
                y="113"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                :53 · VPN :22 · DB :5432
              </text>

              <rect
                x="530"
                y="134"
                width="174"
                height="48"
                rx="8"
                fill="#0f172a"
                stroke={
                  lastFeedback?.action === 'block' && isTransitioning
                    ? activeRouteColor
                    : '#dc2626'
                }
                strokeWidth="2"
              />
              <text
                x="617"
                y="155"
                textAnchor="middle"
                fill="#fca5a5"
                fontSize="11"
                fontFamily="Plus Jakarta Sans, sans-serif"
                fontWeight="700"
              >
                Drop at Firewall
              </text>
              <text
                x="617"
                y="171"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="10"
                fontFamily="IBM Plex Mono, monospace"
              >
                Unsafe Ports &amp; Exploits
              </text>
            </svg>
          </div>

          {/* Incoming Packet Inspection Card */}
          <div className="bg-slate-900 text-white rounded-xl p-6 space-y-5 border border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs text-sky-400 font-mono">INCOMING PACKET HEADER</p>
                <h3 className="text-xl font-bold mt-0.5">{currentPacket.serviceName}</h3>
              </div>
              <span
                className={`text-xs font-mono font-semibold px-3 py-1 rounded-md ${
                  currentPacket.encrypted
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    : 'bg-amber-950 text-amber-300 border border-amber-800'
                }`}
              >
                {currentPacket.encrypted ? 'TLS ENCRYPTED' : 'UNENCRYPTED'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-sm tabular-nums">
              <div className="bg-slate-800/80 rounded-lg p-3.5">
                <span className="text-[11px] text-slate-400 block">Source IP</span>
                <span className="text-white font-semibold mt-0.5 block">
                  {currentPacket.sourceIp}
                </span>
              </div>
              <div className="bg-slate-800/80 rounded-lg p-3.5">
                <span className="text-[11px] text-slate-400 block">Destination Port</span>
                <span className="text-sky-300 font-semibold mt-0.5 block">
                  Port {currentPacket.destPort} ({currentPacket.protocol})
                </span>
              </div>
              <div className="bg-slate-800/80 rounded-lg p-3.5">
                <span className="text-[11px] text-slate-400 block">Network Origin</span>
                <span className="text-white font-semibold mt-0.5 block">
                  {isInternalOrigin
                    ? 'Internal Private Subnet'
                    : 'External Public Internet'}
                </span>
              </div>
            </div>

            <div className="bg-slate-950 rounded-lg p-3.5 font-mono text-xs text-slate-300 border border-slate-800">
              <span className="text-slate-500">Payload Summary: </span>
              <span>{currentPacket.payloadSummary}</span>
            </div>
          </div>

          {/* 3 Routing Decision Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              disabled={isTransitioning}
              onClick={() => handleRoute('web')}
              className="flex items-center justify-center gap-2 px-4 py-3.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              Route to Web App
            </button>
            <button
              type="button"
              disabled={isTransitioning}
              onClick={() => handleRoute('infra')}
              className="flex items-center justify-center gap-2 px-4 py-3.5 bg-slate-800 hover:bg-slate-900 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Database className="w-4 h-4" aria-hidden="true" />
              Route to Infra / DNS
            </button>
            <button
              type="button"
              disabled={isTransitioning}
              onClick={() => handleRoute('block')}
              className="flex items-center justify-center gap-2 px-4 py-3.5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              Drop at Firewall
            </button>
          </div>

          {lastFeedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm ${
                lastFeedback.correct
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-red-50 border-red-200 text-red-900'
              }`}
            >
              {lastFeedback.message}
            </div>
          )}
        </div>
      )}

      {/* State 3: Round Summary */}
      {gameState === 'ROUND_SUMMARY' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-lg mx-auto space-y-2">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-xs font-semibold text-sky-700">
              {hp > 0 ? 'Gateway Protected · +250 XP Earned' : 'Gateway Overwhelmed — Try Again'}
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span> · Remaining HP:{' '}
              <span className="tabular-nums">{hp}%</span>
            </h2>
          </div>

          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-50 px-4 py-2.5 border-b border-slate-200 text-xs font-semibold text-slate-700">
              Packet Routing Audit Log
            </div>
            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto">
              {auditLog.map((entry, idx) => (
                <div
                  key={`${entry.packet.id}-${idx}`}
                  className="px-4 py-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <span className="font-semibold text-slate-900">
                      {entry.packet.serviceName} (Port {entry.packet.destPort})
                    </span>
                    <p className="text-slate-600 mt-0.5">{entry.packet.reason}</p>
                  </div>
                  <span
                    className={`font-mono font-semibold shrink-0 ${
                      entry.correct ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {entry.correct ? 'CORRECT' : `MISSED (${entry.packet.expectedAction.toUpperCase()})`}
                  </span>
                </div>
              ))}
            </div>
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
