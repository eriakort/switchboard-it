import {lazy, Suspense} from 'react';
import {IllustrationId} from '../types';

// The animated illustrations are the largest part of the app, so they are
// downloaded only when a page first shows one.
const Deck = lazy(() =>
  import('./AnimatedIllustrations').then((m) => ({default: m.InteractiveIllustrationDeck}))
);

export function IllustrationDeck({id}: {id: IllustrationId}) {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          aria-label="Loading illustration"
          className="h-72 rounded-xl bg-slate-900 border border-slate-800 animate-pulse"
        />
      }
    >
      <Deck id={id} />
    </Suspense>
  );
}
