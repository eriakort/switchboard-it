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
            cx={115}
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
            cx={305}
            cy={100}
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
            cx={445}
            cy={202}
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
            width={0}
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
            cx={95}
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

/* 9. BINARY BITS & ASCII DECODER ANIMATION */
const BIT_VALUES = [128, 64, 32, 16, 8, 4, 2, 1];

export function BinaryBitsAnimation() {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 = 'A'
  const total = bits.reduce((acc, b, i) => acc + b * BIT_VALUES[i], 0);
  const asciiDisplay =
    total >= 33 && total <= 126
      ? `ASCII '${String.fromCharCode(total)}'`
      : total === 32
        ? 'ASCII Space'
        : 'Control / Number';

  const applyPreset = (arr: number[]) => {
    sound.click();
    setBits(arr);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            HOW ELECTRICITY BECOMES NUMBERS &amp; TEXT
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            8-Bit Switchboard: {bits.join('')} = {total} ({asciiDisplay})
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => applyPreset([0, 1, 0, 0, 0, 0, 0, 1])}
            className="px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            Letter &apos;A&apos; (65)
          </button>
          <button
            type="button"
            onClick={() => applyPreset([0, 1, 0, 0, 1, 0, 0, 1])}
            className="px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            Letter &apos;I&apos; (73)
          </button>
          <button
            type="button"
            onClick={() => applyPreset([0, 0, 0, 0, 1, 0, 1, 0])}
            className="px-2.5 py-1.5 text-xs font-medium rounded-md text-slate-200 hover:bg-slate-700 cursor-pointer"
          >
            Decimal 10
          </button>
        </div>
      </div>

      {/* Interactive Animated Bit Switches + Flowing Voltage Wires */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {bits.map((bit, idx) => {
            const on = bit === 1;
            return (
              <button
                key={BIT_VALUES[idx]}
                type="button"
                onClick={() => {
                  sound.toggle(!on);
                  setBits((prev) => prev.map((v, i) => (i === idx ? (v ? 0 : 1) : v)));
                }}
                className={`p-2.5 rounded-lg border font-mono text-center transition-colors cursor-pointer ${
                  on
                    ? 'bg-sky-600 border-sky-400 text-white'
                    : 'bg-slate-900 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                <span className="text-[10px] block opacity-80">{BIT_VALUES[idx]}</span>
                <span className="text-lg font-bold block">{bit}</span>
              </button>
            );
          })}
        </div>

        <svg
          viewBox="0 0 640 72"
          className="w-full h-14"
          role="img"
          aria-label="Animated binary signal convergence into decimal and ASCII output"
        >
          {bits.map((bit, idx) => {
            const x = 40 + idx * 80;
            const on = bit === 1;
            return (
              <g key={BIT_VALUES[idx]}>
                <path
                  d={`M ${x} 4 L ${x} 32 L 320 32 L 320 64`}
                  fill="none"
                  stroke={on ? '#38bdf8' : '#1e293b'}
                  strokeWidth={on ? '2.5' : '1.5'}
                />
                {on && (
                  <motion.circle
                    cx={x}
                    cy={4}
                    r="4"
                    fill="#34d399"
                    animate={{cx: [x, x, 320, 320], cy: [4, 32, 32, 64]}}
                    transition={{duration: 1.4, repeat: Infinity, ease: 'linear'}}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs tabular-nums">
          <span className="text-slate-300">
            Active Weights:{' '}
            {bits
              .map((b, i) => (b ? BIT_VALUES[i] : null))
              .filter(Boolean)
              .join(' + ') || '0'}
          </span>
          <span className="text-emerald-400 font-bold">
            Decoded Result: {total} · {asciiDisplay}
          </span>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">
        Click any bit switch above: only switches turned ON (1) send electrical pulses into the adder, letting 8 tiny switches represent numbers 0–255 and every keyboard character.
      </p>
    </div>
  );
}

/* 10. IP ADDRESSES & SERVICE PORTS ("BUILDING VS DOORS") ANIMATION */
const PORT_DOORS = [
  {
    port: 443,
    protocol: 'HTTPS',
    service: 'Encrypted Web App',
    color: '#10b981',
    y: 40,
    caption: 'Port 443 is the secure front door for websites and APIs—all traffic inside is TLS-encrypted.',
  },
  {
    port: 53,
    protocol: 'DNS',
    service: 'Domain Name Lookup',
    color: '#fbbf24',
    y: 100,
    caption: 'Port 53 answers phonebook lookups, converting human website names into numeric IP addresses.',
  },
  {
    port: 22,
    protocol: 'SSH',
    service: 'Admin Terminal Access',
    color: '#38bdf8',
    y: 160,
    caption: 'Port 22 opens an encrypted remote command line strictly for authenticated engineers over VPN.',
  },
  {
    port: 5432,
    protocol: 'POSTGRES',
    service: 'Internal Database Door',
    color: '#f87171',
    y: 220,
    caption: 'Port 5432 belongs to the database—kept behind private firewalls so public browsers never touch it directly.',
  },
] as const;

export function PortsAndSubnetsAnimation() {
  const [selectedPort, setSelectedPort] = useState<number>(443);
  const current = PORT_DOORS.find((p) => p.port === selectedPort) ?? PORT_DOORS[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            IP ADDRESS (BUILDING) VS PORT NUMBER (SERVICE DOOR)
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            Targeting 93.184.216.34 : Port {current.port} ({current.protocol})
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {PORT_DOORS.map((door) => (
            <button
              key={door.port}
              type="button"
              onClick={() => {
                sound.click();
                setSelectedPort(door.port);
              }}
              className={`px-3 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedPort === door.port
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              :{door.port} {door.protocol}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 260"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated IP address building and numbered service port doors"
        >
          {/* Server Building Outer Box */}
          <rect
            x="335"
            y="14"
            width="285"
            height="232"
            rx="12"
            fill="#0f172a"
            stroke="#475569"
            strokeWidth="2"
          />
          <text x="477" y="34" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            SERVER IP: 93.184.216.34
          </text>

          {/* Lines to each port door */}
          {PORT_DOORS.map((door) => {
            const active = door.port === selectedPort;
            const doorY = door.y + 18;
            return (
              <g key={door.port}>
                <path
                  d={`M 145 130 C 235 130 235 ${doorY} 348 ${doorY}`}
                  fill="none"
                  stroke={active ? door.color : '#1e293b'}
                  strokeWidth={active ? '3.5' : '2'}
                />
                <rect
                  x="350"
                  y={door.y}
                  width="250"
                  height="38"
                  rx="8"
                  fill={active ? '#1e293b' : '#020617'}
                  stroke={active ? door.color : '#334155'}
                  strokeWidth="2"
                />
                <text
                  x="366"
                  y={door.y + 23}
                  fill={active ? door.color : '#64748b'}
                  fontSize="11.5"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  :{door.port} {door.protocol}
                </text>
                <text
                  x="586"
                  y={door.y + 23}
                  textAnchor="end"
                  fill={active ? '#f8fafc' : '#64748b'}
                  fontSize="10.5"
                  fontFamily="monospace"
                >
                  {door.service}
                </text>
              </g>
            );
          })}

          {/* Animated Packet Traveling to Selected Door */}
          <motion.circle
            cx={145}
            cy={130}
            key={selectedPort}
            r="7"
            fill={current.color}
            animate={{
              cx: [145, 240, 348],
              cy: [130, (130 + (current.y + 18)) / 2, current.y + 18],
            }}
            transition={{duration: 1.3, repeat: Infinity, ease: 'easeInOut'}}
          />

          {/* Client Node */}
          <rect x="20" y="92" width="125" height="76" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="82" y="124" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            PACKET
          </text>
          <text x="82" y="144" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
            Dest :{current.port}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{current.caption}</p>
    </div>
  );
}

/* 11. DATA PIPELINE & IDEMPOTENT SYNC ANIMATION */
export function DataPipelineAnimation() {
  const [mode, setMode] = useState<'idempotent' | 'unsafe'>('idempotent');
  const safe = mode === 'idempotent';

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            OLTP CHECKOUT VS OLAP ANALYTICS ISOLATION
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            {safe
              ? 'Idempotent Pipeline + Isolated Warehouse (Accurate & Fast)'
              : 'Running Heavy Reports Directly on Live App DB (Risky)'}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setMode('idempotent');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              safe ? 'bg-sky-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Idempotent Warehouse
          </button>
          <button
            type="button"
            onClick={() => {
              sound.click();
              setMode('unsafe');
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              !safe ? 'bg-amber-600 text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            Direct Live DB Scan
          </button>
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 190"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated data pipeline separating live checkout database from analytics warehouse"
        >
          <line x1="145" y1="95" x2="500" y2="95" stroke="#334155" strokeWidth="4" />

          <motion.circle
            key={mode}
            cy={95}
            r="6.5"
            fill={safe ? '#10b981' : '#ef4444'}
            animate={safe ? {cx: [145, 320, 495]} : {cx: [495, 145]}}
            transition={{duration: 1.5, repeat: Infinity, ease: 'easeInOut'}}
          />

          <rect
            x="20"
            y="50"
            width="145"
            height="90"
            rx="10"
            fill="#0f172a"
            stroke={safe ? '#38bdf8' : '#ef4444'}
            strokeWidth="2"
          />
          <text x="92" y="84" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            LIVE CHECKOUT DB
          </text>
          <text x="92" y="104" textAnchor="middle" fill={safe ? '#7dd3fc' : '#fca5a5'} fontSize="9.5" fontFamily="monospace">
            {safe ? 'Fast Customer Orders' : 'TABLE LOCKED · SLOW'}
          </text>

          <rect x="235" y="50" width="170" height="90" rx="10" fill="#0c4a6e" stroke={safe ? '#10b981' : '#f59e0b'} strokeWidth="2" />
          <text x="320" y="84" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            {safe ? 'UPSERT PIPELINE' : 'BYPASSED'}
          </text>
          <text x="320" y="104" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
            {safe ? 'Deduplicates Retries' : 'Heavy Scan Hits App'}
          </text>

          <rect x="475" y="50" width="145" height="90" rx="10" fill="#0f172a" stroke={safe ? '#10b981' : '#64748b'} strokeWidth="2" />
          <text x="547" y="84" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            {safe ? 'ANALYTICS OLAP' : 'BI DASHBOARD'}
          </text>
          <text x="547" y="104" textAnchor="middle" fill={safe ? '#6ee7b7' : '#fca5a5'} fontSize="9.5" fontFamily="monospace">
            {safe ? 'Exact Daily Totals' : 'Slow + Risky Queries'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">
        {safe
          ? 'Idempotent ON CONFLICT upserts safely overwrite retried batches without duplicating totals, while analytics dashboards read exclusively from the isolated warehouse.'
          : 'Querying millions of historical rows directly on the live checkout database locks customer writes and slows down purchases.'}
      </p>
    </div>
  );
}

/* 12. LINUX CLI & 502 UPSTREAM RECOVERY ANIMATION */
const CLI_STEPS = [
  {
    id: 'grep',
    label: '1. grep error.log',
    cmd: '$ grep -i "error" /var/log/nginx/error.log',
    output: 'connect() failed (111: Connection refused) to 127.0.0.1:8080',
    healthy: false,
    caption:
      'Browser spinners only say "502 Error". Reading /var/log/nginx/error.log reveals the exact upstream failure on port 8080.',
  },
  {
    id: 'ports',
    label: '2. ss -tulpn',
    cmd: '$ ss -tulpn | grep 8080',
    output: '(empty output — nothing listening on port 8080)',
    healthy: false,
    caption:
      'Socket inspection confirms the backend API process crashed and stopped listening on port 8080.',
  },
  {
    id: 'restart',
    label: '3. systemctl restart',
    cmd: '$ sudo systemctl restart app-api && ss -tulpn | grep 8080',
    output: 'LISTEN 0 511 127.0.0.1:8080 · Upstream 200 OK',
    healthy: true,
    caption:
      'Restarting the daemon restores port 8080 immediately—Nginx proxies incoming requests cleanly again.',
  },
] as const;

export function CliLogsAnimation() {
  const [stepId, setStepId] = useState<'grep' | 'ports' | 'restart'>('grep');
  const current = CLI_STEPS.find((s) => s.id === stepId) ?? CLI_STEPS[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            COMMAND-LINE TRIAGE · FIXING A 502 BAD GATEWAY
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            {current.healthy
              ? 'Port 8080 Restored · Proxy Traffic Flowing'
              : 'Nginx Proxy Up · Backend Port 8080 Unreachable'}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {CLI_STEPS.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                sound.click();
                setStepId(st.id);
              }}
              className={`px-2.5 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stepId === st.id
                  ? st.healthy
                    ? 'bg-emerald-600 text-white'
                    : 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 overflow-x-auto">
        <svg
          viewBox="0 0 640 165"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated Linux service triage diagram from Nginx proxy to backend port 8080"
        >
          <line x1="150" y1="82" x2="310" y2="82" stroke="#38bdf8" strokeWidth="3.5" />
          <line
            x1="390"
            y1="82"
            x2="500"
            y2="82"
            stroke={current.healthy ? '#10b981' : '#ef4444'}
            strokeWidth="3.5"
            strokeDasharray={current.healthy ? undefined : '6 6'}
          />

          <motion.circle
            key={stepId}
            cy={82}
            r="6.5"
            fill={current.healthy ? '#10b981' : '#f59e0b'}
            animate={
              current.healthy
                ? {cx: [145, 315, 505], opacity: [0.4, 1, 1]}
                : {cx: [145, 315, 420, 315], opacity: [0.5, 1, 1, 0.4]}
            }
            transition={{duration: 1.5, repeat: Infinity, ease: 'easeInOut'}}
          />

          <rect x="20" y="42" width="130" height="80" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="85" y="75" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            NGINX PROXY
          </text>
          <text x="85" y="95" textAnchor="middle" fill="#7dd3fc" fontSize="9.5" fontFamily="monospace">
            Port :443 Online
          </text>

          <rect x="255" y="42" width="145" height="80" rx="10" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="2" />
          <text x="327" y="74" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">
            UPSTREAM LINK
          </text>
          <text x="327" y="95" textAnchor="middle" fill={current.healthy ? '#6ee7b7' : '#fca5a5'} fontSize="9.5" fontFamily="monospace">
            {current.healthy ? '200 OK Routed' : '502 Refused :8080'}
          </text>

          <rect
            x="490"
            y="42"
            width="130"
            height="80"
            rx="10"
            fill="#0f172a"
            stroke={current.healthy ? '#10b981' : '#ef4444'}
            strokeWidth="2"
          />
          <text x="555" y="75" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            APP-API :8080
          </text>
          <text x="555" y="95" textAnchor="middle" fill={current.healthy ? '#6ee7b7' : '#fca5a5'} fontSize="9.5" fontFamily="monospace">
            {current.healthy ? 'ACTIVE · LISTEN' : 'STOPPED · DEAD'}
          </text>
        </svg>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 font-mono text-xs space-y-1">
          <p className="text-sky-300">{current.cmd}</p>
          <p className={current.healthy ? 'text-emerald-400' : 'text-amber-300'}>
            {current.output}
          </p>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{current.caption}</p>
    </div>
  );
}

/* 13. REST API REQUESTS & HTTP STATUS CODES ANIMATION */
const API_SCENARIOS = [
  {
    code: '200',
    label: '200 OK',
    endpoint: 'GET /api/orders',
    color: '#10b981',
    reachEnd: true,
    stageLabel: 'Valid Token + Role Match',
    caption:
      '200 OK: Client is authenticated and authorized. Backend returns clean JSON data.',
  },
  {
    code: '401',
    label: '401 Unauth',
    endpoint: 'GET /api/orders (No Token)',
    color: '#f59e0b',
    reachEnd: false,
    stageLabel: 'Blocked at Identity Gate',
    caption:
      '401 Unauthorized: You have not proven who you are yet—login or refresh your token.',
  },
  {
    code: '403',
    label: '403 Forbidden',
    endpoint: 'POST /api/billing/refund (User)',
    color: '#fb923c',
    reachEnd: false,
    stageLabel: 'Logged In, Lacks Admin Role',
    caption:
      '403 Forbidden: Authentication succeeded, but your user role is not permitted for Admin billing actions.',
  },
  {
    code: '503',
    label: '503 Unavailable',
    endpoint: 'GET /api/catalog (Overload)',
    color: '#ef4444',
    reachEnd: true,
    stageLabel: 'Service Pool Saturated',
    caption:
      '503 Service Unavailable: Request reached the backend, but servers are restarting or overloaded.',
  },
] as const;

export function RestApiStatusAnimation() {
  const [selectedCode, setSelectedCode] = useState<'200' | '401' | '403' | '503'>('200');
  const active = API_SCENARIOS.find((s) => s.code === selectedCode) ?? API_SCENARIOS[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            REST API CONTRACT · 2XX VS 4XX CLIENT VS 5XX SERVER
          </p>
          <h3 className="text-lg font-bold mt-0.5">
            {active.endpoint} → HTTP {active.code}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {API_SCENARIOS.map((sc) => (
            <button
              key={sc.code}
              type="button"
              onClick={() => {
                sound.click();
                setSelectedCode(sc.code);
              }}
              className={`px-2.5 py-1.5 text-xs font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCode === sc.code
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 175"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated REST API request tracing between Frontend Client, Auth Guard, and Backend Service"
        >
          <line x1="145" y1="88" x2="500" y2="88" stroke="#334155" strokeWidth="4" />

          <motion.circle
            key={selectedCode}
            cy={88}
            r="7"
            fill={active.color}
            animate={
              active.reachEnd
                ? {cx: [145, 320, 495, 320, 145]}
                : {cx: [145, 320, 145]}
            }
            transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
          />

          <rect x="20" y="46" width="135" height="84" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="87" y="78" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            WEB CLIENT
          </text>
          <text x="87" y="98" textAnchor="middle" fill={active.color} fontSize="10" fontWeight="bold" fontFamily="monospace">
            Receives {active.code}
          </text>

          <rect
            x="245"
            y="46"
            width="150"
            height="84"
            rx="10"
            fill="#0c4a6e"
            stroke={active.code === '401' || active.code === '403' ? active.color : '#38bdf8'}
            strokeWidth="2"
          />
          <text x="320" y="78" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            AUTH / RBAC GATE
          </text>
          <text x="320" y="98" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontFamily="monospace">
            {active.stageLabel}
          </text>

          <rect
            x="485"
            y="46"
            width="135"
            height="84"
            rx="10"
            fill="#0f172a"
            stroke={active.code === '200' ? '#10b981' : active.code === '503' ? '#ef4444' : '#334155'}
            strokeWidth="2"
          />
          <text x="552" y="78" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="bold" fontFamily="monospace">
            API SERVICE
          </text>
          <text x="552" y="98" textAnchor="middle" fill={active.code === '503' ? '#fca5a5' : '#6ee7b7'} fontSize="9.5" fontFamily="monospace">
            {active.code === '200'
              ? 'JSON Payload OK'
              : active.code === '503'
                ? 'Queue Overloaded'
                : 'Unreached'}
          </text>
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{active.caption}</p>
    </div>
  );
}

/* 14. THREE PILLARS OF OBSERVABILITY & SLA ANIMATION */
const OBS_PILLARS = [
  {
    id: 'metrics',
    label: '1. Metrics (Alarm)',
    metricHeadline: 'p99 Checkout Latency: 1,920ms (Alert > 500ms)',
    color: '#ef4444',
    detail:
      'Time-series numbers reveal a slowdown for the slowest 1% of shoppers—catching pain that averages hide.',
  },
  {
    id: 'logs',
    label: '2. Logs (Context)',
    metricHeadline: 'level=error service=payment msg="DB pool exhausted"',
    color: '#fbbf24',
    detail:
      'Timestamped structured logs explain what happened inside the failing container at that exact second.',
  },
  {
    id: 'traces',
    label: '3. Traces (Path)',
    metricHeadline: 'Gateway (12ms) -> API (28ms) -> SQL Lock (1,880ms)',
    color: '#38bdf8',
    detail:
      'Distributed traces pinpoint which downstream dependency consumed 98% of the request duration.',
  },
] as const;

export function ObservabilityPillarsAnimation() {
  const [pillarId, setPillarId] = useState<'metrics' | 'logs' | 'traces'>('metrics');
  const current = OBS_PILLARS.find((p) => p.id === pillarId) ?? OBS_PILLARS[0];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 text-white space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-mono text-sky-400">
            THREE PILLARS OF OBSERVABILITY · METRICS, LOGS &amp; TRACES
          </p>
          <h3 className="text-lg font-bold mt-0.5">{current.metricHeadline}</h3>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-800 rounded-lg">
          {OBS_PILLARS.map((pl) => (
            <button
              key={pl.id}
              type="button"
              onClick={() => {
                sound.click();
                setPillarId(pl.id);
              }}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pillarId === pl.id
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {pl.label}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 overflow-x-auto">
        <svg
          viewBox="0 0 640 175"
          className="w-full min-w-[520px] h-auto"
          role="img"
          aria-label="Animated observability pillars waterfall showing metrics, logs, and distributed request traces"
        >
          {/* Animated Trace Waterfall Scanline */}
          <motion.line
            x1="40"
            y1="20"
            x2="40"
            y2="155"
            stroke={current.color}
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={{x1: [60, 600], x2: [60, 600]}}
            transition={{duration: 2.8, repeat: Infinity, ease: 'linear'}}
          />

          {/* Span 1: API Gateway */}
          <text x="20" y="48" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">
            Gateway (12ms)
          </text>
          <rect x="160" y="34" width="60" height="20" rx="5" fill="#10b981" />

          {/* Span 2: Checkout API */}
          <text x="20" y="92" fill="#cbd5e1" fontSize="10.5" fontFamily="monospace">
            Checkout API (28ms)
          </text>
          <rect x="215" y="78" width="90" height="20" rx="5" fill="#38bdf8" />

          {/* Span 3: DB Pool Wait */}
          <text x="20" y="136" fill="#fca5a5" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
            DB Lock Wait (1,880ms)
          </text>
          <motion.rect
            width={180}
            x="300"
            y="122"
            height="20"
            rx="5"
            fill="#ef4444"
            animate={{width: [180, 300, 260]}}
            transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
          />
        </svg>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed">{current.detail}</p>
    </div>
  );
}

export function InteractiveIllustrationDeck({id}: {id: IllustrationId}) {
  if (id === 'hardware-bus') return <HardwareBusAnimation />;
  if (id === 'os-layers') return <OsLayersAnimation />;
  if (id === 'click-journey') return <ClickJourneyAnimation />;
  if (id === 'troubleshooting-loop') return <TroubleshootingLoopAnimation />;
  if (id === 'binary-bits') return <BinaryBitsAnimation />;
  if (id === 'ports-doors') return <PortsAndSubnetsAnimation />;
  if (id === 'cli-logs') return <CliLogsAnimation />;
  if (id === 'firewall-shield') return <FirewallShieldAnimation />;
  if (id === 'git-workflow') return <GitWorkflowAnimation />;
  if (id === 'tls-handshake') return <TlsHandshakeAnimation />;
  if (id === 'rest-api-status') return <RestApiStatusAnimation />;
  if (id === 'cloud-scale') return <CloudScaleAnimation />;
  if (id === 'observability-pillars') return <ObservabilityPillarsAnimation />;
  return <DataPipelineAnimation />;
}
