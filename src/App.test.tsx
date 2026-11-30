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

describe('real-world labs', () => {
  it('each game shows its lab underneath, and lab ticks are saved', () => {
    const {unmount} = render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));
    fireEvent.click(screen.getAllByRole('button', {name: /launch game/i})[0]);

    expect(screen.getByText(/now do it for real/i)).toBeInTheDocument();
    const first = screen.getAllByRole('checkbox')[0];
    expect(first).not.toBeChecked();
    fireEvent.click(first);
    expect(first).toBeChecked();

    unmount();
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));
    expect(screen.getAllByText(/real lab:\s*1\/\d/i).length).toBeGreaterThan(0);
  });

  it('a lab links to its portfolio project in the Field Guide', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'IT Arcade'}));
    // Outage Responder's lab feeds the IT Support core project
    const cards = screen.getAllByRole('button', {name: /launch game/i});
    fireEvent.click(cards[4]);
    fireEvent.click(screen.getByRole('button', {name: /use it in:/i}));
    expect(screen.getByRole('tab', {selected: true})).toHaveTextContent(/home lab/i);
  });
});

describe('portfolio projects', () => {
  function openGuide() {
    fireEvent.click(primaryNav().getByRole('button', {name: 'Field Guide'}));
  }

  it('offers starter, core and stretch projects for the selected track', () => {
    render(<App />);
    openGuide();
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((t) => t.textContent)).toEqual([
      expect.stringMatching(/^Starter/),
      expect.stringMatching(/^Core/),
      expect.stringMatching(/^Stretch/),
    ]);
  });

  it('saves milestone ticks and only unlocks the résumé template when every milestone is done', () => {
    const {unmount} = render(<App />);
    openGuide();
    const locked = screen.getByRole('button', {name: /finish all milestones to copy/i});
    expect(locked).toBeDisabled();

    const portfolio = screen.getByRole('region', {name: /build evidence/i});
    const boxes = within(portfolio).getAllByRole('checkbox');
    expect(boxes.length).toBeGreaterThanOrEqual(2);
    boxes.forEach((b) => fireEvent.click(b));
    expect(screen.getByRole('button', {name: /copy template/i})).toBeEnabled();

    unmount();
    render(<App />);
    openGuide();
    expect(screen.getByRole('button', {name: /copy template/i})).toBeEnabled();
  });

  it('a roadmap lesson links to the portfolio milestones that use it', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'Skill Roadmap'}));
    const practice = screen.getByText(/put it into practice/i).closest('div')!;
    const firstUse = within(practice).getAllByRole('button')[0];
    const projectTitle = firstUse.querySelector('span')!.textContent!.split(' · ')[1];
    fireEvent.click(firstUse);
    expect(screen.getByRole('tab', {selected: true})).toHaveTextContent(projectTitle);
  });
});

describe('honest claims', () => {
  it('shows certification links and the date they were checked', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'Field Guide'}));
    const links = screen.getAllByRole('link', {name: /opens official page/i});
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\//));
    expect(screen.getByText(/checked against official pages on/i)).toBeInTheDocument();
  });

  it('labels the Career Bridge time estimate as an estimate', () => {
    render(<App />);
    fireEvent.click(primaryNav().getByRole('button', {name: 'Career Bridge'}));
    // Pick the first background to show the recommendation panel
    expect(screen.getAllByText(/rough estimate/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/not a hiring timeline/i)).toBeInTheDocument();
  });
});
