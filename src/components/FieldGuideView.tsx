import {useState} from 'react';
import {Award, CheckCircle2, MessageSquare, RotateCcw} from 'lucide-react';
import {CAREER_TRACKS, INTERVIEW_DRILLS} from '../data/careerTracks';
import {TrackId, UserProgress} from '../types';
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
  const [confirmReset, setConfirmReset] = useState(false);

  const trackInfo = CAREER_TRACKS[activeTrack];

  return (
    <div className="space-y-8">
      {/* Certification & Portfolio Guide */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <p className="text-xs font-medium text-sky-700 mb-1">
              Job Transition Toolkit · Certifications & Interview Readiness
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Field Guide & Interview Drills
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Align your study hours with industry-recognized certifications and practice answering real hiring-manager scenarios.
            </p>
          </div>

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
                <li key={cert} className="flex items-center justify-between">
                  <span>
                    0{i + 1}. {cert}
                  </span>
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

      {/* Local Save Reset Control */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Browser Progress & GitHub Prototype Data
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Your progress is saved locally in this browser. Curriculum tracks, bridges, and game scenarios live in <code className="text-sky-700">src/data/</code> for easy GitHub updates.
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
