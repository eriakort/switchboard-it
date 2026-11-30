/**
 * App-level smoke tests: every page and every game opens without throwing
 * and without React logging errors (missing keys, bad props, etc.).
 */
import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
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

function portfolioTabs() {
  return within(screen.getByRole('tablist', {name: 'Portfolio projects'}));
}

/** Pages and games load on demand; wait until their "Loading…" placeholder is gone. */
async function settle() {
  await waitFor(() => expect(screen.queryByText(/^Loading/)).toBeNull());
}

async function goTo(page: string) {
  fireEvent.click(primaryNav().getByRole('button', {name: page}));
  await settle();
}

function primaryNav() {
  return within(screen.getByRole('navigation', {name: 'Primary Navigation'}));
}

describe('App', () => {
  it('renders the start page with a level-1 heading', async () => {
    render(<App />);
    expect(screen.getByRole('heading', {level: 1})).toBeInTheDocument();
  });

  it.each(PAGES)('navigates to "%s"', async (page) => {
    render(<App />);
    await goTo(page);
    expect(screen.getByRole('heading', {level: 1})).toBeInTheDocument();
  });

  it('every Arcade game card launches its game', async () => {
    render(<App />);
    await goTo('IT Arcade');

    const launchButtons = screen.getAllByRole('button', {name: /launch game/i});
    expect(launchButtons).toHaveLength(GAME_IDS.length);

    for (let i = 0; i < GAME_IDS.length; i++) {
      fireEvent.click(screen.getAllByRole('button', {name: /launch game/i})[i]);
    await settle();
      expect(screen.getByRole('button', {name: /start game/i})).toBeInTheDocument();
      fireEvent.click(screen.getByRole('button', {name: /start game/i}));
      // Back to the arcade list
      await goTo('IT Arcade');
    }
  });

  it('lists every game by its label in the Arcade', async () => {
    render(<App />);
    await goTo('IT Arcade');
    for (const id of GAME_IDS) {
      expect(screen.getByRole('heading', {name: getGameLabel(id)})).toBeInTheDocument();
    }
  });

  it('survives corrupted saved progress', async () => {
    window.localStorage.setItem(
      'switchboard_it_progress_v1',
      JSON.stringify({completedModuleIds: 'oops', highScores: null, selectedTrackId: 'nope'})
    );
    render(<App />);
    for (const page of PAGES) {
      await goTo(page);
    }
    expect(screen.getByText('Day 1 Explorer')).toBeInTheDocument();
  });

  it('toggles sound and remembers the choice', async () => {
    const {unmount} = render(<App />);
    fireEvent.click(screen.getByRole('button', {name: /sound on/i}));
    expect(screen.getByRole('button', {name: /sound muted/i})).toBeInTheDocument();
    unmount();
    render(<App />);
    expect(screen.getByRole('button', {name: /sound muted/i})).toBeInTheDocument();
  });
});

describe('real-world labs', () => {
  it('each game shows its lab underneath, and lab ticks are saved', async () => {
    const {unmount} = render(<App />);
    await goTo('IT Arcade');
    fireEvent.click(screen.getAllByRole('button', {name: /launch game/i})[0]);
    await settle();

    expect(screen.getByText(/now do it for real/i)).toBeInTheDocument();
    const first = screen.getAllByRole('checkbox')[0];
    expect(first).not.toBeChecked();
    fireEvent.click(first);
    expect(first).toBeChecked();

    unmount();
    render(<App />);
    await goTo('IT Arcade');
    expect(screen.getAllByText(/real lab:\s*1\/\d/i).length).toBeGreaterThan(0);
  });

  it('a lab links to its portfolio project in the Field Guide', async () => {
    render(<App />);
    await goTo('IT Arcade');
    // Outage Responder's lab feeds the IT Support core project
    const card = screen.getByRole('heading', {name: 'Outage Responder'}).closest('article')!;
    fireEvent.click(within(card).getByRole('button', {name: /launch game/i}));
    await settle();
    fireEvent.click(screen.getByRole('button', {name: /use it in:/i}));
    await settle();
    expect(portfolioTabs().getByRole('tab', {selected: true})).toHaveTextContent(/home lab/i);
  });
});

describe('portfolio projects', () => {
  async function openGuide() {
    await goTo('Field Guide');
  }

  it('offers starter, core and stretch projects for the selected track', async () => {
    render(<App />);
    await openGuide();
    const tabs = portfolioTabs().getAllByRole('tab');
    expect(tabs.map((t) => t.textContent)).toEqual([
      expect.stringMatching(/^Starter/),
      expect.stringMatching(/^Core/),
      expect.stringMatching(/^Stretch/),
    ]);
  });

  it('saves milestone ticks and only unlocks the résumé template when every milestone is done', async () => {
    const {unmount} = render(<App />);
    await openGuide();
    const locked = screen.getByRole('button', {name: /finish all milestones to copy/i});
    expect(locked).toBeDisabled();

    const portfolio = screen.getByRole('region', {name: /build evidence/i});
    const boxes = within(portfolio).getAllByRole('checkbox');
    expect(boxes.length).toBeGreaterThanOrEqual(2);
    boxes.forEach((b) => fireEvent.click(b));
    expect(screen.getByRole('button', {name: /copy template/i})).toBeEnabled();

    unmount();
    render(<App />);
    await openGuide();
    expect(screen.getByRole('button', {name: /copy template/i})).toBeEnabled();
  });

  it('a roadmap lesson links to the portfolio milestones that use it', async () => {
    render(<App />);
    await goTo('Skill Roadmap');
    const practice = screen.getByText(/put it into practice/i).closest('div')!;
    const firstUse = within(practice).getAllByRole('button')[0];
    const projectTitle = firstUse.querySelector('span')!.textContent!.split(' · ')[1];
    fireEvent.click(firstUse);
    await settle();
    expect(portfolioTabs().getByRole('tab', {selected: true})).toHaveTextContent(projectTitle);
  });
});

describe('honest claims', () => {
  it('shows certification links and the date they were checked', async () => {
    render(<App />);
    await goTo('Field Guide');
    const links = screen.getAllByRole('link', {name: /opens official page/i});
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) expect(link).toHaveAttribute('href', expect.stringMatching(/^https:\/\//));
    expect(screen.getByText(/checked against official pages on/i)).toBeInTheDocument();
  });

  it('labels the Career Bridge time estimate as an estimate', async () => {
    render(<App />);
    await goTo('Career Bridge');
    // Pick the first background to show the recommendation panel
    expect(screen.getAllByText(/rough estimate/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/not a hiring timeline/i)).toBeInTheDocument();
  });
});

describe('interview practice', () => {
  async function openGuide() {
    await goTo('Field Guide');
  }

  it('hides the options until asked, then shows feedback and a self-check rubric', async () => {
    render(<App />);
    await openGuide();
    const drill = screen.getAllByRole('article')[0];
    expect(within(drill).queryByRole('group', {name: 'Answer options'})).toBeNull();

    fireEvent.change(within(drill).getByLabelText(/your answer first/i), {
      target: {value: 'I would ask who else is affected.'},
    });
    fireEvent.click(within(drill).getByRole('button', {name: /show answer options/i}));
    const options = within(within(drill).getByRole('group', {name: 'Answer options'})).getAllByRole(
      'button'
    );
    expect(options.length).toBeGreaterThanOrEqual(3);

    fireEvent.click(options[0]);
    expect(within(drill).getByText(/a strong answer covers/i)).toBeInTheDocument();
    expect(within(drill).getByText(/compare these with what you wrote/i)).toBeInTheDocument();
  });

  it('shows only the current track by default, with an option to see all', async () => {
    render(<App />);
    await openGuide();
    const before = screen.getAllByRole('article').length;
    fireEvent.click(screen.getByRole('button', {name: /show all tracks/i}));
    expect(screen.getAllByRole('article').length).toBeGreaterThan(before);
  });

  it('saves story drafts and enables copying once all four parts are filled', async () => {
    const {unmount} = render(<App />);
    await openGuide();
    const stories = screen.getByRole('region', {name: /turn your old job into interview stories/i});
    const copy = within(stories).getByRole('button', {name: /copy story/i});
    expect(copy).toBeDisabled();

    const fill = (label: RegExp, value: string) =>
      fireEvent.change(within(stories).getByLabelText(label), {target: {value}});
    fill(/^situation$/i, 'Booking system went down on a busy morning.');
    fill(/^task$/i, 'I had to keep 40 patients moving.');
    fill(/^action$/i, 'I switched to a paper rota and I called the vendor.');
    fill(/^result$/i, 'All 40 patients were seen.');
    expect(within(stories).getByRole('button', {name: /copy story/i})).toBeEnabled();

    unmount();
    render(<App />);
    await openGuide();
    const again = screen.getByRole('region', {name: /turn your old job into interview stories/i});
    expect(within(again).getByLabelText(/^result$/i)).toHaveValue('All 40 patients were seen.');
  });

  it('suggests picking a background when none is chosen', async () => {
    render(<App />);
    await openGuide();
    expect(screen.getByRole('button', {name: /open career bridge/i})).toBeInTheDocument();
  });
});
