import {StoryDraft} from '../types';

/** Small string hash (FNV-1a), used only to order options stably. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * Returns option indexes in a stable, shuffled order for a drill, so the
 * strong answer isn't always in the same position but doesn't jump around
 * between visits.
 */
export function stableOptionOrder(drillId: string, labels: string[]): number[] {
  return labels
    .map((label, idx) => ({idx, key: hash(`${drillId}::${label}`)}))
    .sort((a, b) => a.key - b.key)
    .map((o) => o.idx);
}

export const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export const EMPTY_STORY: StoryDraft = {situation: '', task: '', action: '', result: ''};

export const isStoryComplete = (d: StoryDraft | undefined) =>
  !!d && [d.situation, d.task, d.action, d.result].every((t) => t.trim().length > 0);

/** Rough guide for a spoken answer; not a rule. */
export const STORY_WORD_LIMIT = 300;

export interface StoryCheck {
  id: string;
  label: string;
  ok: boolean;
}

/**
 * Quick, mechanical checks on a story draft. They are prompts to improve,
 * not a grade: the UI says so.
 */
export function storyChecks(d: StoryDraft): StoryCheck[] {
  const words = countWords([d.situation, d.task, d.action, d.result].join(' '));
  return [
    {
      id: 'all-parts',
      label: 'All four parts are filled in',
      ok: isStoryComplete(d),
    },
    {
      id: 'i-not-we',
      label: 'The action says what you did ("I…"), not only what the team did',
      ok: /\bI\b/.test(d.action),
    },
    {
      id: 'concrete-result',
      label: 'The result has a concrete outcome, ideally a number',
      ok: /\d/.test(d.result),
    },
    {
      id: 'length',
      label: `Short enough to say in about two minutes (under ~${STORY_WORD_LIMIT} words; now ${words})`,
      ok: words > 0 && words <= STORY_WORD_LIMIT,
    },
  ];
}

/** Joins a draft into one block of text the learner can copy and rehearse. */
export function formatStory(question: string, d: StoryDraft): string {
  return [
    question,
    '',
    `Situation: ${d.situation.trim()}`,
    `Task: ${d.task.trim()}`,
    `Action: ${d.action.trim()}`,
    `Result: ${d.result.trim()}`,
  ].join('\n');
}
