import {useState} from 'react';
import {
  CheckCircle2,
  Circle,
  Check,
  Copy,
  Lightbulb,
  MessageSquare,
  PenLine,
} from 'lucide-react';
import {PRIOR_BACKGROUNDS} from '../data/careerTracks';
import {INTERVIEW_DRILLS, STORY_QUESTIONS} from '../data/interviewPractice';
import {NavigateFn, StoryDraft, TrackId, UserProgress} from '../types';
import {
  EMPTY_STORY,
  formatStory,
  isStoryComplete,
  stableOptionOrder,
  storyChecks,
} from '../utils/interview';
import {sound} from '../utils/sound';
import {getTrackLabel, STORY_FIELD_MAX} from '../utils/storage';

interface InterviewPracticeProps {
  activeTrack: TrackId;
  progress: UserProgress;
  onCompleteDrill: (drillId: string) => void;
  onSaveStory: (questionId: string, draft: StoryDraft) => void;
  onNavigate: NavigateFn;
}

const STORY_PARTS: {key: keyof StoryDraft; label: string; hint: string}[] = [
  {key: 'situation', label: 'Situation', hint: 'Where were you and what was going on? One or two sentences.'},
  {key: 'task', label: 'Task', hint: 'What were you responsible for? What was at stake?'},
  {key: 'action', label: 'Action', hint: 'What did you do, step by step? Say "I", not "we".'},
  {
    key: 'result',
    label: 'Result',
    hint: 'What happened? Use a number if you can: time saved, people helped, errors cut.',
  },
];

export function InterviewPractice({
  activeTrack,
  progress,
  onCompleteDrill,
  onSaveStory,
  onNavigate,
}: InterviewPracticeProps) {
  const [showAllTracks, setShowAllTracks] = useState(false);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [activeQuestionId, setActiveQuestionId] = useState(STORY_QUESTIONS[0].id);
  const [copiedStory, setCopiedStory] = useState(false);

  const drills = showAllTracks
    ? INTERVIEW_DRILLS
    : INTERVIEW_DRILLS.filter((d) => d.track === activeTrack);

  const background = PRIOR_BACKGROUNDS.find((b) => b.id === progress.selectedBackgroundId);
  const activeQuestion =
    STORY_QUESTIONS.find((q) => q.id === activeQuestionId) ?? STORY_QUESTIONS[0];
  const story = progress.stories[activeQuestion.id] ?? EMPTY_STORY;
  const checks = storyChecks(story);
  const completedStories = STORY_QUESTIONS.filter((q) => isStoryComplete(progress.stories[q.id])).length;

  return (
    <>
      {/* Scenario drills */}
      <section aria-labelledby="drills-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 id="drills-heading" className="text-xl font-bold text-slate-900">
              Scenario Interview Practice
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl">
              Write your own answer first, then compare it with the options. The weaker options are
              things real candidates say, so read the feedback even when you get it right.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-slate-500 tabular-nums">
              {progress.completedDrills.length} / {INTERVIEW_DRILLS.length} drills done
            </span>
            <button
              type="button"
              onClick={() => setShowAllTracks((v) => !v)}
              className="px-3 py-1.5 text-xs font-medium rounded-md border border-slate-200 bg-white hover:border-slate-300 text-slate-700 cursor-pointer"
            >
              {showAllTracks ? `Only ${getTrackLabel(activeTrack)}` : 'Show all tracks'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {drills.map((drill) => {
            const order = stableOptionOrder(
              drill.id,
              drill.options.map((o) => o.label)
            );
            const chosenIdx = picked[drill.id];
            const chosen = chosenIdx !== undefined ? drill.options[chosenIdx] : null;
            const isDone = progress.completedDrills.includes(drill.id);
            const isRevealed = revealed[drill.id] || chosen !== null;
            const answerId = `answer-${drill.id}`;

            return (
              <article
                key={drill.id}
                aria-labelledby={`prompt-${drill.id}`}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    {getTrackLabel(drill.track)} · {drill.level}
                  </span>
                  {isDone && (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Done
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3
                    id={`prompt-${drill.id}`}
                    className="text-base font-semibold text-slate-900 flex items-start gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-sky-600 shrink-0 mt-1" aria-hidden="true" />
                    <span>{drill.prompt}</span>
                  </h3>
                  <p className="text-xs text-slate-500 pl-6">{drill.context}</p>
                </div>

                <div className="space-y-2">
                  <label htmlFor={answerId} className="text-xs font-semibold text-slate-700">
                    Your answer first (optional, not saved)
                  </label>
                  <textarea
                    id={answerId}
                    rows={3}
                    value={drafts[drill.id] ?? ''}
                    onChange={(e) => setDrafts((prev) => ({...prev, [drill.id]: e.target.value}))}
                    placeholder="How would you answer out loud?"
                    className="w-full text-sm p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none"
                  />
                  {!isRevealed && (
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setRevealed((prev) => ({...prev, [drill.id]: true}));
                      }}
                      className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
                    >
                      Show answer options
                    </button>
                  )}
                </div>

                {isRevealed && (
                  <div className="space-y-2" role="group" aria-label="Answer options">
                    {order.map((idx) => {
                      const opt = drill.options[idx];
                      const isPicked = chosenIdx === idx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          aria-pressed={isPicked}
                          onClick={() => {
                            setPicked((prev) => ({...prev, [drill.id]: idx}));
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
                )}

                {chosen && (
                  <div
                    className={`p-3.5 rounded-lg border text-xs leading-relaxed space-y-2 ${
                      chosen.isStrong
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <p>
                      <span className="font-semibold">
                        {chosen.isStrong ? 'Strong answer. ' : 'Not the strongest. '}
                      </span>
                      {chosen.feedback}
                    </p>
                    <div className="text-slate-800">
                      <p className="font-semibold">A strong answer covers:</p>
                      <ul className="list-disc pl-5 space-y-0.5 mt-1">
                        {drill.rubric.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                      {(drafts[drill.id] ?? '').trim() && (
                        <p className="mt-1 text-slate-600">Compare these with what you wrote above.</p>
                      )}
                    </div>
                    <p className="text-slate-700 font-medium">Takeaway: {drill.takeaway}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Story builder */}
      <section
        aria-labelledby="stories-heading"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1 inline-flex items-center gap-1.5">
              <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
              Story builder
            </p>
            <h2 id="stories-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
              Turn your old job into interview stories
            </h2>
            <p className="text-sm text-slate-600 max-w-2xl mt-1">
              Most interviews include "tell me about a time…" questions. This is where your previous
              career is an advantage. Draft each answer in four parts: situation, task, action, result.
              Your drafts are saved in this browser.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums shrink-0">
            {completedStories} / {STORY_QUESTIONS.length} stories drafted
          </span>
        </div>

        <div role="tablist" aria-label="Interview questions" className="flex flex-wrap gap-2">
          {STORY_QUESTIONS.map((q) => {
            const selected = q.id === activeQuestion.id;
            const done = isStoryComplete(progress.stories[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  sound.click();
                  setActiveQuestionId(q.id);
                  setCopiedStory(false);
                }}
                className={`inline-flex items-center gap-1.5 text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                  selected
                    ? 'bg-sky-50 border-sky-600 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                ) : (
                  <Circle className="w-3.5 h-3.5 text-slate-300 shrink-0" aria-hidden="true" />
                )}
                {q.question}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{activeQuestion.question}</h3>
              <p className="text-sm text-slate-600 mt-1">
                <span className="font-semibold">Interviewers listen for: </span>
                {activeQuestion.listenFor}
              </p>
            </div>

            {STORY_PARTS.map((part) => {
              const id = `story-${activeQuestion.id}-${part.key}`;
              return (
                <div key={part.key} className="space-y-1">
                  <label htmlFor={id} className="text-xs font-semibold text-slate-800">
                    {part.label}
                  </label>
                  <textarea
                    id={id}
                    rows={part.key === 'action' ? 4 : 2}
                    maxLength={STORY_FIELD_MAX}
                    value={story[part.key]}
                    placeholder={part.hint}
                    onChange={(e) =>
                      onSaveStory(activeQuestion.id, {...story, [part.key]: e.target.value})
                    }
                    className="w-full text-sm p-3 rounded-lg border border-slate-200 focus:border-sky-500 focus:outline-none"
                  />
                </div>
              );
            })}
          </div>

          <aside className="space-y-4">
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-4 space-y-2 text-sm text-sky-950">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                Ideas from your background
              </p>
              {background ? (
                <p>
                  Think of a moment from your time in {background.label.toLowerCase()} (
                  {background.examples.toLowerCase()}) that shows{' '}
                  {background.superpower.toLowerCase()}.
                </p>
              ) : (
                <p>
                  Pick your previous career in the Career Bridge to get suggestions here.{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('bridge')}
                    className="underline font-medium cursor-pointer"
                  >
                    Open Career Bridge
                  </button>
                </p>
              )}
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-800">Quick checks</p>
              <ul className="space-y-1.5 text-sm">
                {checks.map((c) => (
                  <li key={c.id} className="flex items-start gap-2">
                    {c.ok ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 shrink-0" aria-hidden="true" />
                    ) : (
                      <Circle className="w-4 h-4 mt-0.5 text-slate-300 shrink-0" aria-hidden="true" />
                    )}
                    <span className={c.ok ? 'text-slate-800' : 'text-slate-600'}>
                      <span className="sr-only">{c.ok ? 'Done: ' : 'Not yet: '}</span>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-500">
                Simple automatic checks to prompt improvements, not a grade. Practise saying it out loud.
              </p>
            </div>

            <button
              type="button"
              disabled={!isStoryComplete(story)}
              onClick={() => {
                sound.click();
                const text = formatStory(activeQuestion.question, story);
                if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  navigator.clipboard
                    .writeText(text)
                    .then(() => {
                      setCopiedStory(true);
                      setTimeout(() => setCopiedStory(false), 1800);
                    })
                    .catch(() => {});
                }
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:border-slate-300 disabled:opacity-60 disabled:cursor-not-allowed text-xs font-semibold text-slate-800 rounded-lg cursor-pointer"
            >
              {copiedStory ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copy story to rehearse
                </>
              )}
            </button>
          </aside>
        </div>
      </section>
    </>
  );
}
