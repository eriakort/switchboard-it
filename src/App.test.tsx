/**
 * App-level smoke tests: every page and every game opens without throwing
 * and without React logging errors (missing keys, bad props, etc.).
 */
import {fireEvent, render, screen, within} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import App from './App';
import {DEFAULT_PROGRESS, getGameLabel} from './utils/storage';
import {GameId} from './types';

const GAME_IDS = Object.keys(DEFAULT_PROGRESS.highScores) as GameId[];
const PAGES = ['Start Here', 'Career Bridge', 'Skill Roadmap', 'IT Arcade', 'Field Guide'];

let consoleError: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  consoleError = vi.spyOn(console, 'error');
});

afterEach(() => {
  expect(consoleError, 'React logged an error').not.toHaveBeenCalled();
});

function primaryNav() {
  return within(screen.getByRole('navigation', {name: 'Primary Navigation'}));
}

describe('App', () => {
  it('renders the start page with a level-1 heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', {level: 1})).toBeInTheDocument();
  });

  it.each(PAGES)('navigates to "%s"', (page) => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: page}));
    expect(screen.getByRole('heading', {level: 1})).toBeInTheDocument();
  });

  it('every Arcade game card launches its game', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));

    const launchButtons = screen.getAllByRole('button', {name: /launch game/i});
    expect(launchButtons).toHaveLength(GAME_IDS.length);

    for (let i = 0; i < GAME_IDS.length; i++) {
      fireEvent.click(screen.getAllByRole('button', {name: /launch game/i})[i]);
      expect(screen.getByRole('button', {name: /start game/i})).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', {name: /start game/i}));
      // Back to the arcade list
      fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));
    }
  });

  it('lists every game by its label in the Arcade', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));
    for (const id of GAME_IDS) {
      expect(screen.getByRole('heading', {name: getGameLabel(id)})).toBeInTheDocument();
    }
  });

  it('survives corrupted saved progress', () => {
    window.localStorage.setItem(
      'switchboard_it_progress_v1',
      JSON.stringify({completedModuleIds: 'oops', highScores: null, selectedTrackId: 'nope'})
    );
    render(<App />);
    for (const page of PAGES) {
      fireEvent.click(primaryNav().getByRole('button', {name: page}));
    }
    expect(screen.getByText('Day 1 Explorer')).toBeInTheDocument();
  });

  it('toggles sound and remembers the choice', () => {
    const {unmount} = render(<App />);
    fireEvent.click(screen.getByRole('button', {name: /sound on/i}));
    expect(screen.getByRole('button', {name: /sound muted/i})).toBeInTheDocument();
    unmount();
    render(<App />);
    expect(screen.getByRole('button', {name: /sound muted/i})).toBeInTheDocument();
  });
});
