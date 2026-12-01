import {useEffect, useState} from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FolderGit2,
  CheckCircle2,
  Gamepad2,
  RotateCcw,
} from 'lucide-react';
import {getBackgroundBridge, getModuleTransitionNote} from '../data/backgroundBridges';
import {PRIOR_BACKGROUNDS} from '../data/careerTracks';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {CAPSTONE_PROJECTS} from '../data/portfolioProjects';
import {CurriculumModule, NavigateFn, TierNumber, TrackId, UserProgress} from '../types';
import {sound} from '../utils/sound';
import {getGameLabel, getTrackLabel} from '../utils/storage';
import {IllustrationDeck} from './IllustrationDeck';

interface RoadmapViewProps {
  initialModuleId?: string | null;
  progress: UserProgress;
  onSelectBackground: (backgroundId: string, trackId: TrackId) => void;
  onCompleteModule: (moduleId: string) => void;
  onNavigate: NavigateFn;
}

type CareerLensFilter = 'all' | 'head-start' | 'new-territory';

const TIER_FILTERS: {value: 'all' | TierNumber; label: string}[] = [
  {value: 'all', label: 'All Tiers'},
  {value: 0, label: 'Day 1 · Start'},
  {value: 1, label: 'Tier 1 · Basics'},
  {value: 2, label: 'Tier 2 · Core'},
  {value: 3, label: 'Tier 3 · Specialty'},
  {value: 4, label: 'Tier 4 · Advanced'},
];

const TRACK_FILTERS: {value: 'all' | TrackId; label: string}[] = [
  {value: 'all', label: 'All Tracks'},
  {value: 'support', label: 'Support & SysAdmin'},
  {value: 'cloud', label: 'Cloud & DevOps'},
  {value: 'security', label: 'Cybersecurity'},
  {value: 'data', label: 'Data'},
  {value: 'engineering', label: 'Engineering'},
];

export function RoadmapView({
  initialModuleId,
  progress,
  onSelectBackground,
  onCompleteModule,
  onNavigate,
}: RoadmapViewProps) {
  const [tierFilter, setTierFilter] = useState<'all' | TierNumber>('all');
  const [trackFilter, setTrackFilter] = useState<'all' | TrackId>('all');
  const [lensFilter, setLensFilter] = useState<CareerLensFilter>('all');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    initialModuleId ?? CURRICULUM_MODULES[0].id
  );
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answerFeedback, setAnswerFeedback] = useState<
    'idle' | 'correct' | 'incorrect'
  >('idle');

  const bridge = getBackgroundBridge(progress.selectedBackgroundId);

  useEffect(() => {
    if (initialModuleId) {
      setTierFilter('all');
      setTrackFilter('all');
      setLensFilter('all');
      setSelectedModuleId(initialModuleId);
      setSelectedAnswer(null);
      setAnswerFeedback('idle');
    }
  }, [initialModuleId]);

  useEffect(() => {
    if (!bridge) {
      setLensFilter('all');
    }
  }, [bridge]);

  const headStartCount = bridge
    ? CURRICULUM_MODULES.filter((m) => bridge.headStartModuleIds.includes(m.id)).length
    : 0;
  const newTerritoryCount = bridge ? CURRICULUM_MODULES.length - headStartCount : 0;

  const filteredModules = CURRICULUM_MODULES.filter((mod) => {
    const matchesTier = tierFilter === 'all' || mod.tier === tierFilter;
    const matchesTrack =
      trackFilter === 'all' || mod.track === 'all' || mod.track === trackFilter;
    if (!bridge || lensFilter === 'all') {
      return matchesTier && matchesTrack;
    }
    const isHeadStart = bridge.headStartModuleIds.includes(mod.id);
    const matchesLens = lensFilter === 'head-start' ? isHeadStart : !isHeadStart;
    return matchesTier && matchesTrack && matchesLens;
  });

  const activeModule: CurriculumModule =
    filteredModules.find((m) => m.id === selectedModuleId) ??
    filteredModules[0] ??
    CURRICULUM_MODULES[0];

  const isCompleted = progress.completedModuleIds.includes(activeModule.id);
  const completionPct = Math.round(
    (progress.completedModuleIds.length / CURRICULUM_MODULES.length) * 100
  );
  const transitionNote = getModuleTransitionNote(
    progress.selectedBackgroundId,
    activeModule.id,
    activeModule.illustrationId
  );
  const activeIsHeadStart = bridge
    ? bridge.headStartModuleIds.includes(activeModule.id)
    : false;
  const activeIsPriorityStretch = bridge
    ? bridge.priorityStretchModuleIds.includes(activeModule.id)
    : false;

  const handleSelectModule = (id: string) => {
    sound.click();
    setSelectedModuleId(id);
    setSelectedAnswer(null);
    setAnswerFeedback('idle');
  };

  const handleCheckAnswer = () => {
    if (selectedAnswer === null) return;
    if (selectedAnswer === activeModule.check.correctIndex) {
      sound.success();
      setAnswerFeedback('correct');
      onCompleteModule(activeModule.id);
    } else {
      sound.error();
      setAnswerFeedback('incorrect');
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Progress Bar */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Structured Curriculum · Day 1 Orientation to Production Systems
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              IT Skill Roadmap
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Start at Day 1 with zero prior tech background and progress through Tier 4 cloud and architecture mastery.
            </p>
          </div>
          <div className="lg:w-72 shrink-0 bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-2">
              <span>Roadmap Completion</span>
              <span className="tabular-nums font-mono">
                {progress.completedModuleIds.length}/{CURRICULUM_MODULES.length} ({completionPct}%)
              </span>
            </div>
            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-transform duration-300 origin-left"
                style={{width: `${completionPct}%`}}
              />
            </div>
          </div>
        </div>

        {/* Interactive Segmented Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {TIER_FILTERS.map((tf) => (
              <button
                key={String(tf.value)}
                type="button"
                onClick={() => {
                  sound.click();
                  setTierFilter(tf.value);
                  setSelectedAnswer(null);
                  setAnswerFeedback('idle');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tierFilter === tf.value
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tf.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {TRACK_FILTERS.map((tr) => (
              <button
                key={tr.value}
                type="button"
                onClick={() => {
                  sound.click();
                  setTrackFilter(tr.value);
                  setSelectedAnswer(null);
                  setAnswerFeedback('idle');
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  trackFilter === tr.value
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr.label}
              </button>
            ))}
          </div>
        </div>

        {/* Career-Transition Lens Bar */}
        <div className="pt-4 border-t border-slate-100">
          {bridge ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs text-slate-600 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                <span>
                  <span className="font-semibold text-slate-800">{bridge.shortLabel} Lens:</span>{' '}
                  spot built-in head starts vs new technical territory ({bridge.familiarAnchor}).
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
                {(
                  [
                    {value: 'all', label: `All (${CURRICULUM_MODULES.length})`},
                    {value: 'head-start', label: `Head Starts (${headStartCount})`},
                    {value: 'new-territory', label: `New Territory (${newTerritoryCount})`},
                  ] as const
                ).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setLensFilter(item.value);
                      setSelectedAnswer(null);
                      setAnswerFeedback('idle');
                    }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                      lensFilter === item.value
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <p className="text-xs text-slate-600 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                Coming from another field? Pick your background to mark built-in head starts and translate lessons:
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {PRIOR_BACKGROUNDS.map((bg) => (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onSelectBackground(bg.id, bg.primaryTrack);
                    }}
                    className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-sky-50 border border-slate-200 hover:border-sky-300 text-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {bg.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Two-Zone Sandbox Layout: Lesson List + Interactive Concept Workspace */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredModules.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-xs text-slate-600 space-y-2">
              <p>No lessons match that exact combination of tier, track, and career lens.</p>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setTierFilter('all');
                  setTrackFilter('all');
                  setLensFilter('all');
                }}
                className="text-sky-700 font-semibold underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredModules.map((mod, index) => {
              const done = progress.completedModuleIds.includes(mod.id);
              const active = activeModule.id === mod.id;
              const isHeadStart = bridge ? bridge.headStartModuleIds.includes(mod.id) : false;
              const isPriorityStretch = bridge
                ? bridge.priorityStretchModuleIds.includes(mod.id)
                : false;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-white border-sky-600 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1">
                    <span>
                      {String(index + 1).padStart(2, '0')}. {mod.tierLabel}
                      {bridge && isHeadStart && (
                        <span className="text-emerald-700 font-semibold"> · Head start</span>
                      )}
                      {bridge && !isHeadStart && isPriorityStretch && (
                        <span className="text-amber-700 font-semibold"> · Priority new skill</span>
                      )}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {done ? 'Completed' : `${mod.durationMinutes} min`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {mod.title}
                    </h3>
                    {done && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 shrink-0"
                        aria-label="Completed"
                      />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Interactive Lesson Deck */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs text-slate-500">
                {activeModule.tierLabel} · {activeModule.durationMinutes} min ·{' '}
                {activeModule.track === 'all'
                  ? 'Required for all tracks'
                  : getTrackLabel(activeModule.track)}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {activeModule.title}
              </h2>
            </div>
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Mastered (+100 XP)
              </span>
            )}
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {activeModule.summary}
          </p>

          {/* Prominent Animated Illustration when available */}
          {activeModule.illustrationId && (
            <IllustrationDeck id={activeModule.illustrationId} />
          )}

          {/* Mental Model Callout */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5">
            <p className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
              Everyday Mental Model
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              {activeModule.mentalModel}
            </p>
          </div>

          {/* Personalized Prior-Career Bridge Callout */}
          {bridge && transitionNote && (
            <div className="bg-sky-50 border border-sky-200 rounded-lg p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-sky-800 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                  Connect the Dots · From Your {bridge.shortLabel} Experience
                </p>
                <span
                  className={`text-xs font-semibold ${
                    activeIsHeadStart
                      ? 'text-emerald-700'
                      : activeIsPriorityStretch
                        ? 'text-amber-700'
                        : 'text-slate-600'
                  }`}
                >
                  {activeIsHeadStart
                    ? 'Built-in head start'
                    : activeIsPriorityStretch
                      ? 'Priority new skill'
                      : 'New technical territory'}
                </span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {transitionNote.connection}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed pt-1 border-t border-sky-200/70">
                <span className="font-semibold text-slate-900">How to leverage what you know:</span>{' '}
                {transitionNote.leverageTip}
              </p>
            </div>
          )}

          {/* Key Concepts */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">
              What You Will Be Able to Explain
            </p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {activeModule.keyConcepts.map((concept) => (
                <li key={concept} className="flex items-start gap-2">
                  <span className="text-sky-600 font-bold" aria-hidden="true">
                    —
                  </span>
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Reference Snippet */}
          <div className="bg-slate-900 text-slate-100 rounded-lg p-4 space-y-2">
            <p className="text-xs text-slate-400">{activeModule.handsOnSnippet.label}</p>
            <pre className="text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed text-sky-200">
              {activeModule.handsOnSnippet.code}
            </pre>
          </div>

          {/* Interactive Concept Check */}
          <div className="border-t border-slate-200 pt-6 space-y-4">
            <p className="text-xs font-semibold text-sky-700">
              Concept Mastery Check
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {activeModule.check.question}
            </p>

            <div className="space-y-2">
              {activeModule.check.options.map((opt, idx) => {
                const selected = selectedAnswer === idx;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setSelectedAnswer(idx);
                      setAnswerFeedback('idle');
                    }}
                    className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-sky-50 border-sky-600 text-slate-900 font-medium'
                        : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {answerFeedback === 'correct' && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                <p className="font-semibold">Correct — Module Mastered</p>
                <p className="text-emerald-800 mt-0.5">
                  {activeModule.check.explanation}
                </p>
              </div>
            )}

            {answerFeedback === 'incorrect' && (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
                <p className="font-semibold">Not quite — Review the mental model above</p>
                <p className="text-amber-800 mt-0.5">
                  Check the code snippet and try another option.
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckAnswer}
                  disabled={selectedAnswer === null}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-500 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>
                {answerFeedback !== 'idle' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnswer(null);
                      setAnswerFeedback('idle');
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>

              {activeModule.linkedGame && (
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    onNavigate('arcade', activeModule.linkedGame);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Practice in {getGameLabel(activeModule.linkedGame)}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

          {/* Where this lesson gets used in real portfolio work */}
          {(() => {
            const uses = CAPSTONE_PROJECTS.flatMap((project) =>
              project.milestones
                .filter((m) => m.moduleIds.includes(activeModule.id))
                .map((m) => ({project, milestone: m}))
            );
            if (uses.length === 0) return null;
            return (
              <div className="border-t border-slate-100 pt-5 space-y-3">
                <p className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                  <FolderGit2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Put it into practice: portfolio milestones that use this lesson
                </p>
                <ul className="space-y-2">
                  {uses.map(({project, milestone}) => (
                    <li key={`${project.id}:${milestone.id}`}>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onNavigate('guide', undefined, project.id);
                        }}
                        className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-emerald-500 bg-white cursor-pointer"
                      >
                        <span className="block text-xs text-slate-500">
                          {getTrackLabel(project.track)} · {project.title}
                        </span>
                        <span className="block text-sm text-slate-800">{milestone.task}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })()}
          </div>
        </div>
      </section>
    </div>
  );
}
