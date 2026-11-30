import {describe, expect, it} from 'vitest';
import {INTERVIEW_DRILLS} from '../data/interviewPractice';
import {
  countWords,
  EMPTY_STORY,
  formatStory,
  isStoryComplete,
  stableOptionOrder,
  storyChecks,
  STORY_WORD_LIMIT,
} from './interview';

describe('stableOptionOrder', () => {
  it('is a permutation of the option indexes and stable between calls', () => {
    for (const d of INTERVIEW_DRILLS) {
      const labels = d.options.map((o) => o.label);
      const order = stableOptionOrder(d.id, labels);
      expect([...order].sort()).toEqual(labels.map((_, i) => i));
      expect(stableOptionOrder(d.id, labels)).toEqual(order);
    }
  });

  it('does not always show the strong answer in the same position', () => {
    const positions = new Set(
      INTERVIEW_DRILLS.map((d) => {
        const order = stableOptionOrder(d.id, d.options.map((o) => o.label));
        return order.findIndex((idx) => d.options[idx].isStrong);
      })
    );
    expect(positions.size).toBeGreaterThan(1);
  });
});

describe('story helpers', () => {
  const good = {
    situation: 'Our clinic booking system went down on a Monday morning.',
    task: 'I was the shift lead and had to keep 40 patients moving.',
    action: 'I switched us to a paper rota, called the vendor, and I updated patients every 15 minutes.',
    result: 'We saw all 40 patients and cut waiting time by 20 minutes.',
  };

  it('counts words', () => {
    expect(countWords('  one two\nthree ')).toBe(3);
    expect(countWords('')).toBe(0);
  });

  it('knows when a story is complete', () => {
    expect(isStoryComplete(undefined)).toBe(false);
    expect(isStoryComplete(EMPTY_STORY)).toBe(false);
    expect(isStoryComplete({...good, result: '   '})).toBe(false);
    expect(isStoryComplete(good)).toBe(true);
  });

  it('passes every quick check for a good draft', () => {
    expect(storyChecks(good).every((c) => c.ok)).toBe(true);
  });

  it('flags "we" stories, missing numbers and over-long answers', () => {
    const weak = {...good, action: 'We fixed it together.', result: 'It went well.'};
    const byId = Object.fromEntries(storyChecks(weak).map((c) => [c.id, c.ok]));
    expect(byId['i-not-we']).toBe(false);
    expect(byId['concrete-result']).toBe(false);

    const long = {...good, action: 'I '.repeat(STORY_WORD_LIMIT + 1)};
    expect(storyChecks(long).find((c) => c.id === 'length')!.ok).toBe(false);
  });

  it('formats a story for copying', () => {
    const text = formatStory('Q?', good);
    expect(text.split('\n')[0]).toBe('Q?');
    expect(text).toContain(`Result: ${good.result}`);
  });
});
