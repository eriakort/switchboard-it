import {useState} from 'react';
import {ArrowRight, Compass, Gamepad2, Layers} from 'lucide-react';
import {getBackgroundBridge} from '../data/backgroundBridges';
import {PRIOR_BACKGROUNDS} from '../data/careerTracks';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {IllustrationId, NavigateFn, TrackId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {IllustrationDeck} from './IllustrationDeck';

interface StartHereViewProps {
  progress: UserProgress;
  onSelectBackground: (backgroundId: string, trackId: TrackId) => void;
  onNavigate: NavigateFn;
}

type IllustrationStageGroup = 'day1' | 'core' | 'advanced';

interface PillarItem {
  id: IllustrationId;
  group: IllustrationStageGroup;
  tabLabel: string;
  number: string;
  title: string;
  takeaway: string;
}

const PILLARS: PillarItem[] = [
  {
    id: 'hardware-bus',
    group: 'day1',
    tabLabel: '01. Inside a PC',
    number: '01',
    title: 'Hardware: CPU, RAM, Storage & Power',
    takeaway:
      'Slow laptops usually run out of RAM (active desk space), not SSD storage (the filing cabinet).',
  },
  {
    id: 'os-layers',
    group: 'day1',
    tabLabel: '02. Operating Systems',
    number: '02',
    title: 'OS Layers, Files & User Permissions',
    takeaway:
      'Least-privilege accounts protect the core OS from accidental clicks or malware.',
  },
  {
    id: 'click-journey',
    group: 'day1',
    tabLabel: '03. How a Click Works',
    number: '03',
    title: 'DHCP, Routers & DNS in Action',
    takeaway:
      'If numeric IPs respond but website names fail, DNS is almost always the culprit.',
  },
  {
    id: 'troubleshooting-loop',
    group: 'day1',
    tabLabel: '04. Troubleshooting',
    number: '04',
    title: 'The 6-Step Problem-Solving Loop',
    takeaway:
      'Always ask: "Does this affect one person or everyone?" and "What changed right before it broke?"',
  },
  {
    id: 'binary-bits',
    group: 'core',
    tabLabel: '05. Binary & Text',
    number: '05',
    title: '8-Bit Binary & ASCII Encoding',
    takeaway:
      'Every letter and number inside software is built from eight 0/1 electrical switches.',
  },
  {
    id: 'ports-doors',
    group: 'core',
    tabLabel: '06. IP vs Ports',
    number: '06',
    title: 'Building Addresses vs Service Doors',
    takeaway:
      'IP addresses locate the server; port numbers (443, 53, 22, 5432) route into the right service.',
  },
  {
    id: 'cli-logs',
    group: 'core',
    tabLabel: '07. CLI & Logs',
    number: '07',
    title: 'Terminal Log Triage & Service Restarts',
    takeaway:
      'Reading proxy error logs and checking listening ports turns vague "502 errors" into a 30-second fix.',
  },
  {
    id: 'firewall-shield',
    group: 'core',
    tabLabel: '08. Firewalls',
    number: '08',
    title: 'Default-Deny Firewall Inspection',
    takeaway:
      'Production firewalls only open required ports (like 443 HTTPS) and drop exposed DB scans.',
  },
  {
    id: 'git-workflow',
    group: 'core',
    tabLabel: '09. Git Branches',
    number: '09',
    title: 'Safe Version Control & Pull Requests',
    takeaway:
      'Branches and Pull Requests keep production main safe while teammates review every change.',
  },
  {
    id: 'tls-handshake',
    group: 'advanced',
    tabLabel: '10. TLS & Auth',
    number: '10',
    title: 'Encrypted Transport & Role Authorization',
    takeaway:
      'TLS proves server identity and encrypts traffic; RBAC enforces what each role may access.',
  },
  {
    id: 'rest-api-status',
    group: 'advanced',
    tabLabel: '11. REST APIs',
    number: '11',
    title: 'API Contracts & 2xx / 4xx / 5xx Status Codes',
    takeaway:
      '401 means prove who you are; 403 means logged in without permission; 503 means backend overload.',
  },
  {
    id: 'cloud-scale',
    group: 'advanced',
    tabLabel: '12. Cloud Scaling',
    number: '12',
    title: 'Load Balancers & Redis Caching',
    takeaway:
      'Caching repetitive reads in RAM cuts database load dramatically during traffic spikes.',
  },
  {
    id: 'observability-pillars',
    group: 'advanced',
    tabLabel: '13. Observability',
    number: '13',
    title: 'Metrics, Logs & Distributed Request Traces',
    takeaway:
      'Metrics trigger the alarm, Logs reveal Container context, and Traces show which hop stalled.',
  },
  {
    id: 'data-pipeline',
    group: 'advanced',
    tabLabel: '14. Data Pipelines',
    number: '14',
    title: 'Idempotent ETL & Warehouse Isolation',
    takeaway:
      'Keep heavy reporting on an isolated warehouse and use idempotent upserts so retries never double-count.',
  },
];

export function StartHereView({
  progress,
  onSelectBackground,
  onNavigate,
}: StartHereViewProps) {
  const [stageGroup, setStageGroup] = useState<IllustrationStageGroup>('day1');
  const [activePillar, setActivePillar] = useState<IllustrationId>('hardware-bus');
  const [changingBackground, setChangingBackground] = useState(false);

  const visiblePillars = PILLARS.filter((p) => p.group === stageGroup);
  const current = PILLARS.find((p) => p.id === activePillar) ?? visiblePillars[0];
  const bridge = getBackgroundBridge(progress.selectedBackgroundId);

  const handleGroupChange = (group: IllustrationStageGroup) => {
    sound.click();
    setStageGroup(group);
    const firstInGroup = PILLARS.find((p) => p.group === group);
    if (firstInGroup) setActivePillar(firstInGroup.id);
  };

  const nextModule =
    CURRICULUM_MODULES.find(
      (m) => !progress.completedModuleIds.includes(m.id)
    ) ?? CURRICULUM_MODULES[0];

  const isNextHeadStart = bridge
    ? bridge.headStartModuleIds.includes(nextModule.id)
    : false;

  return (
    <div className="space-y-10">
      {/* Intro Banner + Prominent Live Animated Visual Atlas */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-sky-700">
              Start Here · Visual IT Atlas (Day 1 to Production)
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
              Understand how IT works before writing a line of code.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore 14 live animated diagrams covering hardware, operating systems, networks, Linux CLI, security, REST APIs, observability, cloud scaling, and data pipelines.
            </p>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
              <p className="text-xs font-semibold text-slate-800">
                Active Visual · {current.number}. {current.title}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {current.takeaway}
              </p>
            </div>

            {bridge && !changingBackground ? (
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-sky-800 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    Connect the Dots · For {bridge.shortLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setChangingBackground(true);
                    }}
                    className="text-xs font-medium text-sky-700 hover:text-sky-900 underline cursor-pointer shrink-0"
                  >
                    Switch field
                  </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {bridge.illustrationBridges[current.id]}
                </p>
              </div>
            ) : (
              <div className="bg-sky-50 border border-sky-200 rounded-lg p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-sky-800 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    Translate every diagram into your background
                  </p>
                  {bridge && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setChangingBackground(false);
                      }}
                      className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Done
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {PRIOR_BACKGROUNDS.map((bg) => {
                    const selected = progress.selectedBackgroundId === bg.id;
                    return (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => {
                          sound.click();
                          onSelectBackground(bg.id, bg.primaryTrack);
                          setChangingBackground(false);
                        }}
                        className={`text-left px-2.5 py-1.5 rounded-md border text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-sky-600 border-sky-600 text-white font-semibold'
                            : 'bg-white border-slate-200 hover:border-sky-400 text-slate-700'
                        }`}
                      >
                        {bg.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
              {(
                [
                  {id: 'day1', label: 'Day 1 Basics (4)'},
                  {id: 'core', label: 'Core Systems (5)'},
                  {id: 'advanced', label: 'Cloud, APIs & SRE (5)'},
                ] as const
              ).map((grp) => (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => handleGroupChange(grp.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    stageGroup === grp.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {grp.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            {visiblePillars.map((pillar) => (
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

          <IllustrationDeck id={activePillar} />
        </div>
      </section>

      {/* Recommended Next Step Banner */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-sky-700">
            Up Next in Your Path · {nextModule.tierLabel}
            {bridge && (
              <span className="text-slate-500">
                {' '}· {isNextHeadStart ? `Head start for ${bridge.shortLabel}` : 'New technical territory'}
              </span>
            )}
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
