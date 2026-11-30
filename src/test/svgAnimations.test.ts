/**
 * Animated SVG shapes need a starting value for every attribute they animate,
 * otherwise the browser logs errors like `<circle> attribute cx: Expected
 * length, "undefined"` before the animation starts.
 */
import {describe, expect, it} from 'vitest';

const sources = import.meta.glob('../components/**/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const ATTRS: Record<string, string[]> = {
  circle: ['cx', 'cy'],
  rect: ['x', 'y', 'width', 'height'],
};

describe('animated SVG shapes', () => {
  it.each(Object.entries(sources).filter(([, src]) => /<motion\.(circle|rect)\b/.test(src)))(
    '%s gives every animated attribute a starting value',
    (_file, src) => {
      const problems: string[] = [];
      for (const m of src.matchAll(/<motion\.(circle|rect)\b([\s\S]*?)\/>/g)) {
        const [, tag, body] = m;
        const anim = /animate=\{\{([\s\S]*?)\}\}/.exec(body);
        if (!anim) continue;
        const before = body.slice(0, body.indexOf('animate='));
        for (const attr of ATTRS[tag]) {
          const animated = new RegExp(`\\b${attr}\\s*:`).test(anim[1]);
          const hasStart =
            new RegExp(`\\s${attr}=`).test(before) || new RegExp(`initial=\\{\\{[^}]*\\b${attr}\\s*:`).test(body);
          if (animated && !hasStart) problems.push(`<motion.${tag}> animates ${attr} with no starting value`);
        }
      }
      expect(problems).toEqual([]);
    }
  );
});
