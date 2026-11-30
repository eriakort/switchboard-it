import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  FolderGit2,
  Lock,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import {
  CAREER_TRACKS,
  CERTIFICATIONS_CHECKED_ON,
  INTERVIEW_DRILLS,
} from '../data/careerTracks';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {CAPSTONE_PROJECTS} from '../data/portfolioProjects';
import {REAL_LABS} from '../data/realLabs';
import {GameId, NavigateFn, ProjectLevel, TierNumber, TrackId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {getTrackLabel, labCheckKey, milestoneKey} from '../utils/storage';

const LEVEL_LABEL: Record<ProjectLevel, string> = {
  starter: 'Starter',
  core: 'Core',
  stretch: 'Stretch',
};

const formatCheckedDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

interface FieldGuideViewProps {
  initialProjectId?: string | null;
  progress: UserProgress;
  onToggleMilestone: (key: string) => void;
  onNavigate: NavigateFn;
  onCompleteDrill: (drillId: string) => void;
  onResetAllProgress: () => void;
}

export function FieldGuideView({
  initialProjectId,
  progress,
  onToggleMilestone,
  onNavigate,
  onCompleteDrill,
  onResetAllProgress,
}: FieldGuideViewProps) {
  const initialProject = CAPSTONE_PROJECTS.find((p) => p.id === initialProjectId);
  const [activeTrack, setActiveTrack] = useState<TrackId>(
    initialProject?.track ?? progress.selectedTrackId
  );
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initialProject?.id ?? null
  );
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({});
  const [copiedResume, setCopiedResume] = useState(false);

  // Opening the guide on a specific project (e.g. from the Roadmap or a lab)
  useEffect(() => {
    const project = CAPSTONE_PROJECTS.find((p) => p.id === initialProjectId);
    if (project) {
      setActiveTrack(project.track);
      setActiveProjectId(project.id);
    }
  }, [initialProjectId]);
  const [confirmReset, setConfirmReset] = useState(false);

  // GitHub Maintainer Studio draft state
  const [draftTitle, setDraftTitle] = useState('Zero-Downtime Rolling Deployments');
  const [draftTier, setDraftTier] = useState<TierNumber>(3);
  const [draftSummary, setDraftSummary] = useState(
    'Deploy new application versions sequentially behind health checks so active user sessions never drop.'
  );
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  const trackInfo = CAREER_TRACKS[activeTrack];
  const trackProjects = CAPSTONE_PROJECTS.filter((c) => c.track === activeTrack);
  const activeCapstone =
    trackProjects.find((c) => c.id === activeProjectId) ?? trackProjects[0] ?? CAPSTONE_PROJECTS[0];

  const isMilestoneDone = (projectId: string, milestoneId: string) =>
    Boolean(progress.milestoneChecks[milestoneKey(projectId, milestoneId)]);
  const totalMilestones = CAPSTONE_PROJECTS.reduce((n, p) => n + p.milestones.length, 0);
  const doneMilestones = CAPSTONE_PROJECTS.reduce(
    (n, p) => n + p.milestones.filter((m) => isMilestoneDone(p.id, m.id)).length,
    0
  );
  const labIds = Object.keys(REAL_LABS) as GameId[];
  const completedLabs = labIds.filter((id) =>
    REAL_LABS[id].checks.every((c) => progress.labChecks[labCheckKey(id, c.id)])
  ).length;

  // Readiness counts real-world proof (milestones, labs) alongside in-app practice.
  const totalItems =
    CURRICULUM_MODULES.length + 6 + INTERVIEW_DRILLS.length + totalMilestones + labIds.length;
  const completedItems =
    progress.completedModuleIds.length +
    progress.completedGames.length +
    progress.completedDrills.length +
    doneMilestones +
    completedLabs;
  const readinessPct = Math.round((completedItems / totalItems) * 100);
  const circumference = 2 * Math.PI * 36;
  const strokeOffset = circumference - (circumference * readinessPct) / 100;

  const completedMilestoneCount = activeCapstone.milestones.filter((m) =>
    isMilestoneDone(activeCapstone.id, m.id)
  ).length;
  const projectComplete = completedMilestoneCount === activeCapstone.milestones.length;
  const moduleTitle = (id: string) => CURRICULUM_MODULES.find((m) => m.id === id)?.title ?? id;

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
              <p>
                {doneMilestones}/{totalMilestones} Portfolio milestones
              </p>
              <p>
                {completedLabs}/{labIds.length} Real-world labs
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
                  setActiveProjectId(null);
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
            <ul className="space-y-3 text-sm text-slate-700">
              {trackInfo.certifications.map((cert) => (
                <li key={cert.name} className="space-y-0.5">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-start gap-1 font-medium text-slate-900 hover:text-sky-700 underline decoration-slate-300 underline-offset-2"
                  >
                    {cert.name}
                    <ExternalLink className="w-3 h-3 mt-1 shrink-0" aria-hidden="true" />
                    <span className="sr-only">(opens official page)</span>
                  </a>
                  <p className="text-xs text-slate-500">
                    {cert.issuer}
                    {cert.kind === 'course' && (
                      <span className="ml-1.5 px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-medium">
                        Course, not a certification
                      </span>
                    )}
                  </p>
                  {cert.note && <p className="text-xs text-slate-600">{cert.note}</p>}
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              Checked against official pages on {formatCheckedDate(CERTIFICATIONS_CHECKED_ON)}. Exams
              change versions and get retired, so confirm on the official page before you pay.
            </p>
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
                <span className="text-xs text-slate-500 block">Later roles, with experience</span>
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

      {/* Portfolio Projects: starter → core → stretch, with saved milestones */}
      <section
        aria-labelledby="portfolio-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-3">
          <p className="text-xs font-medium text-sky-700">
            Portfolio Proof · {getTrackLabel(activeTrack)}
          </p>
          <h2 id="portfolio-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
            Build evidence an employer can open
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">
            Each project ends in something you can link to: a repository, a write-up or screenshots.
            Start small and work up.
          </p>
          <div role="tablist" aria-label="Portfolio projects" className="flex flex-wrap gap-2 pt-1">
            {trackProjects.map((p) => {
              const selected = p.id === activeCapstone.id;
              const done = p.milestones.filter((m) => isMilestoneDone(p.id, m.id)).length;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    sound.click();
                    setActiveProjectId(p.id);
                    setCopiedResume(false);
                  }}
                  className={`text-left px-3.5 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    selected
                      ? 'bg-sky-50 border-sky-600 text-slate-900'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span className="block font-semibold">
                    {LEVEL_LABEL[p.level]} · {p.estimatedHours}
                  </span>
                  <span className="block">{p.title}</span>
                  <span className="block text-slate-500 tabular-nums">
                    {done}/{p.milestones.length} done
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{activeCapstone.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{activeCapstone.summary}</p>
            <p className="text-xs text-slate-500 mt-1">
              {activeCapstone.stackTags.join(' · ')} · Rough effort: {activeCapstone.estimatedHours}
            </p>
          </div>
          <span className="text-xs font-mono text-slate-600 tabular-nums shrink-0">
            {completedMilestoneCount} / {activeCapstone.milestones.length} Milestones Done
          </span>
        </div>

        {activeCapstone.safetyNote && (
          <div role="note" className="flex gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-950">
            <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
            <p>{activeCapstone.safetyNote}</p>
          </div>
        )}

        <ol className="space-y-3">
          {activeCapstone.milestones.map((ms, idx) => {
            const key = milestoneKey(activeCapstone.id, ms.id);
            const done = isMilestoneDone(activeCapstone.id, ms.id);
            return (
              <li
                key={key}
                className={`rounded-xl border p-4 space-y-3 transition-colors ${
                  done ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 accent-emerald-600 cursor-pointer"
                    checked={done}
                    onChange={() => {
                      sound.toggle(!done);
                      onToggleMilestone(key);
                    }}
                  />
                  <span className="space-y-1">
                    <span className="block text-xs font-mono text-slate-500">STAGE 0{idx + 1}</span>
                    <span className="block text-sm font-medium text-slate-900">{ms.task}</span>
                    <span className="block text-sm text-slate-700">
                      <span className="font-semibold">Evidence: </span>
                      {ms.evidence}
                    </span>
                  </span>
                </label>
                <div className="flex flex-wrap items-center gap-2 pl-7">
                  <span className="text-xs text-slate-500">Learn it first:</span>
                  {ms.moduleIds.map((mid) => (
                    <button
                      key={mid}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onNavigate('roadmap', undefined, mid);
                      }}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white border border-slate-200 hover:border-sky-500 text-xs text-slate-700 cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3" aria-hidden="true" />
                      {moduleTitle(mid)}
                    </button>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>

        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500"
            animate={{
              width: `${(completedMilestoneCount / activeCapstone.milestones.length) * 100}%`,
            }}
            transition={{duration: 0.3}}
          />
        </div>

        {/* Résumé template: only copyable once the work is done */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-700">Résumé line template</p>
            <p className="text-sm text-slate-800 mt-1">&ldquo;{activeCapstone.resumeTemplate}&rdquo;</p>
            <p className="text-xs text-slate-500 mt-1">
              Replace every [bracket] with your own real results. Only claim what you actually built.
            </p>
          </div>
          <button
            type="button"
            disabled={!projectComplete}
            onClick={() => {
              sound.click();
              copyText(activeCapstone.resumeTemplate, () => {
                setCopiedResume(true);
                setTimeout(() => setCopiedResume(false), 1800);
              });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:border-slate-300 disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold text-slate-800 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            {!projectComplete ? (
              <>
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Finish all milestones to copy
              </>
            ) : copiedResume ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                Copied Template
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Template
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
