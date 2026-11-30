import {useState} from 'react';
import {motion} from 'motion/react';
import {
  Award,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FolderGit2,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  CAPSTONE_PROJECTS,
  CAREER_TRACKS,
  INTERVIEW_DRILLS,
} from '../data/careerTracks';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {TierNumber, TrackId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {getTrackLabel} from '../utils/storage';

interface FieldGuideViewProps {
  progress: UserProgress;
  onCompleteDrill: (drillId: string) => void;
  onResetAllProgress: () => void;
}

export function FieldGuideView({
  progress,
  onCompleteDrill,
  onResetAllProgress,
}: FieldGuideViewProps) {
  const [activeTrack, setActiveTrack] = useState<TrackId>(progress.selectedTrackId);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [checkedMilestones, setCheckedMilestones] = useState<Record<string, boolean>>({});
  const [copiedResume, setCopiedResume] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // GitHub Maintainer Studio draft state
  const [draftTitle, setDraftTitle] = useState('Zero-Downtime Rolling Deployments');
  const [draftTier, setDraftTier] = useState<TierNumber>(3);
  const [draftSummary, setDraftSummary] = useState(
    'Deploy new application versions sequentially behind health checks so active user sessions never drop.'
  );
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const trackInfo = CAREER_TRACKS[activeTrack];
  const activeCapstone =
    CAPSTONE_PROJECTS.find((c) => c.track === activeTrack) ?? CAPSTONE_PROJECTS[0];

  const totalItems = CURRICULUM_MODULES.length + 6 + INTERVIEW_DRILLS.length;
  const completedItems =
    progress.completedModuleIds.length +
    progress.completedGames.length +
    progress.completedDrills.length;
  const readinessPct = Math.round((completedItems / totalItems) * 100);
  const circumference = 2 * Math.PI * 36;
  const strokeOffset = circumference - (circumference * readinessPct) / 100;

  const completedMilestoneCount = activeCapstone.milestones.filter(
    (_, idx) => checkedMilestones[`${activeCapstone.id}-${idx}`]
  ).length;

  const generatedTsSnippet = `  {
    id: '${draftTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}',
    tier: ${draftTier},
    tierLabel: '${
      draftTier === 0
        ? 'Day 1 · Absolute Beginning'
        : draftTier === 1
          ? 'Tier 1 · Foundations'
          : draftTier === 2
            ? 'Tier 2 · Core Practitioner'
            : draftTier === 3
              ? 'Tier 3 · Specialization'
              : 'Tier 4 · Advanced Mastery'
    }',
    track: '${activeTrack}',
    title: '${draftTitle.replace(/'/g, "\\'")}',
    durationMinutes: 15,
    summary: '${draftSummary.replace(/'/g, "\\'")}',
    mentalModel: 'Add everyday analogy here.',
    keyConcepts: ['Concept 1', 'Concept 2'],
    handsOnSnippet: {
      label: 'Example Verification',
      code: '$ kubectl rollout status deployment/web-api',
    },
    check: {
      question: 'Add diagnostic mastery question here?',
      options: ['Option A', 'Option B', 'Option C'],
      correctIndex: 0,
      explanation: 'Explain why Option A is correct.',
    },
  },`;

  const copyText = (text: string, onSuccess: () => void) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => {});
    }
  };

  return (
    <div className="space-y-8">
      {/* Career Readiness & Certification Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Job Transition Toolkit · Readiness, Capstones &amp; GitHub Authoring
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Field Guide &amp; Career Launchpad
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Track your overall job-transition readiness, build a track-specific portfolio project, and practice realistic hiring-manager interview drills.
            </p>
          </div>

          {/* Animated SVG Career Readiness Ring */}
          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-4 shrink-0">
            <svg width="88" height="88" viewBox="0 0 88 88" role="img" aria-label={`Overall readiness ${readinessPct}%`}>
              <circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="7"
              />
              <motion.circle
                cx="44"
                cy="44"
                r="36"
                fill="none"
                stroke="#0284c7"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{strokeDashoffset: circumference}}
                animate={{strokeDashoffset: strokeOffset}}
                transition={{duration: 0.7, ease: 'easeOut'}}
                transform="rotate(-90 44 44)"
              />
              <text
                x="44"
                y="48"
                textAnchor="middle"
                fill="#0f172a"
                fontSize="15"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {readinessPct}%
              </text>
            </svg>
            <div className="text-xs text-slate-600 space-y-1 tabular-nums">
              <p className="font-semibold text-slate-900">Track Readiness</p>
              <p>
                {progress.completedModuleIds.length}/{CURRICULUM_MODULES.length} Lessons
              </p>
              <p>{progress.completedGames.length}/6 Games</p>
              <p>
                {progress.completedDrills.length}/{INTERVIEW_DRILLS.length} Drills
              </p>
            </div>
          </div>
        </div>

        {/* Track Filter */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-600">
            Inspect Track Credentials &amp; Capstone:
          </span>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(Object.keys(CAREER_TRACKS) as TrackId[]).map((tid) => (
              <button
                key={tid}
                type="button"
                onClick={() => {
                  sound.click();
                  setActiveTrack(tid);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTrack === tid
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tid === 'support'
                  ? 'Support'
                  : tid === 'cloud'
                    ? 'Cloud'
                    : tid === 'security'
                      ? 'Security'
                      : tid === 'data'
                        ? 'Data'
                        : 'Engineering'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Award className="w-4 h-4 text-sky-600" aria-hidden="true" />
              <span>Recommended Certifications</span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {trackInfo.starterCerts.map((cert, i) => (
                <li key={cert}>
                  0{i + 1}. {cert}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <p className="text-xs font-semibold text-slate-800">
              Target Job Titles
            </p>
            <div className="space-y-1.5 text-sm text-slate-700">
              <p>
                <span className="text-xs text-slate-500 block">First Role</span>
                {trackInfo.entryRoles.join(' · ')}
              </p>
              <p className="pt-2">
                <span className="text-xs text-slate-500 block">3–5 Year Horizon</span>
                {trackInfo.advancedRoles.join(' · ')}
              </p>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
            <p className="text-xs font-semibold text-slate-800">
              How to Frame Your Background
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {trackInfo.transferableStrengths.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Portfolio Capstone Lab */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Portfolio Proof · {getTrackLabel(activeTrack)} · {activeCapstone.estimatedHours}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {activeCapstone.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              {activeCapstone.summary}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
            {completedMilestoneCount} / {activeCapstone.milestones.length} Milestones Checked
          </span>
        </div>

        {/* Animated Capstone Build Pipeline */}
        <div className="bg-slate-900 rounded-xl p-5 text-white space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {activeCapstone.milestones.map((ms, idx) => {
              const key = `${activeCapstone.id}-${idx}`;
              const done = Boolean(checkedMilestones[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    sound.toggle(!done);
                    setCheckedMilestones((prev) => ({...prev, [key]: !done}));
                  }}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    done
                      ? 'bg-emerald-950/70 border-emerald-500 text-emerald-100'
                      : 'bg-slate-950 border-slate-800 hover:border-sky-500 text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span>STAGE 0{idx + 1}</span>
                    <span className={done ? 'text-emerald-400' : 'text-slate-500'}>
                      {done ? 'DONE' : 'TO BUILD'}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">{ms}</p>
                </button>
              );
            })}
          </div>

          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-emerald-500"
              animate={{
                width: `${(completedMilestoneCount / activeCapstone.milestones.length) * 100}%`,
              }}
              transition={{duration: 0.3}}
            />
          </div>
        </div>

        {/* Resume Bullet Copy Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-700">
              Resume-Ready Impact Bullet ({activeCapstone.stackTags.join(' · ')})
            </p>
            <p className="text-sm text-slate-800 mt-1">
              &ldquo;{activeCapstone.resumeBullet}&rdquo;
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.click();
              copyText(activeCapstone.resumeBullet, () => {
                setCopiedResume(true);
                setTimeout(() => setCopiedResume(false), 1800);
              });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedResume ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                Copied Bullet
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Bullet
              </>
            )}
          </button>
        </div>
      </section>

      {/* Interactive Mock Interview Drills */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Scenario Interview Practice
            </h2>
            <p className="text-sm text-slate-600">
              Choose the strongest response to realistic IT hiring scenarios (+75 XP each).
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            {progress.completedDrills.length} / {INTERVIEW_DRILLS.length} Drills Completed
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {INTERVIEW_DRILLS.map((drill) => {
            const chosenIdx = selectedOptions[drill.id];
            const chosenOption =
              chosenIdx !== undefined ? drill.options[chosenIdx] : null;
            const isMastered = progress.completedDrills.includes(drill.id);

            return (
              <div
                key={drill.id}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {getTrackLabel(drill.track)} · {drill.level}
                    </span>
                    {isMastered && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Mastered
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-slate-900 flex items-start gap-2">
                      <MessageSquare
                        className="w-4 h-4 text-sky-600 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{drill.prompt}</span>
                    </h3>
                    <p className="text-xs text-slate-500 pl-6">{drill.context}</p>
                  </div>

                  <div className="space-y-2">
                    {drill.options.map((opt, idx) => {
                      const isPicked = chosenIdx === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setSelectedOptions((prev) => ({
                              ...prev,
                              [drill.id]: idx,
                            }));
                            if (opt.isStrong) {
                              sound.success();
                              onCompleteDrill(drill.id);
                            } else {
                              sound.error();
                            }
                          }}
                          className={`w-full text-left p-3 text-sm rounded-lg border transition-colors cursor-pointer ${
                            isPicked
                              ? opt.isStrong
                                ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                                : 'bg-amber-50 border-amber-500 text-amber-950'
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {chosenOption && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs leading-relaxed ${
                      chosenOption.isStrong
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <p className="font-semibold">
                      {chosenOption.isStrong ? 'Strong Response' : 'Needs Refinement'}
                    </p>
                    <p className="mt-0.5">{chosenOption.feedback}</p>
                    <p className="mt-1.5 text-slate-700 font-medium">
                      Key Takeaway: {drill.takeaway}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* GitHub Maintainer Content Studio */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <p className="text-xs font-medium text-sky-700 flex items-center gap-1.5">
              <FolderGit2 className="w-4 h-4" aria-hidden="true" />
              GitHub Prototype Authoring Studio
            </p>
            <h2 className="text-lg font-bold text-slate-900 mt-0.5">
              Draft a New Module for <code className="text-sky-700">src/data/curriculum.ts</code>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              sound.click();
              copyText(generatedTsSnippet, () => {
                setCopiedSnippet(true);
                setTimeout(() => setCopiedSnippet(false), 1800);
              });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedSnippet ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                Copied Module Code
              </>
            ) : (
              <>
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                Copy TypeScript Snippet
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div>
              <label htmlFor="draft-title" className="block text-xs font-medium text-slate-700 mb-1">
                Module Title
              </label>
              <input
                id="draft-title"
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
            <div>
              <label htmlFor="draft-tier" className="block text-xs font-medium text-slate-700 mb-1">
                Target Tier
              </label>
              <select
                id="draft-tier"
                value={draftTier}
                onChange={(e) => setDraftTier(Number(e.target.value) as TierNumber)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:border-sky-600"
              >
                <option value={0}>Day 1 · Absolute Beginning</option>
                <option value={1}>Tier 1 · Foundations</option>
                <option value={2}>Tier 2 · Core Practitioner</option>
                <option value={3}>Tier 3 · Specialization</option>
                <option value={4}>Tier 4 · Advanced Mastery</option>
              </select>
            </div>
            <div>
              <label htmlFor="draft-summary" className="block text-xs font-medium text-slate-700 mb-1">
                Plain-English Summary
              </label>
              <textarea
                id="draft-summary"
                rows={3}
                value={draftSummary}
                onChange={(e) => setDraftSummary(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-sky-600"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-4">
            <pre className="text-xs font-mono text-sky-200 overflow-x-auto leading-relaxed">
              {generatedTsSnippet}
            </pre>
          </div>
        </div>
      </section>

      {/* Local Save Reset Control */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Browser Progress &amp; Local Reset
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Progress is saved locally in your browser. Resetting clears lesson completions, game scores, and interview drills.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
