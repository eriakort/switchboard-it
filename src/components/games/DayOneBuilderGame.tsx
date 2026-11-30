import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowLeft, CheckCircle2, Cpu, Play, RotateCcw} from 'lucide-react';
import {sound} from '../../utils/sound';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface HardwareSlot {
  id: 'cpu' | 'ram' | 'ssd' | 'psu' | 'nic';
  name: string;
  clue: string;
}

export const HARDWARE_SLOTS: HardwareSlot[] = [
  {
    id: 'psu',
    name: 'Power Supply (PSU)',
    clue: 'Converts wall AC power into safe, steady DC power for every internal component.',
  },
  {
    id: 'cpu',
    name: 'Processor (CPU)',
    clue: 'The system brain that executes calculations and app instructions billions of times per second.',
  },
  {
    id: 'ram',
    name: 'Memory (RAM)',
    clue: 'Fast, temporary workspace holding open browser tabs and active programs (clears on reboot).',
  },
  {
    id: 'ssd',
    name: 'Solid State Drive (SSD)',
    clue: 'Permanent storage where the Operating System and saved files remain safe when powered off.',
  },
  {
    id: 'nic',
    name: 'Network Card (Wi-Fi / NIC)',
    clue: 'Connects the computer to your local router and the wider internet.',
  },
];

export const CLICK_SEQUENCE = [
  {
    id: 'dhcp',
    title: 'DHCP Local IP',
    detail: 'Laptop receives 192.168.1.42 from the local router',
  },
  {
    id: 'dns',
    title: 'DNS Lookup',
    detail: 'Converts "portal.org" into numeric IP 93.184.216.34',
  },
  {
    id: 'router',
    title: 'Router HTTPS Forward',
    detail: 'Sends encrypted Port 443 request out to the internet',
  },
  {
    id: 'server',
    title: 'Web Server Response',
    detail: 'Returns page data back to your browser screen',
  },
];

interface DayOneBuilderGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function DayOneBuilderGame({
  bestScore,
  onFinishGame,
  onBack,
}: DayOneBuilderGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [phase, setPhase] = useState<'hardware' | 'network'>('hardware');
  const [clueIndex, setClueIndex] = useState(0);
  const [installedParts, setInstalledParts] = useState<string[]>([]);
  const [sequenceOrder, setSequenceOrder] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeClue = HARDWARE_SLOTS[clueIndex] ?? HARDWARE_SLOTS[0];

  const startGame = () => {
    sound.click();
    setGameState('PLAYING');
    setPhase('hardware');
    setClueIndex(0);
    setInstalledParts([]);
    setSequenceOrder([]);
    setScore(0);
    setStreak(0);
    setFeedback(null);
  };

  const handleInstallPart = (partId: string) => {
    if (installedParts.includes(partId)) return;

    if (partId === activeClue.id) {
      const pts = 100 + streak * 25;
      const nextScore = score + pts;
      setScore(nextScore);
      setStreak((s) => s + 1);
      const nextInstalled = [...installedParts, partId];
      setInstalledParts(nextInstalled);
      sound.success();
      setFeedback(`Installed ${activeClue.name}! +${pts} pts`);

      if (clueIndex + 1 < HARDWARE_SLOTS.length) {
        setTimeout(() => {
          setClueIndex((i) => i + 1);
          setFeedback(null);
        }, 550);
      } else {
        setTimeout(() => {
          setPhase('network');
          setFeedback(null);
        }, 700);
      }
    } else {
      sound.error();
      setStreak(0);
      setFeedback('Not that slot—re-read the functional clue and click the matching board component.');
    }
  };

  const handlePickStep = (stepId: string) => {
    if (sequenceOrder.includes(stepId)) return;
    const expectedStep = CLICK_SEQUENCE[sequenceOrder.length];

    if (stepId === expectedStep.id) {
      const pts = 120 + streak * 20;
      const nextScore = score + pts;
      setScore(nextScore);
      setStreak((s) => s + 1);
      const nextSeq = [...sequenceOrder, stepId];
      setSequenceOrder(nextSeq);
      sound.success();
      setFeedback(`Step ${nextSeq.length} connected: ${expectedStep.title} (+${pts} pts)`);

      if (nextSeq.length === CLICK_SEQUENCE.length) {
        setTimeout(() => {
          sound.victory();
          setGameState('ROUND_SUMMARY');
          onFinishGame(nextScore, true);
        }, 900);
      }
    } else {
      sound.error();
      setStreak(0);
      setFeedback(
        `Out of sequence! Think chronologically: first get a local IP (DHCP), then look up the name (DNS), then route out, then receive the page.`
      );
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
          <span className="text-sm font-semibold">PC &amp; Request Builder</span>
        </div>

        <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
          <span>
            Stage:{' '}
            <strong className="text-sky-300">
              {phase === 'hardware' ? '1. Hardware Board' : '2. Click Journey'}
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
            <Cpu className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Day 1 Beginner Game · Zero Experience Required
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              PC &amp; Request Builder
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Assemble a working computer on a live animated motherboard, then wire the 4 real-world network steps that happen every time you click a web link.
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

      {/* State 2A: Hardware Assembly */}
      {gameState === 'PLAYING' && phase === 'hardware' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-sky-800 tabular-nums">
                Component {clueIndex + 1} of {HARDWARE_SLOTS.length} · Click the matching slot below
              </p>
              <p className="text-base font-bold text-slate-900 mt-1">
                &ldquo;{activeClue.clue}&rdquo;
              </p>
            </div>
            <span className="text-xs font-mono text-sky-700 tabular-nums shrink-0">
              Installed: {installedParts.length}/{HARDWARE_SLOTS.length}
            </span>
          </div>

          {/* Interactive Animated Motherboard Schematic + Clickable Slots */}
          <div className="bg-slate-900 rounded-xl p-5 sm:p-6 text-white space-y-5">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
              <svg
                viewBox="0 0 680 185"
                className="w-full min-w-[540px] h-auto select-none"
                role="img"
                aria-label="Interactive motherboard schematic lighting up power and data buses as components install"
              >
                {/* Copper Motherboard Traces */}
                {/* PSU -> CPU Power Rail */}
                <line
                  x1="130"
                  y1="92"
                  x2="265"
                  y2="92"
                  stroke={installedParts.includes('psu') ? '#f59e0b' : '#1e293b'}
                  strokeWidth="4"
                />
                {installedParts.includes('psu') && (
                  <motion.circle
                    cx={130}
                    cy={92}
                    r="5"
                    fill="#fbbf24"
                    animate={{cx: [130, 265]}}
                    transition={{duration: 1.1, repeat: Infinity, ease: 'linear'}}
                  />
                )}

                {/* CPU -> RAM Fast Memory Bus */}
                <path
                  d="M 395 72 L 490 46"
                  fill="none"
                  stroke={
                    installedParts.includes('cpu') && installedParts.includes('ram')
                      ? '#38bdf8'
                      : '#1e293b'
                  }
                  strokeWidth="3.5"
                />
                {installedParts.includes('cpu') && installedParts.includes('ram') && (
                  <motion.circle
                    cx={395}
                    cy={72}
                    r="4.5"
                    fill="#38bdf8"
                    animate={{cx: [395, 490, 395], cy: [72, 46, 72]}}
                    transition={{duration: 1.0, repeat: Infinity, ease: 'easeInOut'}}
                  />
                )}

                {/* CPU -> SSD Storage Bus */}
                <path
                  d="M 395 112 L 490 138"
                  fill="none"
                  stroke={
                    installedParts.includes('cpu') && installedParts.includes('ssd')
                      ? '#10b981'
                      : '#1e293b'
                  }
                  strokeWidth="3.5"
                />
                {installedParts.includes('cpu') && installedParts.includes('ssd') && (
                  <motion.circle
                    cx={490}
                    cy={138}
                    r="4.5"
                    fill="#10b981"
                    animate={{cx: [490, 395], cy: [138, 112]}}
                    transition={{duration: 1.4, repeat: Infinity, ease: 'linear'}}
                  />
                )}

                {/* CPU -> NIC Network Line */}
                <line
                  x1="330"
                  y1="132"
                  x2="330"
                  y2="165"
                  stroke={
                    installedParts.includes('cpu') && installedParts.includes('nic')
                      ? '#38bdf8'
                      : '#1e293b'
                  }
                  strokeWidth="3"
                />

                {/* PSU Node */}
                <rect
                  x="20"
                  y="56"
                  width="115"
                  height="72"
                  rx="9"
                  fill={installedParts.includes('psu') ? '#451a03' : '#0f172a'}
                  stroke={installedParts.includes('psu') ? '#f59e0b' : '#334155'}
                  strokeWidth="2"
                />
                <text x="77" y="88" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
                  PSU POWER
                </text>
                <text x="77" y="106" textAnchor="middle" fill={installedParts.includes('psu') ? '#fcd34d' : '#64748b'} fontSize="9.5" fontFamily="monospace">
                  {installedParts.includes('psu') ? 'DC ONLINE' : 'EMPTY'}
                </text>

                {/* CPU Socket (Center) */}
                <rect
                  x="265"
                  y="50"
                  width="130"
                  height="84"
                  rx="10"
                  fill={installedParts.includes('cpu') ? '#0c4a6e' : '#0f172a'}
                  stroke={installedParts.includes('cpu') ? '#38bdf8' : '#334155'}
                  strokeWidth="2"
                />
                <text x="330" y="86" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
                  CPU BRAIN
                </text>
                <text x="330" y="106" textAnchor="middle" fill={installedParts.includes('cpu') ? '#bae6fd' : '#64748b'} fontSize="9.5" fontFamily="monospace">
                  {installedParts.includes('cpu') ? 'EXECUTING' : 'EMPTY SOCKET'}
                </text>

                {/* RAM DIMM Slot */}
                <rect
                  x="490"
                  y="16"
                  width="168"
                  height="56"
                  rx="8"
                  fill={installedParts.includes('ram') ? '#082f49' : '#0f172a'}
                  stroke={installedParts.includes('ram') ? '#38bdf8' : '#334155'}
                  strokeWidth="2"
                />
                <text x="574" y="42" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  RAM MEMORY
                </text>
                <text x="574" y="58" textAnchor="middle" fill={installedParts.includes('ram') ? '#7dd3fc' : '#64748b'} fontSize="9.5" fontFamily="monospace">
                  {installedParts.includes('ram') ? 'WORKSPACE READY' : 'EMPTY SLOT'}
                </text>

                {/* SSD Drive Bay */}
                <rect
                  x="490"
                  y="110"
                  width="168"
                  height="56"
                  rx="8"
                  fill={installedParts.includes('ssd') ? '#064e3b' : '#0f172a'}
                  stroke={installedParts.includes('ssd') ? '#10b981' : '#334155'}
                  strokeWidth="2"
                />
                <text x="574" y="136" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
                  SSD STORAGE
                </text>
                <text x="574" y="152" textAnchor="middle" fill={installedParts.includes('ssd') ? '#6ee7b7' : '#64748b'} fontSize="9.5" fontFamily="monospace">
                  {installedParts.includes('ssd') ? 'OS & FILES SAVED' : 'EMPTY BAY'}
                </text>

                {/* NIC Adapter Indicator */}
                <rect
                  x="240"
                  y="150"
                  width="180"
                  height="28"
                  rx="6"
                  fill={installedParts.includes('nic') ? '#064e3b' : '#0f172a'}
                  stroke={installedParts.includes('nic') ? '#10b981' : '#334155'}
                  strokeWidth="1.5"
                />
                <text x="330" y="168" textAnchor="middle" fill={installedParts.includes('nic') ? '#6ee7b7' : '#64748b'} fontSize="10" fontWeight="bold" fontFamily="monospace">
                  {installedParts.includes('nic') ? 'NIC: WI-FI / ETHERNET READY' : 'NIC CARD SLOT EMPTY'}
                </text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {HARDWARE_SLOTS.map((slot) => {
                const isInstalled = installedParts.includes(slot.id);
                return (
                  <motion.button
                    key={slot.id}
                    type="button"
                    whileTap={{scale: 0.97}}
                    onClick={() => handleInstallPart(slot.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer min-h-[112px] flex flex-col justify-between ${
                      isInstalled
                        ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100'
                        : 'bg-slate-800 border-slate-700 hover:border-sky-400 text-white'
                    }`}
                  >
                    <span className="text-[11px] font-mono uppercase text-slate-400">
                      {isInstalled ? 'INSTALLED' : 'EMPTY SLOT'}
                    </span>
                    <span className="text-sm font-bold">{slot.name}</span>
                    <span className="text-[11px] font-mono text-sky-300">
                      {isInstalled ? 'BUS ACTIVE' : 'Click to Install'}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Animated Bus Status Line */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-mono text-slate-400">
                MOTHERBOARD POWER &amp; DATA BUS
              </span>
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500"
                  animate={{
                    width: `${(installedParts.length / HARDWARE_SLOTS.length) * 100}%`,
                  }}
                  transition={{duration: 0.35}}
                />
              </div>
              <span className="text-xs font-mono tabular-nums text-emerald-400">
                {Math.round((installedParts.length / HARDWARE_SLOTS.length) * 100)}% READY
              </span>
            </div>
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                feedback.startsWith('Installed')
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback}
            </div>
          )}
        </div>
      )}

      {/* State 2B: Network Click Sequence */}
      {gameState === 'PLAYING' && phase === 'network' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="bg-sky-50 border border-sky-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-sky-800">
                Part 2: Route Your First Click in Chronological Order
              </p>
              <p className="text-base font-bold text-slate-900 mt-1">
                Click steps 1 through 4 in the exact order a webpage loads.
              </p>
            </div>
            <span className="text-xs font-mono text-sky-700 tabular-nums shrink-0">
              Step {sequenceOrder.length}/4 Connected
            </span>
          </div>

          {/* Live Animated Request Pipeline SVG */}
          <div className="bg-slate-900 rounded-xl p-5 text-white space-y-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
              <svg
                viewBox="0 0 660 120"
                className="w-full min-w-[520px] h-auto select-none"
                role="img"
                aria-label="Animated web click journey tracing DHCP, DNS, Router HTTPS, and Server Response"
              >
                <line x1="85" y1="60" x2="575" y2="60" stroke="#1e293b" strokeWidth="4" />
                {sequenceOrder.length > 0 && (
                  <motion.line
                    x1="85"
                    y1="60"
                    y2="60"
                    stroke="#10b981"
                    strokeWidth="4"
                    animate={{
                      x2:
                        sequenceOrder.length === 1
                          ? 190
                          : sequenceOrder.length === 2
                            ? 330
                            : sequenceOrder.length === 3
                              ? 470
                              : 575,
                    }}
                    transition={{duration: 0.45, ease: 'easeOut'}}
                  />
                )}
                {sequenceOrder.length > 0 && (
                  <motion.circle
                    cx={85}
                    cy={60}
                    r="6"
                    fill="#38bdf8"
                    animate={{
                      cx: [
                        85,
                        sequenceOrder.length === 1
                          ? 190
                          : sequenceOrder.length === 2
                            ? 330
                            : sequenceOrder.length === 3
                              ? 470
                              : 575,
                      ],
                    }}
                    transition={{duration: 1.4, repeat: Infinity, ease: 'easeInOut'}}
                  />
                )}

                {[0, 1, 2, 3].map((slotIdx) => {
                  const cx = 95 + slotIdx * 155;
                  const filledId = sequenceOrder[slotIdx];
                  const filledStep = CLICK_SEQUENCE.find((s) => s.id === filledId);
                  return (
                    <g key={slotIdx}>
                      <rect
                        x={cx - 65}
                        y="26"
                        width="130"
                        height="68"
                        rx="9"
                        fill={filledStep ? '#064e3b' : '#0f172a'}
                        stroke={filledStep ? '#10b981' : '#334155'}
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y="52"
                        textAnchor="middle"
                        fill={filledStep ? '#6ee7b7' : '#64748b'}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        HOP 0{slotIdx + 1}
                      </text>
                      <text
                        x={cx}
                        y="72"
                        textAnchor="middle"
                        fill={filledStep ? '#ffffff' : '#64748b'}
                        fontSize="10.5"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {filledStep ? filledStep.title.split(' ')[0] : 'Waiting...'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((slotIdx) => {
                const filledId = sequenceOrder[slotIdx];
                const filledStep = CLICK_SEQUENCE.find((s) => s.id === filledId);
                return (
                  <div
                    key={slotIdx}
                    className={`p-3.5 rounded-xl border font-mono ${
                      filledStep
                        ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    <span className="text-[11px] block">HOP 0{slotIdx + 1}</span>
                    <span className="text-xs font-bold text-white block mt-1">
                      {filledStep ? filledStep.title : 'Waiting...'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shuffled Choice Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[CLICK_SEQUENCE[2], CLICK_SEQUENCE[0], CLICK_SEQUENCE[3], CLICK_SEQUENCE[1]].map(
              (item) => {
                const used = sequenceOrder.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={used}
                    onClick={() => handlePickStep(item.id)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      used
                        ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-white border-slate-200 hover:border-sky-600 text-slate-900'
                    }`}
                  >
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="text-xs text-slate-600 mt-1">{item.detail}</p>
                  </button>
                );
              }
            )}
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                feedback.startsWith('Step')
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              sound.click();
              setSequenceOrder([]);
              setFeedback(null);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Route Sequence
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
              Day 1 Foundations Complete · +250 XP Earned
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              You assembled core computer hardware and traced a real web request from DHCP and DNS to the remote server.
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
