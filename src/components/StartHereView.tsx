import {useState} from 'react';
import {ArrowRight, Compass, Gamepad2, Layers} from 'lucide-react';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {AppView, GameId, IllustrationId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {InteractiveIllustrationDeck} from './AnimatedIllustrations';

interface StartHereViewProps {
  progress: UserProgress;
  onNavigate: (view: AppView, gameId?: GameId, moduleId?: string) => void;
}

const PILLARS: {
  id: IllustrationId;
  tabLabel: string;
  number: string;
  title: string;
  summary: string;
  takeaway: string;
}[] = [
  {
    id: 'hardware-bus',
    tabLabel: '01. Inside a Computer',
    number: '01',
    title: 'Hardware: CPU, RAM, Storage & Power',
    summary:
      'Every computer—from a $300 laptop to a massive cloud server—relies on the same four physical parts working together.',
    takeaway:
      'Slow laptops usually run out of RAM (desk space), not SSD storage (the filing cabinet).',
  },
  {
    id: 'os-layers',
    tabLabel: '02. Operating Systems',
    number: '02',
    title: 'OS Layers, Files & User Permissions',
    summary:
      'Windows, macOS, and Linux sit between your apps and physical hardware—managing memory, folders, and security boundaries.',
    takeaway:
      'Least-privilege accounts protect the core OS from accidental clicks or malware.',
  },
  {
    id: 'click-journey',
    tabLabel: '03. How a Click Works',
    number: '03',
    title: 'DHCP, Routers & DNS in Action',
    summary:
      'Opening a webpage triggers a fast four-step relay: get a local IP, translate the domain name, route out securely, and receive the page.',
    takeaway:
      'If numeric IPs respond but website names fail, DNS is almost always the culprit.',
  },
  {
    id: 'troubleshooting-loop',
    tabLabel: '04. Troubleshooting Mindset',
    number: '04',
    title: 'The 6-Step Problem-Solving Loop',
    summary:
      'IT professionals do not memorize every answer—they isolate scope first, test simple causes before complex ones, and document fixes.',
    takeaway:
      'Always ask: "Does this affect one person or everyone?" and "What changed right before it broke?"',
  },
];

export function StartHereView({progress, onNavigate}: StartHereViewProps) {
  const [activePillar, setActivePillar] = useState<IllustrationId>('hardware-bus');
  const current = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0];

  const nextModule =
    CURRICULUM_MODULES.find(
      (m) => !progress.completedModuleIds.includes(m.id)
    ) ?? CURRICULUM_MODULES[0];

  return (
    <div className="space-y-10">
      {/* Intro Banner + Prominent Live Animated Stage */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-sky-700">
              Start Here · Zero Experience Required
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
              What you need to know first when entering IT.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Before touching code or terminal commands, explore how hardware, operating systems, networks, and structured troubleshooting actually fit together using the live animated diagrams.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
              <p className="text-xs font-semibold text-slate-800">
                Active Concept · {current.number}. {current.title}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {current.takeaway}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onNavigate('arcade', 'day1-builder');
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                Play Day 1 Builder Game
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onNavigate('bridge');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Compass className="w-4 h-4" aria-hidden="true" />
                Match My Career
              </button>
            </div>
          </div>
        </div>

        {/* Prominent Interactive Animated Illustration Stage */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  sound.click();
                  setActivePillar(pillar.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePillar === pillar.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {pillar.tabLabel}
              </button>
            ))}
          </div>

          <InteractiveIllustrationDeck id={activePillar} />
        </div>
      </section>

      {/* Recommended Next Step Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-700">
            Up Next in Your Path · {nextModule.tierLabel}
          </p>
          <h2 className="text-lg font-bold text-slate-900 mt-0.5">
            {nextModule.title}
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            {nextModule.summary}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            sound.click();
            onNavigate('roadmap', undefined, nextModule.id);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Continue Lesson ({nextModule.durationMinutes} min)
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </section>

      {/* The 4 Core IT Career Pillars Explained Simply */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              The Big Picture · How Teams Fit Together
            </p>
            <h2 className="text-2xl font-bold text-slate-900">
              How every IT role connects to what you just saw
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.click();
              onNavigate('roadmap');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            Open Full Day 1–Tier 4 Roadmap ({progress.completedModuleIds.length}/{CURRICULUM_MODULES.length})
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-mono text-slate-500">01 · SUPPORT &amp; SYSADMIN</p>
            <h3 className="text-base font-bold text-slate-900">Keep Machines &amp; Users Moving</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Manage laptops, operating systems, accounts, printers, and Wi-Fi using structured troubleshooting.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-mono text-slate-500">02 · NETWORK &amp; CLOUD</p>
            <h3 className="text-base font-bold text-slate-900">Connect &amp; Scale Traffic</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Run routers, DNS, load balancers, and cloud servers so apps stay fast and online for thousands of users.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-mono text-slate-500">03 · CYBERSECURITY</p>
            <h3 className="text-base font-bold text-slate-900">Guard Access &amp; Data</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enforce least-privilege permissions, firewalls, and encryption so threats are blocked before causing outages.
            </p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
            <p className="text-xs font-mono text-slate-500">04 · SOFTWARE &amp; DATA</p>
            <h3 className="text-base font-bold text-slate-900">Build Apps &amp; Insights</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Write applications, automate workflows, and turn database records into reliable reports and decisions.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
