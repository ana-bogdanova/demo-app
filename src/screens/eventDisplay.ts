// Shared "how do we render an event's status pill" logic. Used by EventsList
// (row) and EventDetail (header). Kept out of components/StatusPill so the
// pill stays purely presentational — this file owns the mapping from
// (fixture status, user outcome) → pill tone + label.
import type { DemandResponseEvent, PastOutcome } from '../fixtures/events';
import type { EventOutcome } from '../state/appState';
import { strings } from '../strings';

type PillTone =
  | 'enrolled'
  | 'in-progress'
  | 'opted-out'
  | 'past'
  | 'info';

export type EventPill = {
  tone: PillTone;
  label: string;
};

export function pillForEvent(
  event: DemandResponseEvent,
  outcome: EventOutcome | undefined,
): EventPill {
  // User-driven outcomes trump everything else. Once someone opts out or acts,
  // that's what the row shows regardless of calendar status.
  if (outcome) {
    switch (outcome.kind) {
      case 'opted-out':
        return { tone: 'opted-out', label: strings.events.status.optedOut };
      case 'participated':
        return { tone: 'enrolled', label: strings.events.status.participated };
      case 'declined':
        return { tone: 'past', label: strings.events.status.declined };
      case 'action-taken':
        return { tone: 'info', label: strings.events.status.actionTaken };
    }
  }
  // No user action yet — fall through to calendar status.
  if (event.status === 'in-progress') {
    return { tone: 'in-progress', label: strings.events.status.inProgress };
  }
  if (event.status === 'upcoming') {
    return {
      tone: event.kind === 'behavioural' ? 'info' : 'enrolled',
      label:
        event.kind === 'behavioural'
          ? strings.events.status.notified
          : strings.events.status.enrolled,
    };
  }
  // Past — use the fixture-provided outcome if the user never touched it.
  return pillForPastOutcome(event.pastOutcome);
}

function pillForPastOutcome(outcome: PastOutcome | undefined): EventPill {
  switch (outcome) {
    case 'participated':
      return { tone: 'enrolled', label: strings.events.status.participated };
    case 'declined':
      return { tone: 'past', label: strings.events.status.declined };
    case 'opted-out':
      return { tone: 'opted-out', label: strings.events.status.optedOut };
    default:
      return { tone: 'past', label: strings.events.status.past };
  }
}
