import {lazy, Suspense, useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {Palette, Volume2, VolumeX} from 'lucide-react';
import {StartHereView} from './components/StartHereView';
import {PRIOR_BACKGROUNDS} from './data/careerTracks';
import {AppView, GameId, NavigateFn, StoryDraft, ThemeId, TrackId, UserProgress} from './types';
import {sound} from './utils/sound';
import {
  calculateXp,
  getMasteryRank,
  getTrackLabel,
  loadProgress,
  resetProgress,
  saveProgress,
} from './utils/storage';

// Pages other than Start Here are downloaded when first opened.
const ArcadeView = lazy(() => import('./components/ArcadeView').then((m) => ({default: m.ArcadeView})));
const CareerBridgeView = lazy(() =>
  import('./components/CareerBridgeView').then((m) => ({default: m.CareerBridgeView}))
);
const FieldGuideView = lazy(() =>
  import('./components/FieldGuideView').then((m) => ({default: m.FieldGuideView}))
);
const RoadmapView = lazy(() => import('./components/RoadmapView').then((m) => ({default: m.RoadmapView})));

export default function App() {
  const [view, setView] = useState<AppView>('start');
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [targetModuleId, setTargetModuleId] = useState<string | null>(null);
  const [targetProjectId, setTargetProjectId] = useState<string | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    sound.setEnabled(progress.soundEnabled);
    document.documentElement.dataset.theme = progress.theme;
    saveProgress(progress);
  }, [progress]);

  const xp = calculateXp(progress);
  const rank = getMasteryRank(xp);

  const navigate: NavigateFn = (nextView, gameId, targetId) => {
    setView(nextView);
    if (nextView === 'arcade') {
      setActiveGameId(gameId ?? null);
    } else {
      setActiveGameId(null);
    }
    if (nextView === 'roadmap') {
      setTargetModuleId(targetId ?? null);
    }
    if (nextView === 'guide') {
      setTargetProjectId(targetId ?? null);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectBackground = (backgroundId: string, trackId: TrackId) => {
    setProgress((prev) => ({
      ...prev,
      selectedBackgroundId: backgroundId,
      selectedTrackId: trackId,
    }));
  };

  const handleSelectTrack = (trackId: TrackId) => {
    setProgress((prev) => ({
      ...prev,
      selectedTrackId: trackId,
    }));
  };

  const handleCompleteModule = (moduleId: string) => {
    setProgress((prev) => {
      if (prev.completedModuleIds.includes(moduleId)) return prev;
      return {
        ...prev,
        completedModuleIds: [...prev.completedModuleIds, moduleId],
      };
    });
  };

  const handleFinishGame = (gameId: GameId, score: number, passed: boolean) => {
    setProgress((prev) => {
      const nextBest = Math.max(prev.highScores[gameId], score);
      const nextCompleted =
        passed && !prev.completedGames.includes(gameId)
          ? [...prev.completedGames, gameId]
          : prev.completedGames;
      return {
        ...prev,
        highScores: {
          ...prev.highScores,
          [gameId]: nextBest,
        },
        completedGames: nextCompleted,
      };
    });
  };

  const handleCompleteDrill = (drillId: string) => {
    setProgress((prev) => {
      if (prev.completedDrills.includes(drillId)) return prev;
      return {
        ...prev,
        completedDrills: [...prev.completedDrills, drillId],
      };
    });
  };

  const toggleIn = (record: Record<string, boolean>, key: string) => {
    const next = {...record};
    if (next[key]) delete next[key];
    else next[key] = true;
    return next;
  };

  const handleToggleMilestone = (key: string) => {
    setProgress((prev) => ({...prev, milestoneChecks: toggleIn(prev.milestoneChecks, key)}));
  };

  const handleToggleLabCheck = (key: string) => {
    setProgress((prev) => ({...prev, labChecks: toggleIn(prev.labChecks, key)}));
  };

  const handleSaveStory = (questionId: string, draft: StoryDraft) => {
    setProgress((prev) => ({...prev, stories: {...prev.stories, [questionId]: draft}}));
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const nextSound = !prev.soundEnabled;
      sound.setEnabled(nextSound);
      if (nextSound) sound.click();
      return {...prev, soundEnabled: nextSound};
    });
  };

  const handleSelectTheme = (theme: ThemeId) => {
    sound.click();
    setProgress((prev) => ({...prev, theme}));
  };

  const handleResetAll = () => {
    const fresh = resetProgress();
    setProgress(fresh);
  };

  const themeOptions: {id: ThemeId; label: string; swatchClass: string}[] = [
    {id: 'daylight', label: 'Daylight', swatchClass: 'bg-sky-500 border-slate-300'},
    {id: 'warm-paper', label: 'Warm Paper', swatchClass: 'bg-teal-700 border-stone-300'},
    {id: 'midnight', label: 'Midnight', swatchClass: 'bg-slate-900 border-sky-400'},
    {id: 'terminal', label: 'Terminal', swatchClass: 'bg-emerald-950 border-emerald-400'},
  ];

  const navItems: {id: AppView; label: string}[] = [
    {id: 'start', label: 'Start Here'},
    {id: 'bridge', label: 'Career Bridge'},
    {id: 'roadmap', label: 'Skill Roadmap'},
    {id: 'arcade', label: 'IT Arcade'},
    {id: 'guide', label: 'Field Guide'},
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        {/* Strict 3-Zone Top Bar Contract */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
            {/* Zone 1: Single-element wordmark */}
            <button
              type="button"
              onClick={() => {
                sound.click();
                navigate('start');
              }}
              className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Switchboard IT
            </button>

            {/* Zone 2: 5 concise single-line text nav links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            >
              {navItems.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      navigate(item.id);
                    }}
                    className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      active
                        ? 'text-slate-900 border-sky-600 font-semibold'
                        : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary CTA */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  navigate('arcade');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Play Arcade
              </button>
            </div>
          </div>

          {/* Mobile Navigation Strip (visible below md) */}
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden flex items-center justify-around border-t border-slate-100 px-2 py-2 bg-white text-xs font-medium text-slate-600 overflow-x-auto"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sound.click();
                  navigate(item.id);
                }}
                className={`px-2 py-1 rounded whitespace-nowrap shrink-0 ${
                  view === item.id ? 'text-sky-700 font-semibold' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Workspace Progress, Theme Switcher & Audio Toolbar */}
        <div className="bg-slate-100/80 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2 tabular-nums">
              <span className="font-semibold text-slate-800">{rank}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-sky-700 font-semibold">{xp} XP</span>
              <span aria-hidden="true">·</span>
              <span>Focus: {getTrackLabel(progress.selectedTrackId)}</span>
              <span aria-hidden="true">·</span>
              <label className="inline-flex items-center gap-1.5">
                <span>From:</span>
                <select
                  aria-label="Prior career background"
                  value={progress.selectedBackgroundId ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    sound.click();
                    if (!val) {
                      setProgress((prev) => ({...prev, selectedBackgroundId: null}));
                      return;
                    }
                    const bg = PRIOR_BACKGROUNDS.find((b) => b.id === val);
                    if (bg) {
                      handleSelectBackground(bg.id, bg.primaryTrack);
                    }
                  }}
                  className="bg-white border border-slate-200 rounded-md px-2 py-0.5 text-xs font-medium text-slate-800 cursor-pointer"
                >
                  <option value="">Choose prior field…</option>
                  {PRIOR_BACKGROUNDS.map((bg) => (
                    <option key={bg.id} value={bg.id}>
                      {bg.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="group"
                aria-label="Color Theme"
                className="inline-flex items-center gap-1 p-0.5 bg-slate-200/80 border border-slate-200 rounded-lg"
              >
                <span className="inline-flex items-center gap-1 pl-2 pr-1 text-[11px] font-medium text-slate-600">
                  <Palette className="w-3 h-3" aria-hidden="true" />
                  <span className="hidden sm:inline">Theme:</span>
                </span>
                {themeOptions.map((opt) => {
                  const active = progress.theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleSelectTheme(opt.id)}
                      className={`inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`w-2.5 h-2.5 rounded-sm border ${opt.swatchClass}`}
                        aria-hidden="true"
                      />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleToggleSound}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {progress.soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                    Sound On
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    Sound Muted
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
          <Suspense
            fallback={
              <div role="status" className="py-24 text-center text-sm text-slate-500">
                Loading…
              </div>
            }
          >
          {view === 'start' && (
            <StartHereView
              progress={progress}
              onSelectBackground={handleSelectBackground}
              onNavigate={navigate}
            />
          )}

          {view === 'bridge' && (
            <CareerBridgeView
              progress={progress}
              onSelectBackground={handleSelectBackground}
              onSelectTrack={handleSelectTrack}
              onNavigate={navigate}
            />
          )}

          {view === 'roadmap' && (
            <RoadmapView
              initialModuleId={targetModuleId}
              progress={progress}
              onSelectBackground={handleSelectBackground}
              onCompleteModule={handleCompleteModule}
              onNavigate={navigate}
            />
          )}

          {view === 'arcade' && (
            <ArcadeView
              activeGameId={activeGameId}
              progress={progress}
              onSelectGame={setActiveGameId}
              onFinishGame={handleFinishGame}
              onToggleLabCheck={handleToggleLabCheck}
              onNavigate={navigate}
            />
          )}

          {view === 'guide' && (
            <FieldGuideView
              initialProjectId={targetProjectId}
              progress={progress}
              onToggleMilestone={handleToggleMilestone}
              onNavigate={navigate}
              onCompleteDrill={handleCompleteDrill}
              onSaveStory={handleSaveStory}
              onResetAllProgress={handleResetAll}
            />
          )}
          </Suspense>
        </main>

        {/* Clean Quiet Footer */}
        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <span>Switchboard IT · Interactive Career-to-IT Learning Studio</span>
            <span>
              Modular curriculum &amp; game definitions maintained in{' '}
              <code className="text-slate-700">src/data/</code>
            </span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
