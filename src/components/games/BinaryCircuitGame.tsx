import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowLeft, CheckCircle2, Cpu, Play, RotateCcw, Zap} from 'lucide-react';
import {LOGIC_GATE_CHALLENGES} from '../../data/gamesData';
import {sound} from '../../utils/sound';
import {evaluateCircuit} from '../../utils/gameLogic';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

interface ByteRound {
  mode: 'byte';
  targetValue: number;
  asciiChar?: string;
  label: string;
}

export const BYTE_ROUNDS: ByteRound[] = [
  {mode: 'byte', targetValue: 13, label: 'Build Decimal 13 (Basic Binary)'},
  {mode: 'byte', targetValue: 42, label: 'Build Decimal 42 (Network Flag)'},
  {mode: 'byte', targetValue: 65, asciiChar: 'A', label: 'Encode ASCII "A" (Decimal 65)'},
  {mode: 'byte', targetValue: 73, asciiChar: 'I', label: 'Encode ASCII "I" (Decimal 73)'},
  {mode: 'byte', targetValue: 192, label: 'Build IPv4 First Octet 192 (Subnet Intro)'},
];

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

interface BinaryCircuitGameProps {
  bestScore: number;
  onFinishGame: (score: number, passed: boolean) => void;
  onBack: () => void;
}

export function BinaryCircuitGame({
  bestScore,
  onFinishGame,
  onBack,
}: BinaryCircuitGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [phase, setPhase] = useState<'bytes' | 'gates'>('bytes');
  const [roundIndex, setRoundIndex] = useState(0);
  const [bits, setBits] = useState<number[]>([0, 0, 0, 0, 0, 0, 0, 0]);
  const [switchA, setSwitchA] = useState(false);
  const [switchB, setSwitchB] = useState(false);
  const [switchC, setSwitchC] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  // Blocks re-submits while the short "correct!" pause runs, so a double-click
  // can't score twice or skip a round (and run past the end of the round list).
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    },
    []
  );

  const scheduleTransition = (fn: () => void, delay: number) => {
    setIsTransitioning(true);
    transitionTimer.current = setTimeout(() => {
      transitionTimer.current = null;
      fn();
      setIsTransitioning(false);
    }, delay);
  };

  const currentByteRound = BYTE_ROUNDS[roundIndex] ?? BYTE_ROUNDS[0];
  const currentGate = LOGIC_GATE_CHALLENGES[roundIndex] ?? LOGIC_GATE_CHALLENGES[0];

  const byteDecimal = bits.reduce(
    (sum, bit, i) => sum + bit * BIT_WEIGHTS[i],
    0
  );

  // Evaluate live Logic Gate values
  const {
    gateAOut,
    cSignal,
    output: gateBOut,
  } = evaluateCircuit(currentGate, switchA, switchB, switchC);

  const startGame = () => {
    sound.click();
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = null;
    setIsTransitioning(false);
    setGameState('PLAYING');
    setPhase('bytes');
    setRoundIndex(0);
    setBits([0, 0, 0, 0, 0, 0, 0, 0]);
    setSwitchA(false);
    setSwitchB(false);
    setSwitchC(false);
    setScore(0);
    setStreak(0);
    setShowHint(false);
    setFeedback(null);
  };

  const toggleBit = (index: number) => {
    setBits((prev) => {
      const next = [...prev];
      next[index] = next[index] === 1 ? 0 : 1;
      sound.toggle(next[index] === 1);
      return next;
    });
    setFeedback(null);
  };

  const submitByteRound = () => {
    if (isTransitioning) return;
    if (byteDecimal === currentByteRound.targetValue) {
      const earned = 120 + streak * 30;
      const newScore = score + earned;
      setScore(newScore);
      setStreak((s) => s + 1);
      sound.success();
      setFeedback(`Exact match! +${earned} pts`);

      if (roundIndex + 1 < BYTE_ROUNDS.length) {
        scheduleTransition(() => {
          setRoundIndex((i) => i + 1);
          setBits([0, 0, 0, 0, 0, 0, 0, 0]);
          setFeedback(null);
        }, 550);
      } else {
        scheduleTransition(() => {
          setPhase('gates');
          setRoundIndex(0);
          setSwitchA(false);
          setSwitchB(false);
          setSwitchC(false);
          setShowHint(false);
          setFeedback(null);
        }, 600);
      }
    } else {
      sound.error();
      setStreak(0);
      setFeedback(
        `Current value is ${byteDecimal}. Target is ${currentByteRound.targetValue}.`
      );
    }
  };

  const submitGateRound = () => {
    if (isTransitioning) return;
    if (gateBOut) {
      const earned = showHint ? 120 : 180 + streak * 30;
      const newScore = score + earned;
      setScore(newScore);
      setStreak((s) => s + 1);

      if (roundIndex + 1 < LOGIC_GATE_CHALLENGES.length) {
        sound.success();
        setFeedback(`Circuit energized! +${earned} pts`);
        scheduleTransition(() => {
          setRoundIndex((i) => i + 1);
          setSwitchA(false);
          setSwitchB(false);
          setSwitchC(false);
          setShowHint(false);
          setFeedback(null);
        }, 600);
      } else {
        sound.victory();
        setGameState('ROUND_SUMMARY');
        onFinishGame(newScore, true);
      }
    } else {
      sound.error();
      setStreak(0);
      setFeedback('Output line is still 0 (LOW). Adjust switches until Output reaches 1 (HIGH).');
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      {/* Unobtrusive Game HUD */}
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
          <span className="text-sm font-semibold">Binary & Logic Circuit</span>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono tabular-nums">
          <span>
            Phase:{' '}
            <strong className="text-sky-300">
              {phase === 'bytes' ? '8-Bit Builder' : 'Logic Gates'}
            </strong>
          </span>
          <span>
            Streak: <strong className="text-emerald-400">{streak}x</strong>
          </span>
          <span>
            Score: <strong className="text-white">{score}</strong>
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
              Tier 1 Game · Foundations & Hardware Logic
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Binary & Logic Gate Circuit
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Learn how CPUs count, store characters, and make automated decisions. First master 5 rounds of 8-bit binary encoding, then route live electrical signals through AND, OR, XOR, and NOT gates.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Part 1: Byte Builder</p>
              <p className="mt-1">Toggle powers-of-2 bit switches (128 to 1) to match target decimal & ASCII values.</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Part 2: Gate Signal Lab</p>
              <p className="mt-1">Trace boolean voltage through live SVG gates until the server output hits 1 (HIGH).</p>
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
      {gameState === 'PLAYING' && phase === 'bytes' && (
        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs text-slate-500 tabular-nums">
                Round {roundIndex + 1} of {BYTE_ROUNDS.length} · 8-Bit Binary
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {currentByteRound.label}
              </h3>
            </div>
            <div className="flex items-center gap-6 bg-slate-900 text-white px-5 py-3 rounded-lg font-mono tabular-nums">
              <div>
                <span className="text-[11px] text-slate-400 block">Target</span>
                <span className="text-lg font-bold text-sky-300">
                  {currentByteRound.targetValue}
                  {currentByteRound.asciiChar ? ` ('${currentByteRound.asciiChar}')` : ''}
                </span>
              </div>
              <div className="h-8 w-px bg-slate-700" aria-hidden="true" />
              <div>
                <span className="text-[11px] text-slate-400 block">Your Byte</span>
                <span
                  className={`text-lg font-bold ${
                    byteDecimal === currentByteRound.targetValue
                      ? 'text-emerald-400'
                      : 'text-white'
                  }`}
                >
                  {byteDecimal}
                </span>
              </div>
            </div>
          </div>

          {/* 8 Interactive Bit Switches */}
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {bits.map((bit, idx) => {
              const weight = BIT_WEIGHTS[idx];
              const isOn = bit === 1;
              return (
                <button
                  key={weight}
                  type="button"
                  onClick={() => toggleBit(idx)}
                  className={`flex flex-col items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer min-h-[112px] ${
                    isOn
                      ? 'bg-sky-600 border-sky-700 text-white shadow-sm'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isOn ? 'text-sky-100' : 'text-slate-500'
                    }`}
                  >
                    {weight}
                  </span>
                  <span className="text-2xl font-mono font-bold tabular-nums my-1">
                    {bit}
                  </span>
                  <span className="text-[11px] font-medium">
                    {isOn ? 'ON' : 'OFF'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Binary Equation */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs sm:text-sm tabular-nums text-slate-700">
            <span>Binary: {bits.join('')}</span>
            <span>
              Active Sum:{' '}
              {bits
                .map((b, i) => (b === 1 ? BIT_WEIGHTS[i] : null))
                .filter(Boolean)
                .join(' + ') || '0'}{' '}
              = {byteDecimal}
            </span>
          </div>

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                byteDecimal === currentByteRound.targetValue
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback}
            </div>
          )}

          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setBits([0, 0, 0, 0, 0, 0, 0, 0])}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Clear Bits
            </button>
            <button
              type="button"
              onClick={submitByteRound}
              disabled={isTransitioning}
              className="disabled:opacity-60 disabled:cursor-not-allowed px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Submit Byte
            </button>
          </div>
        </div>
      )}

      {gameState === 'PLAYING' && phase === 'gates' && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs text-slate-500 tabular-nums">
                Circuit {roundIndex + 1} of {LOGIC_GATE_CHALLENGES.length} ·{' '}
                {currentGate.tierLabel}
              </p>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {currentGate.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {currentGate.description}
              </p>
            </div>
            <div
              className={`px-4 py-2.5 rounded-lg border text-xs font-mono font-semibold whitespace-nowrap shrink-0 ${
                gateBOut
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-100 border-slate-200 text-slate-700'
              }`}
            >
              Output: {gateBOut ? '1 · HIGH (POWERED)' : '0 · LOW (OFF)'}
            </div>
          </div>

          {/* Interactive SVG Signal Diagram + Input Switches */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-slate-900 rounded-xl p-6 text-white">
            {/* Input Toggle Switches */}
            <div className="lg:col-span-4 space-y-3">
              {[
                {label: 'Switch A', val: switchA, set: setSwitchA},
                {label: 'Switch B', val: switchB, set: setSwitchB},
                {label: 'Switch C', val: switchC, set: setSwitchC},
              ].map((sw) => (
                <button
                  key={sw.label}
                  type="button"
                  onClick={() => {
                    sound.toggle(!sw.val);
                    sw.set(!sw.val);
                    setFeedback(null);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border font-mono text-sm transition-colors cursor-pointer ${
                    sw.val
                      ? 'bg-sky-600 border-sky-400 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <span>{sw.label}</span>
                  <span className="font-bold tabular-nums">
                    {sw.val ? '1 (ON)' : '0 (OFF)'}
                  </span>
                </button>
              ))}
            </div>

            {/* Live SVG Circuit Wiring */}
            <div className="lg:col-span-8 overflow-x-auto">
              <svg
                viewBox="0 0 540 220"
                className="w-full min-w-[440px] h-auto"
                role="img"
                aria-label="Live boolean logic gate circuit diagram"
              >
                {/* Wires from A and B to Gate A */}
                <path
                  d="M 20 45 L 150 45 L 150 65 L 180 65"
                  fill="none"
                  stroke={switchA ? '#38bdf8' : '#475569'}
                  strokeWidth="3"
                />
                <path
                  d="M 20 105 L 150 105 L 150 85 L 180 85"
                  fill="none"
                  stroke={switchB ? '#38bdf8' : '#475569'}
                  strokeWidth="3"
                />
                {/* Gate A Output to Gate B */}
                <path
                  d="M 260 75 L 320 75 L 320 110 L 340 110"
                  fill="none"
                  stroke={gateAOut ? '#34d399' : '#475569'}
                  strokeWidth="3"
                />
                {/* Wire C (optionally through NOT) to Gate B */}
                <path
                  d="M 20 175 L 180 175"
                  fill="none"
                  stroke={switchC ? '#38bdf8' : '#475569'}
                  strokeWidth="3"
                />
                <path
                  d="M 260 175 L 320 175 L 320 130 L 340 130"
                  fill="none"
                  stroke={cSignal ? '#34d399' : '#475569'}
                  strokeWidth="3"
                />
                {/* Final Output Wire */}
                <path
                  d="M 420 120 L 470 120"
                  fill="none"
                  stroke={gateBOut ? '#10b981' : '#475569'}
                  strokeWidth="4"
                />

                {/* Animated Voltage Pulses on Energized Paths */}
                {switchA && (
                  <motion.circle
                    cx={20}
                    cy={45}
                    r="4"
                    fill="#38bdf8"
                    animate={{cx: [20, 150, 180], cy: [45, 65, 65]}}
                    transition={{duration: 1.0, repeat: Infinity, ease: 'linear'}}
                  />
                )}
                {switchB && (
                  <motion.circle
                    cx={20}
                    cy={105}
                    r="4"
                    fill="#38bdf8"
                    animate={{cx: [20, 150, 180], cy: [105, 85, 85]}}
                    transition={{duration: 1.0, repeat: Infinity, ease: 'linear'}}
                  />
                )}
                {gateAOut && (
                  <motion.circle
                    cx={260}
                    cy={75}
                    r="4"
                    fill="#34d399"
                    animate={{cx: [260, 320, 340], cy: [75, 110, 110]}}
                    transition={{duration: 0.9, repeat: Infinity, ease: 'linear'}}
                  />
                )}
                {cSignal && (
                  <motion.circle
                    cx={260}
                    cy={175}
                    r="4"
                    fill="#34d399"
                    animate={{cx: [260, 320, 340], cy: [175, 130, 130]}}
                    transition={{duration: 0.9, repeat: Infinity, ease: 'linear'}}
                  />
                )}
                {gateBOut && (
                  <motion.circle
                    cx={420}
                    cy={120}
                    r="4.5"
                    fill="#10b981"
                    animate={{cx: [420, 470]}}
                    transition={{duration: 0.65, repeat: Infinity, ease: 'linear'}}
                  />
                )}

                {/* Input Labels */}
                <text x="10" y="37" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                  A = {switchA ? '1' : '0'}
                </text>
                <text x="10" y="97" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                  B = {switchB ? '1' : '0'}
                </text>
                <text x="10" y="167" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                  C = {switchC ? '1' : '0'}
                </text>

                {/* Gate A Box */}
                <rect
                  x="180"
                  y="50"
                  width="80"
                  height="50"
                  rx="8"
                  fill="#1e293b"
                  stroke={gateAOut ? '#34d399' : '#64748b'}
                  strokeWidth="2"
                />
                <text
                  x="220"
                  y="79"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="13"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {currentGate.gateA}
                </text>

                {/* Optional NOT Box on C */}
                <rect
                  x="180"
                  y="153"
                  width="80"
                  height="44"
                  rx="8"
                  fill="#1e293b"
                  stroke={cSignal ? '#34d399' : '#64748b'}
                  strokeWidth="2"
                />
                <text
                  x="220"
                  y="179"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="12"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {currentGate.invertC ? 'NOT (C)' : 'PASS (C)'}
                </text>

                {/* Final Gate B Box */}
                <rect
                  x="340"
                  y="95"
                  width="80"
                  height="50"
                  rx="8"
                  fill="#1e293b"
                  stroke={gateBOut ? '#10b981' : '#64748b'}
                  strokeWidth="2"
                />
                <text
                  x="380"
                  y="124"
                  textAnchor="middle"
                  fill="#f8fafc"
                  fontSize="13"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  {currentGate.gateB}
                </text>

                {/* Target Server Node */}
                <rect
                  x="470"
                  y="92"
                  width="60"
                  height="56"
                  rx="10"
                  fill={gateBOut ? '#065f46' : '#1e293b'}
                  stroke={gateBOut ? '#10b981' : '#64748b'}
                  strokeWidth="2"
                />
                <text
                  x="500"
                  y="117"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  NODE
                </text>
                <text
                  x="500"
                  y="134"
                  textAnchor="middle"
                  fill={gateBOut ? '#6ee7b7' : '#94a3b8'}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {gateBOut ? 'OUT: 1' : 'OUT: 0'}
                </text>
              </svg>
            </div>
          </div>

          {showHint && (
            <div className="p-3.5 rounded-lg bg-sky-50 border border-sky-200 text-xs text-sky-900">
              Hint: {currentGate.hint}
            </div>
          )}

          {feedback && (
            <div
              className={`p-3.5 rounded-lg border text-sm font-medium ${
                gateBOut
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {feedback}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowHint(true);
              }}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Show Logic Hint
            </button>
            <button
              type="button"
              onClick={submitGateRound}
              disabled={isTransitioning}
              className="disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <Zap className="w-4 h-4" aria-hidden="true" />
              Verify Circuit Output
            </button>
          </div>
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
              Circuit Mastery Complete · +250 XP Earned
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              Final Score: <span className="tabular-nums">{score}</span>
            </h2>
            <p className="text-sm text-slate-600">
              You encoded binary bytes, converted ASCII values, and routed signals through boolean logic gates.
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
