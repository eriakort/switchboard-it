import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {Pause, Play, RotateCcw} from 'lucide-react';
import {IllustrationId} from '../types';
import {sound} from '../utils/sound';

/* 1. INSIDE A COMPUTER: HARDWARE BUS ANIMATION */
export function HardwareBusAnimation() {
  const [mode, setMode] = useState<'boot' | 'browsing' | 'overload'>('browsing');

  const modeDetails = {
    boot: {
      title: 'Boot Sequence',
      caption:
        'PSU energizes the motherboard. CPU loads the Operating System from permanent SSD storage into fast RAM.',
      ramUsage: 32,
      cpuLoad: 48,
      busSpeed: 1.6,
      ramStatus: '32% USED · LOADING OS',
      accent: '#38bdf8',
    },
    browsing: {
      title: 'Normal Multitasking',
      caption:
        'Active apps sit comfortably in RAM. CPU fetches instructions rapidly over the memory bus with zero lag.',
      ramUsage: 58,
      cpuLoad: 34,
      busSpeed: 1.1,
      ramStatus: '58% USED · SMOOTH',
      accent: '#10b981',
    },
    overload: {
      title: 'RAM Full (Swap Slowdown)',
      caption:
        'Too many open tabs fill RAM to 98%. The OS must spill active data onto slower SSD swap storage, causing stutter.',
      ramUsage: 98,
      cpuLoad: 89,
      busSpeed: 2.8,
      ramStatus: '98% FULL · SWAPPING TO SSD',
      accent: '#f59e0b',
    },
  }[mode];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            INTERACTIVE HARDWARE SIMULATION
          </p>
          <h3 className="text-lg font-bold text-white mt-0.5">
            {modeDetails.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {(
            [
              {id: 'boot', label: 'Power On / Boot'},
              {id: 'browsing', label: 'Normal Apps'},
              {id: 'overload', label: 'RAM Full (Lag)'},
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                sound.click();
                setMode(item.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                mode === item.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prominent Animated Motherboard SVG */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 270"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated computer hardware bus showing PSU, CPU, RAM, and SSD data flow"
        >
          {/* Motherboard Traces */}
          <path
            d="M 110 135 L 245 135"
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 305 100 L 305 68 L 445 68"
            fill="none"
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 305 170 L 305 202 L 445 202"
            fill="none"
            stroke="#334155"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 525 105 L 525 165"
            fill="none"
            stroke={mode === 'overload' ? '#f59e0b' : '#334155'}
            strokeWidth="4"
            strokeDasharray="6 6"
          />

          {/* Animated Power Pulse PSU -> CPU */}
          <motion.circle
            r="5"
            fill="#38bdf8"
            animate={{cx: [115, 240], opacity: [0.3, 1, 0.3]}}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: 'linear',
            }}
            cy={135}
          />

          {/* Animated Instruction Pulses CPU <-> RAM */}
          <motion.circle
            r="6"
            fill={modeDetails.accent}
            animate={{
              cx: [305, 305, 445, 305, 305],
              cy: [100, 68, 68, 68, 100],
            }}
            transition={{
              duration: modeDetails.busSpeed,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Animated Storage Pulses SSD -> RAM / CPU */}
          <motion.circle
            r="5.5"
            fill={mode === 'overload' ? '#f59e0b' : '#38bdf8'}
            animate={{
              cx: [445, 305, 305],
              cy: [202, 202, 170],
              opacity: mode === 'browsing' ? 0.35 : 1,
            }}
            transition={{
              duration: mode === 'boot' ? 1.3 : 2.1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* PSU Node */}
          <rect
            x="20"
            y="95"
            width="95"
            height="80"
            rx="10"
            fill="#0f172a"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <text x="67" y="128" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
            PSU
          </text>
          <text x="67" y="148" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="monospace">
            Power Supply
          </text>

          {/* CPU Node */}
          <rect
            x="245"
            y="92"
            width="120"
            height="86"
            rx="12"
            fill="#0c4a6e"
            stroke={mode === 'overload' ? '#f59e0b' : '#38bdf8'}
            strokeWidth="2.5"
          />
          <text x="305" y="126" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="monospace">
            CPU
          </text>
          <text x="305" y="144" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
            Load: {modeDetails.cpuLoad}%
          </text>
          <text x="305" y="160" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Executes Math
          </text>

          {/* RAM Node */}
          <rect
            x="445"
            y="26"
            width="175"
            height="82"
            rx="10"
            fill="#0f172a"
            stroke={modeDetails.accent}
            strokeWidth="2"
          />
          <text x="532" y="50" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
            RAM (Fast Memory)
          </text>
          <rect x="462" y="62" width="140" height="12" rx="4" fill="#1e293b" />
          <motion.rect
            x="462"
            y="62"
            height="12"
            rx="4"
            fill={modeDetails.accent}
            animate={{width: (140 * modeDetails.ramUsage) / 100}}
            transition={{duration: 0.45, ease: 'easeOut'}}
          />
          <text x="532" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
            {modeDetails.ramStatus}
          </text>

          {/* SSD Node */}
          <rect
            x="445"
            y="162"
            width="175"
            height="82"
            rx="10"
            fill="#0f172a"
            stroke="#64748b"
            strokeWidth="2"
          />
          <text x="532" y="192" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
            SSD (Permanent)
          </text>
          <text x="532" y="210" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            OS + Files + Apps
          </text>
          <text x="532" y="226" textAnchor="middle" fill={mode === 'overload' ? '#fbbf24' : '#64748b'} fontSize="9.5" fontFamily="monospace">
            {mode === 'overload' ? 'SWAP OVERFLOW ACTIVE' : 'SAVED POWER-OFF'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{modeDetails.caption}</p>
    </div>
  );
}

/* 2. OPERATING SYSTEM LAYERS & PERMISSION ANIMATION */
export function OsLayersAnimation() {
  const [action, setAction] = useState<'app' | 'save' | 'blocked'>('app');

  const scenarios = {
    app: {
      title: 'Opening a Browser (Standard User)',
      caption:
        'Your click enters the Application layer. The OS Kernel allocates RAM space and schedules CPU time cleanly.',
      stepColor: '#38bdf8',
      reachesHardware: true,
      resultText: 'ALLOWED · RAM & CPU ALLOCATED',
    },
    save: {
      title: 'Saving a Document to /home/alex',
      caption:
        'The OS checks folder ownership, then instructs the SSD storage driver to write blocks safely to disk.',
      stepColor: '#10b981',
      reachesHardware: true,
      resultText: 'WRITTEN · FILE SYSTEM VERIFIED',
    },
    blocked: {
      title: 'Untrusted Script Tries to Alter Core OS',
      caption:
        'The OS Kernel blocks standard-user processes from overwriting /etc or kernel drivers—containing potential damage.',
      stepColor: '#ef4444',
      reachesHardware: false,
      resultText: 'BLOCKED · LEAST PRIVILEGE GUARD',
    },
  }[action];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            OPERATING SYSTEM ARCHITECTURE
          </p>
          <h3 className="text-lg font-bold mt-0.5">{scenarios.title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {(
            [
              {id: 'app', label: 'Launch App'},
              {id: 'save', label: 'Save File'},
              {id: 'blocked', label: 'Block Unauthorized'},
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => {
                sound.click();
                setAction(btn.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                action === btn.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 240"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated Operating System layers connecting User Apps to Kernel and Hardware"
        >
          {/* Connection Conduit */}
          <line x1="160" y1="120" x2="490" y2="120" stroke="#334155" strokeWidth="5" />

          {/* Traveling Request Signal */}
          <motion.circle
            cy={120}
            r="7"
            fill={scenarios.stepColor}
            animate={
              scenarios.reachesHardware
                ? {cx: [100, 320, 535, 320, 100]}
                : {cx: [100, 305, 270, 100]}
            }
            transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
          />

          {/* Layer 1: Apps & User */}
          <rect x="25" y="55" width="150" height="130" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="100" y="92" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
            USER &amp; APPS
          </text>
          <text x="100" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            Browser, Editor
          </text>
          <text x="100" y="134" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            GUI / Terminal
          </text>

          {/* Layer 2: OS Kernel & Permissions */}
          <rect
            x="230"
            y="40"
            width="180"
            height="160"
            rx="12"
            fill="#0c4a6e"
            stroke={scenarios.stepColor}
            strokeWidth="2.5"
          />
          <text x="320" y="76" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold" fontFamily="monospace">
            OS KERNEL
          </text>
          <text x="320" y="98" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
            Permission Gatekeeper
          </text>
          <text x="320" y="118" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
            Memory &amp; File Tree
          </text>
          <rect x="245" y="142" width="150" height="32" rx="6" fill="#0f172a" />
          <text x="320" y="162" textAnchor="middle" fill={scenarios.stepColor} fontSize="9.5" fontWeight="bold" fontFamily="monospace">
            {scenarios.resultText}
          </text>

          {/* Layer 3: Physical Hardware */}
          <rect
            x="465"
            y="55"
            width="150"
            height="130"
            rx="10"
            fill="#0f172a"
            stroke={scenarios.reachesHardware ? '#10b981' : '#475569'}
            strokeWidth="2"
          />
          <text x="540" y="92" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">
            HARDWARE
          </text>
          <text x="540" y="114" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            CPU Cores &amp; RAM
          </text>
          <text x="540" y="134" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            SSD &amp; Wi-Fi Chip
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{scenarios.caption}</p>
    </div>
  );
}

/* 3. WHAT HAPPENS WHEN YOU CLICK A LINK: STEPPED ANIMATION */
const CLICK_STEPS = [
  {
    step: 1,
    label: '1. DHCP Assigns Local IP',
    caption:
      'When your laptop joins Wi-Fi, the local Router uses DHCP to hand your device an internal address (192.168.1.42).',
    pulseFrom: 90,
    pulseTo: 245,
    color: '#38bdf8',
  },
  {
    step: 2,
    label: '2. DNS Translates Domain',
    caption:
      'You type "portal.org". Your browser asks a DNS server for the real numeric IP address (93.184.216.34).',
    pulseFrom: 245,
    pulseTo: 400,
    color: '#fbbf24',
  },
  {
    step: 3,
    label: '3. Router Sends HTTPS Request',
    caption:
      'Now knowing the destination IP, your Router forwards an encrypted TLS packet (Port 443) to the remote Web Server.',
    pulseFrom: 245,
    pulseTo: 555,
    color: '#10b981',
  },
  {
    step: 4,
    label: '4. Server Returns Page',
    caption:
      'The server sends back HTML/CSS/data through your Router straight to your browser tab—all in under 100 milliseconds.',
    pulseFrom: 555,
    pulseTo: 90,
    color: '#34d399',
  },
];

export function ClickJourneyAnimation() {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % CLICK_STEPS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [playing]);

  const current = CLICK_STEPS[stepIdx];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            LIVE NETWORK PACKET TRACE
          </p>
          <h3 className="text-lg font-bold mt-0.5">{current.label}</h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setPlaying((p) => !p);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-lg cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Play
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setStepIdx((s) => (s + 1) % CLICK_STEPS.length);
            }}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-700 text-xs font-semibold rounded-lg cursor-pointer"
          >
            Next Step
          </button>
        </div>
      </div>

      {/* Step Indicator Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {CLICK_STEPS.map((st, idx) => (
          <button
            key={st.step}
            type="button"
            onClick={() => {
              sound.click();
              setPlaying(false);
              setStepIdx(idx);
            }}
            className={`text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              stepIdx === idx
                ? 'bg-sky-600/20 border-sky-400 text-white'
                : 'bg-slate-800/70 border-slate-700 text-slate-400 hover:text-white'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 210"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated journey of a web click across Laptop, Router, DNS, and Web Server"
        >
          {/* Network Lines */}
          <line x1="90" y1="115" x2="555" y2="115" stroke="#334155" strokeWidth="4" />
          <line x1="245" y1="115" x2="400" y2="55" stroke="#334155" strokeWidth="3" strokeDasharray="5 5" />

          {/* Animated Packet Dot */}
          <motion.circle
            key={current.step}
            r="8"
            fill={current.color}
            initial={{
              cx: current.pulseFrom,
              cy: current.step === 2 ? 115 : 115,
            }}
            animate={{
              cx: current.pulseTo,
              cy: current.step === 2 ? 55 : 115,
            }}
            transition={{duration: 1.35, repeat: Infinity, ease: 'easeInOut'}}
          />

          {/* Node 1: Laptop */}
          <rect
            x="25"
            y="80"
            width="120"
            height="72"
            rx="10"
            fill="#0f172a"
            stroke={current.step === 1 || current.step === 4 ? current.color : '#475569'}
            strokeWidth="2"
          />
          <text x="85" y="110" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            LAPTOP
          </text>
          <text x="85" y="130" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            192.168.1.42
          </text>

          {/* Node 2: Home/Office Router */}
          <rect
            x="185"
            y="80"
            width="120"
            height="72"
            rx="10"
            fill="#0c4a6e"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <text x="245" y="110" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            ROUTER
          </text>
          <text x="245" y="130" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
            DHCP + Gateway
          </text>

          {/* Node 3: DNS Resolver (top branch) */}
          <rect
            x="340"
            y="18"
            width="125"
            height="64"
            rx="10"
            fill="#0f172a"
            stroke={current.step === 2 ? '#fbbf24' : '#475569'}
            strokeWidth="2"
          />
          <text x="402" y="45" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            DNS SERVER
          </text>
          <text x="402" y="63" textAnchor="middle" fill="#fde68a" fontSize="9.5" fontFamily="monospace">
            Name → IP Lookup
          </text>

          {/* Node 4: Web Server */}
          <rect
            x="495"
            y="80"
            width="125"
            height="72"
            rx="10"
            fill="#0f172a"
            stroke={current.step >= 3 ? '#10b981' : '#475569'}
            strokeWidth="2"
          />
          <text x="557" y="110" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            WEB SERVER
          </text>
          <text x="557" y="130" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontFamily="monospace">
            93.184.216.34:443
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{current.caption}</p>
    </div>
  );
}

/* 4. 6-STEP TROUBLESHOOTING CYCLE ANIMATION */
const TROUBLE_STEPS = [
  {
    num: '01',
    title: 'Identify Problem',
    sample: 'Ask what changed & check scope: "Only Alex’s laptop or the whole floor?"',
  },
  {
    num: '02',
    title: 'Establish Theory',
    sample: 'Start with the simplest cause: "Could Wi-Fi be off or DNS unreachable?"',
  },
  {
    num: '03',
    title: 'Test Theory',
    sample: 'Ping the local router or test another browser to confirm or eliminate the guess.',
  },
  {
    num: '04',
    title: 'Plan & Implement',
    sample: 'Reconnect to corporate Wi-Fi and flush stale DNS cache safely.',
  },
  {
    num: '05',
    title: 'Verify Full System',
    sample: 'Confirm both internal tools and external web pages load cleanly.',
  },
  {
    num: '06',
    title: 'Document Fix',
    sample: 'Log root cause and exact steps in the team ticket system for next time.',
  },
];

export function TroubleshootingLoopAnimation() {
  const [activeStep, setActiveStep] = useState(0);
  const [autoWalk, setAutoWalk] = useState(true);

  useEffect(() => {
    if (!autoWalk) return;
    const t = setInterval(() => {
      setActiveStep((s) => (s + 1) % TROUBLE_STEPS.length);
    }, 2200);
    return () => clearInterval(t);
  }, [autoWalk]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            INDUSTRY STANDARD METHOD (COMPTIA / GOOGLE IT)
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            6-Step Troubleshooting Loop
          </h3>
        </div>

        <button
          type="button"
          onClick={() => {
            sound.click();
            setAutoWalk((a) => !a);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-medium rounded-lg cursor-pointer"
        >
          {autoWalk ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              Pause Cycle
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Auto-Walk
            </>
          )}
        </button>
      </div>

      {/* Animated Progress Track */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {TROUBLE_STEPS.map((st, idx) => {
          const isCurrent = activeStep === idx;
          const isDone = idx < activeStep;
          return (
            <motion.button
              key={st.num}
              type="button"
              onClick={() => {
                sound.click();
                setAutoWalk(false);
                setActiveStep(idx);
              }}
              animate={{scale: isCurrent ? 1.03 : 1}}
              transition={{duration: 0.2}}
              className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-sky-600 border-sky-400 text-white'
                  : isDone
                    ? 'bg-emerald-950/60 border-emerald-700 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span className="text-[11px] font-mono opacity-80 block">
                Step {st.num}
              </span>
              <span className="text-xs font-semibold block mt-1">
                {st.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4">
        <p className="text-xs font-mono text-sky-400">
          CASE ACTION · STEP {TROUBLE_STEPS[activeStep].num}:{' '}
          {TROUBLE_STEPS[activeStep].title.toUpperCase()}
        </p>
        <p className="text-sm text-slate-200 mt-1.5 leading-relaxed">
          {TROUBLE_STEPS[activeStep].sample}
        </p>
      </div>
    </div>
  );
}

/* 5. FIREWALL SHIELD & PACKET FILTER ANIMATION */
export function FirewallShieldAnimation() {
  const [trafficMode, setTrafficMode] = useState<'https' | 'ssh' | 'attack'>('https');

  const cfg = {
    https: {
      title: 'Port 443 HTTPS (Allowed)',
      packetLabel: 'TLS 1.3 -> :443',
      color: '#10b981',
      allowed: true,
      caption:
        'Standard encrypted web traffic on Port 443 matches the public allow-list and passes cleanly to the Web App.',
    },
    ssh: {
      title: 'Port 22 Internal VPN SSH (Allowed)',
      packetLabel: '10.20.1.5 -> :22',
      color: '#38bdf8',
      allowed: true,
      caption:
        'Administrative SSH is restricted strictly to the private corporate VPN subnet (10.20.x.x).',
    },
    attack: {
      title: 'Public Port 3306 / Telnet 23 (Dropped)',
      packetLabel: '203.0.113.8 -> :3306',
      color: '#ef4444',
      allowed: false,
      caption:
        'Default-deny firewall rules drop external database scans and unencrypted Telnet probes before they ever touch internal servers.',
    },
  }[trafficMode];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            EDGE FIREWALL INSPECTION
          </p>
          <h3 className="text-lg font-bold mt-0.5">{cfg.title}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {(
            [
              {id: 'https', label: 'HTTPS (:443)'},
              {id: 'ssh', label: 'VPN SSH (:22)'},
              {id: 'attack', label: 'Public DB Scan'},
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                sound.click();
                setTrafficMode(b.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                trafficMode === b.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 200"
          className="w-full min-w-[500px] h-auto"
          role="img"
          aria-label="Animated firewall rule inspection diagram"
        >
          <line x1="110" y1="100" x2="530" y2="100" stroke="#334155" strokeWidth="4" />

          <motion.circle
            key={trafficMode}
            cy={100}
            r="8"
            fill={cfg.color}
            animate={
              cfg.allowed
                ? {cx: [90, 320, 540]}
                : {cx: [90, 295, 250], opacity: [1, 1, 0]}
            }
            transition={{duration: 1.7, repeat: Infinity, ease: 'easeInOut'}}
          />

          <rect x="20" y="62" width="120" height="76" rx="10" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
          <text x="80" y="95" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            INCOMING
          </text>
          <text x="80" y="114" textAnchor="middle" fill={cfg.color} fontSize="9.5" fontFamily="monospace">
            {cfg.packetLabel}
          </text>

          <rect x="245" y="42" width="150" height="116" rx="12" fill="#0c4a6e" stroke={cfg.color} strokeWidth="2.5" />
          <text x="320" y="84" textAnchor="middle" fill="#fff" fontSize="12.5" fontWeight="bold" fontFamily="monospace">
            FIREWALL
          </text>
          <text x="320" y="106" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
            Default-Deny Rules
          </text>
          <text x="320" y="130" textAnchor="middle" fill={cfg.color} fontSize="10.5" fontWeight="bold" fontFamily="monospace">
            {cfg.allowed ? 'PASS -> FORWARD' : 'DENY -> DROPPED'}
          </text>

          <rect
            x="490"
            y="62"
            width="130"
            height="76"
            rx="10"
            fill="#0f172a"
            stroke={cfg.allowed ? '#10b981' : '#475569'}
            strokeWidth="2"
          />
          <text x="555" y="95" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            INTERNAL ZONE
          </text>
          <text x="555" y="114" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            {cfg.allowed ? 'Traffic Served' : 'Protected'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{cfg.caption}</p>
    </div>
  );
}

/* 6. GIT BRANCHING & SAFE ROLLBACK ANIMATION */
export function GitWorkflowAnimation() {
  const [stage, setStage] = useState<'branch' | 'pr' | 'merged'>('pr');

  const info = {
    branch: {
      title: '1. Isolated Feature Branch',
      caption:
        'Work happens on fix/config-update so main stays stable for teammates and production deployments.',
    },
    pr: {
      title: '2. Pull Request & Automated Checks',
      caption:
        'Peers review the exact diff and CI tests verify nothing broke before any code enters main.',
    },
    merged: {
      title: '3. Safe Merge with Clean History',
      caption:
        'Approved changes merge into main. If a regression appears later, git revert restores the prior commit cleanly.',
    },
  }[stage];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            GIT VERSION CONTROL FLOW
          </p>
          <h3 className="text-lg font-bold mt-0.5">{info.title}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {(
            [
              {id: 'branch', label: '1. Branch & Commit'},
              {id: 'pr', label: '2. Pull Request'},
              {id: 'merged', label: '3. Merge to Main'},
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                sound.click();
                setStage(s.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stage === s.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 165"
          className="w-full min-w-[500px] h-auto"
          role="img"
          aria-label="Animated Git branching and pull request workflow"
        >
          <line x1="40" y1="48" x2="585" y2="48" stroke="#475569" strokeWidth="4" />
          <path
            d="M 150 48 C 185 48 185 118 225 118 L 430 118 C 470 118 470 48 515 48"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
          />

          <motion.circle
            key={stage}
            r="6"
            fill={stage === 'merged' ? '#10b981' : '#38bdf8'}
            animate={
              stage === 'branch'
                ? {cx: [150, 290], cy: [48, 118]}
                : stage === 'pr'
                  ? {cx: [290, 415], cy: [118, 118]}
                  : {cx: [415, 535], cy: [118, 48]}
            }
            transition={{duration: 1.4, repeat: Infinity, ease: 'easeInOut'}}
          />

          <circle cx="80" cy="48" r="10" fill="#10b981" />
          <circle cx="150" cy="48" r="10" fill="#10b981" />
          <text x="115" y="26" textAnchor="middle" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">
            main (production)
          </text>

          <circle cx="290" cy="118" r="10" fill="#38bdf8" />
          <text x="290" y="144" textAnchor="middle" fill="#bae6fd" fontSize="10" fontFamily="monospace">
            feature commit
          </text>

          <circle cx="415" cy="118" r="10" fill={stage !== 'branch' ? '#fbbf24' : '#334155'} />
          <text x="415" y="144" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
            CI + PR Review
          </text>

          <circle cx="535" cy="48" r="12" fill={stage === 'merged' ? '#10b981' : '#334155'} />
          <text x="535" y="26" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">
            {stage === 'merged' ? 'MERGED' : 'target: main'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{info.caption}</p>
    </div>
  );
}

/* 7. TLS HANDSHAKE & API AUTHORIZATION ANIMATION */
export function TlsHandshakeAnimation() {
  const [state, setState] = useState<'valid' | 'expired' | 'forbidden'>('valid');

  const cfg = {
    valid: {
      title: 'Valid TLS + Authorized Token (200 OK)',
      color: '#10b981',
      status: '200 OK · ENCRYPTED',
      caption:
        'Browser verifies the server TLS certificate, negotiates encryption keys, and sends a valid user token—returning data securely.',
    },
    expired: {
      title: 'Expired TLS Certificate (Connection Halted)',
      color: '#f59e0b',
      status: 'ERR_CERT_DATE_INVALID',
      caption:
        'When a certificate passes its expiration date, browsers stop the handshake immediately to protect users from tampering.',
    },
    forbidden: {
      title: 'Valid TLS, Missing Role Permission (403 Forbidden)',
      color: '#ef4444',
      status: '403 FORBIDDEN',
      caption:
        'Encryption succeeded, and the server knows who you are—but RBAC denies access because your account lacks Admin authorization.',
    },
  }[state];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            TLS TRANSPORT &amp; API ACCESS CONTROL
          </p>
          <h3 className="text-lg font-bold mt-0.5">{cfg.title}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {(
            [
              {id: 'valid', label: 'Valid (200 OK)'},
              {id: 'expired', label: 'Expired Cert'},
              {id: 'forbidden', label: 'Role Denied (403)'},
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                sound.click();
                setState(b.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                state === b.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 190"
          className="w-full min-w-[500px] h-auto"
          role="img"
          aria-label="Animated TLS handshake and API authorization flow"
        >
          <line x1="120" y1="95" x2="520" y2="95" stroke="#334155" strokeWidth="4" />

          <motion.circle
            key={state}
            cy={95}
            r="7"
            fill={cfg.color}
            animate={
              state === 'valid'
                ? {cx: [120, 320, 520, 120]}
                : state === 'expired'
                  ? {cx: [120, 290, 120]}
                  : {cx: [120, 500, 120]}
            }
            transition={{duration: 2, repeat: Infinity, ease: 'easeInOut'}}
          />

          <rect x="25" y="55" width="125" height="80" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="87" y="90" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            CLIENT
          </text>
          <text x="87" y="110" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            TLS + Auth Token
          </text>

          <rect x="235" y="50" width="170" height="90" rx="10" fill="#0c4a6e" stroke={cfg.color} strokeWidth="2" />
          <text x="320" y="84" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            TLS &amp; RBAC GATE
          </text>
          <text x="320" y="108" textAnchor="middle" fill={cfg.color} fontSize="10" fontWeight="bold" fontFamily="monospace">
            {cfg.status}
          </text>

          <rect x="490" y="55" width="125" height="80" rx="10" fill="#0f172a" stroke={state === 'valid' ? '#10b981' : '#475569'} strokeWidth="2" />
          <text x="552" y="90" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            ADMIN API
          </text>
          <text x="552" y="110" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
            {state === 'valid' ? 'Data Returned' : 'Protected'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{cfg.caption}</p>
    </div>
  );
}

/* 8. CLOUD SCALING & REDIS CACHE ANIMATION */
export function CloudScaleAnimation() {
  const [arch, setArch] = useState<'single' | 'scaled'>('scaled');

  const isScaled = arch === 'scaled';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            PRODUCTION TRAFFIC &amp; CACHING SIMULATION
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            {isScaled
              ? 'Scaled Stack: Load Balancer + Redis Cache (Healthy)'
              : 'Single Server Without Cache (Database Bottleneck)'}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setArch('single');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !isScaled ? 'bg-amber-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Single Server
          </button>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setArch('scaled');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isScaled ? 'bg-sky-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            LB + Redis Cache
          </button>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 215"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated cloud scaling simulation comparing single server vs load balanced cached architecture"
        >
          <line x1="95" y1="108" x2="295" y2="108" stroke="#334155" strokeWidth="4" />
          <line x1="395" y1="108" x2="495" y2="55" stroke={isScaled ? '#10b981' : '#334155'} strokeWidth="3.5" />
          <line x1="395" y1="108" x2="495" y2="160" stroke={isScaled ? '#38bdf8' : '#ef4444'} strokeWidth="3.5" />

          {/* Traffic Pulse 1 */}
          <motion.circle
            cy={108}
            r="6"
            fill={isScaled ? '#38bdf8' : '#f59e0b'}
            animate={{cx: [95, 295]}}
            transition={{duration: 1, repeat: Infinity, ease: 'linear'}}
          />

          {/* Cache Hit vs DB Overload Pulse */}
          <motion.circle
            key={arch}
            r="6"
            fill={isScaled ? '#10b981' : '#ef4444'}
            animate={
              isScaled
                ? {cx: [395, 495], cy: [108, 55]}
                : {cx: [395, 495], cy: [108, 160]}
            }
            transition={{
              duration: isScaled ? 0.75 : 1.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <rect x="20" y="72" width="105" height="72" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="72" y="102" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            20k REQ/S
          </text>
          <text x="72" y="122" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Traffic Spike
          </text>

          <rect x="255" y="66" width="145" height="84" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="327" y="100" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            {isScaled ? 'MULTI-AZ LB + 3x' : '1x APP SERVER'}
          </text>
          <text x="327" y="120" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
            {isScaled ? 'Balanced Load' : '99% CPU Saturated'}
          </text>

          <rect
            x="490"
            y="20"
            width="130"
            height="68"
            rx="10"
            fill="#0f172a"
            stroke={isScaled ? '#10b981' : '#334155'}
            strokeWidth="2"
          />
          <text x="555" y="50" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            REDIS CACHE
          </text>
          <text x="555" y="68" textAnchor="middle" fill={isScaled ? '#6ee7b7' : '#64748b'} fontSize="9.5" fontFamily="monospace">
            {isScaled ? '85% HIT · 4ms' : 'DISABLED'}
          </text>

          <rect
            x="490"
            y="124"
            width="130"
            height="72"
            rx="10"
            fill="#0f172a"
            stroke={isScaled ? '#38bdf8' : '#ef4444'}
            strokeWidth="2"
          />
          <text x="555" y="155" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            PRIMARY DB
          </text>
          <text x="555" y="175" textAnchor="middle" fill={isScaled ? '#7dd3fc' : '#fca5a5'} fontSize="9.5" fontFamily="monospace">
            {isScaled ? '18% CPU · NOMINAL' : '99% CPU · TIMEOUT'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">
        {isScaled
          ? 'Redis absorbs 85% of repetitive catalog reads in 4ms while the Load Balancer distributes compute across healthy nodes—keeping DB CPU at 18%.'
          : 'Every incoming request hits the single database directly, saturating CPU to 99% and timing out customer checkouts.'}
      </p>
    </div>
  );
}

export function InteractiveIllustrationDeck({id}: {id: IllustrationId}) {
  if (id === 'hardware-bus') return <HardwareBusAnimation />;
  if (id === 'os-layers') return <OsLayersAnimation />;
  if (id === 'click-journey') return <ClickJourneyAnimation />;
  if (id === 'troubleshooting-loop') return <TroubleshootingLoopAnimation />;
  if (id === 'firewall-shield') return <FirewallShieldAnimation />;
  if (id === 'git-workflow') return <GitWorkflowAnimation />;
  if (id === 'tls-handshake') return <TlsHandshakeAnimation />;
  return <CloudScaleAnimation />;
}
