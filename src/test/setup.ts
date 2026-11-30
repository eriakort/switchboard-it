import '@testing-library/jest-dom/vitest';
import {cleanup} from '@testing-library/react';
import {afterEach, vi} from 'vitest';

afterEach(() => {
  cleanup();
  window.localStorage.clear();
});

// jsdom doesn't implement these browser APIs the app touches.
window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;

if (!window.matchMedia) {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

// The sound engine uses Web Audio; tests run silently.
vi.mock('../utils/sound', () => ({
  sound: {
    setEnabled: vi.fn(),
    isEnabled: vi.fn(() => false),
    click: vi.fn(),
    toggle: vi.fn(),
    success: vi.fn(),
    error: vi.fn(),
    victory: vi.fn(),
  },
}));
