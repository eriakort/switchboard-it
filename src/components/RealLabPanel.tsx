import {AlertTriangle, ArrowRight, CheckCircle2, Clock, FolderGit2, Wrench} from 'lucide-react';
import {CAPSTONE_PROJECTS} from '../data/portfolioProjects';
import {NavigateFn, RealLab} from '../types';
import {sound} from '../utils/sound';
import {labCheckKey} from '../utils/storage';

interface RealLabPanelProps {
  lab: RealLab;
  labChecks: Record<string, boolean>;
  onToggleLabCheck: (key: string) => void;
  onNavigate: NavigateFn;
}

/** "Now do it for real": the hands-on follow-up shown under each game. */
export function RealLabPanel({lab, labChecks, onToggleLabCheck, onNavigate}: RealLabPanelProps) {
  const done = lab.checks.filter((c) => labChecks[labCheckKey(lab.gameId, c.id)]).length;
  const relatedProject = lab.relatedProjectId
    ? CAPSTONE_PROJECTS.find((p) => p.id === lab.relatedProjectId)
    : undefined;

  return (
    <section
      aria-labelledby={`real-lab-${lab.gameId}`}
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
    >
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            Now do it for real
          </p>
          <h2 id={`real-lab-${lab.gameId}`} className="text-xl sm:text-2xl font-bold text-slate-900">
            {lab.title}
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl">{lab.summary}</p>
        </div>
        <div className="shrink-0 text-xs text-slate-600 space-y-1 tabular-nums">
          <p className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {lab.timeEstimate}
          </p>
          <p className="font-semibold text-slate-800">
            {done} / {lab.checks.length} checks done
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-800">You will need</p>
          <ul className="space-y-1 text-sm text-slate-700 list-disc pl-5">
            {lab.youWillNeed.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div role="note" className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900">
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            Before you start
          </p>
          <ul className="space-y-1 text-sm text-amber-950 list-disc pl-5">
            {lab.safety.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <ol className="space-y-4">
        {lab.steps.map((step, idx) => (
          <li key={step.id} className="flex gap-3">
            <span className="shrink-0 w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center tabular-nums">
              {idx + 1}
            </span>
            <div className="space-y-2 min-w-0 flex-1">
              <p className="text-sm text-slate-800 leading-relaxed">{step.text}</p>
              {step.commands && step.commands.length > 0 && (
                <pre className="bg-slate-950 text-sky-200 text-xs font-mono rounded-lg p-3 overflow-x-auto">
                  <code>{step.commands.join('\n')}</code>
                </pre>
              )}
            </div>
          </li>
        ))}
      </ol>

      <fieldset className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
        <legend className="px-1 text-xs font-semibold text-slate-800">
          Check yourself: tick only what you have actually done
        </legend>
        {lab.checks.map((check) => {
          const key = labCheckKey(lab.gameId, check.id);
          const checked = Boolean(labChecks[key]);
          return (
            <label key={check.id} className="flex items-start gap-2.5 text-sm text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 w-4 h-4 accent-emerald-600 cursor-pointer"
                checked={checked}
                onChange={() => {
                  sound.toggle(!checked);
                  onToggleLabCheck(key);
                }}
              />
              <span className={checked ? 'text-slate-500 line-through decoration-slate-300' : ''}>
                {check.text}
              </span>
            </label>
          );
        })}
        {done === lab.checks.length && (
          <p className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            Lab complete. Save your evidence below.
          </p>
        )}
      </fieldset>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-emerald-50 border border-emerald-200 rounded-xl p-4">
        <div>
          <p className="text-xs font-semibold text-emerald-900">Keep as portfolio evidence</p>
          <p className="text-sm text-emerald-950 mt-1">{lab.evidence}</p>
        </div>
        {relatedProject && (
          <button
            type="button"
            onClick={() => {
              sound.click();
              onNavigate('guide', undefined, relatedProject.id);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-emerald-300 hover:border-emerald-500 text-xs font-semibold text-emerald-900 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />
            Use it in: {relatedProject.title}
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
