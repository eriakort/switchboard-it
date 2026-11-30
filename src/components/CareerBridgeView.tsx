import {ArrowRight, CheckCircle2, Compass, Gamepad2, Layers} from 'lucide-react';
import heroImg from '../assets/images/hero-it-bridge.webp';
import {CAREER_TRACKS, PRIOR_BACKGROUNDS} from '../data/careerTracks';
import {CURRICULUM_MODULES} from '../data/curriculum';
import {NavigateFn, TrackId, UserProgress} from '../types';

const GAME_COUNT = Object.keys(DEFAULT_PROGRESS.highScores).length;
import {sound} from '../utils/sound';
import {DEFAULT_PROGRESS, getGameLabel} from '../utils/storage';
import {ResilientImage} from './ResilientImage';

interface CareerBridgeViewProps {
  progress: UserProgress;
  onSelectBackground: (backgroundId: string, trackId: TrackId) => void;
  onSelectTrack: (trackId: TrackId) => void;
  onNavigate: NavigateFn;
}

export function CareerBridgeView({
  progress,
  onSelectBackground,
  onSelectTrack,
  onNavigate,
}: CareerBridgeViewProps) {
  const activeBackground =
    PRIOR_BACKGROUNDS.find((b) => b.id === progress.selectedBackgroundId) ??
    PRIOR_BACKGROUNDS[0];
  const activeTrack = CAREER_TRACKS[progress.selectedTrackId];

  return (
    <div className="space-y-12">
      {/* Hero Split Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8">
          <div className="space-y-5">
            <p className="text-xs font-medium text-sky-700 tracking-wide">
              Career Transition Studio · Day 1 to Advanced Mastery
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-tight text-balance">
              Turn your current career experience into an IT advantage.
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              You do not start at zero. Map your existing problem-solving strengths to a real IT specialty, learn core systems step by step, and sharpen your instincts inside interactive engineering games.
            </p>
          </div>

          <div className="pt-8 mt-8 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sound.click();
                onNavigate('arcade');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Gamepad2 className="w-4 h-4" aria-hidden="true" />
              Play Subject Games
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                onNavigate('roadmap');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              Explore Full Roadmap
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <ResilientImage
            src={heroImg}
            width={1200}
            height={670}
            loading="eager"
            alt="Isometric technical bridge connecting foundational workstations to cloud server clusters"
            fallbackTitle="Career-to-IT Architectural Bridge"
            className="w-full h-64 lg:h-full object-cover"
          />
        </div>
      </section>

      {/* Full-Width 4-Column Overview Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Progressive Path</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">Day 1 → Tier 4</p>
          <p className="text-xs text-slate-600 mt-1">Absolute basics to production cloud design</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Interactive Training</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{GAME_COUNT} Playable Games</p>
          <p className="text-xs text-slate-600 mt-1">Help desk, hardware, circuits, SQL/Git, Linux &amp; cloud</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Career Bridges</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">6 Backgrounds</p>
          <p className="text-xs text-slate-600 mt-1">Mapped into 5 distinct IT tracks</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs text-slate-500">Your Progress</p>
          <p className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">
            {progress.completedModuleIds.length} / {CURRICULUM_MODULES.length} Lessons
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {progress.completedGames.length} / {GAME_COUNT} Games mastered
          </p>
        </div>
      </section>

      {/* Interactive Career-to-IT Bridge Matcher */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-sky-700 mb-1">
              <Compass className="w-4 h-4" aria-hidden="true" />
              <span>Interactive Career Matcher</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              01. Where are you switching from?
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your current or previous field to see how your strengths translate into IT roles and which track to start with.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap">
            Active Track · {activeTrack.name}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Background Selector Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-2.5">
            {PRIOR_BACKGROUNDS.map((bg) => {
              const isSelected = activeBackground.id === bg.id;
              return (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    onSelectBackground(bg.id, bg.primaryTrack);
                  }}
                  className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-sky-50/70 border-sky-600 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-slate-900">
                      {bg.label}
                    </span>
                    {isSelected && (
                      <CheckCircle2
                        className="w-4 h-4 text-sky-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{bg.examples}</p>
                </button>
              );
            })}
          </div>

          {/* Personalized Bridge Output Panel */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs text-slate-500">
                    Recommended Entry Bridge · {activeBackground.label}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                    {CAREER_TRACKS[activeBackground.primaryTrack].name}
                  </h3>
                </div>
                <span className="text-xs font-medium text-sky-700 tabular-nums">
                  {CAREER_TRACKS[activeBackground.primaryTrack].studyEstimate}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                The study estimate is our rough guess, not data and not a hiring timeline. It depends on
                the hours you can put in each week, your background, and your local job market, and job
                searches take extra time on top.
              </p>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  Your Transferable Superpower
                </p>
                <p className="text-sm text-slate-800 font-medium">
                  {activeBackground.superpower}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeBackground.bridgeReason}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Entry → Advanced Roles
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {activeTrack.entryRoles.map((role, idx) => (
                      <li key={role}>
                        {role} → {activeTrack.advancedRoles[idx]}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Core Tools & Certifications
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeTrack.keyTools.join(' · ')}
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    Certs: {activeTrack.certifications.map((c) => c.name).join(' · ')}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-slate-700">
                  Recommended Week 1 Action
                </p>
                <p className="text-sm text-slate-700 mt-1">
                  {activeBackground.firstWeekAction}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Compare Track:</span>
                {(Object.keys(CAREER_TRACKS) as TrackId[]).map((tid) => (
                  <button
                    key={tid}
                    type="button"
                    onClick={() => {
                      sound.click();
                      onSelectTrack(tid);
                    }}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      progress.selectedTrackId === tid
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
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

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onNavigate('arcade', activeTrack.recommendedGame);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Play {getGameLabel(activeTrack.recommendedGame)}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
