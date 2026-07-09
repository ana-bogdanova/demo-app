// DR events fixture — 1 in-progress, 2 upcoming, 3 past per BUILDPLAN Phase 2.
// Every calendar-based field is anchored to "today = 2026-07-09" so the demo
// reads coherently on defense day (2026-07-14) without needing to be re-timed.
// The fixture is the source of truth for what an event *is*; user actions land
// in `appState.eventOutcomes` and override the display state.
//
// Shape callout: BUILDPLAN warns that this shape ripples into Phase 3 (ledger
// and inbox both read events + incentives). If we discover mid-Phase-3 that
// e.g. we need `evse_id` per event, bumping STORAGE_VERSION in appState.ts
// is the safety valve.

export type CurtailmentAction = 'pause' | 'defer' | 'off-peak-shift';
// Automatic = Toronto Hydro dispatches directly (user opt-out is the lever).
// Behavioural = notify-only, user must confirm/decline (RFP §Notifications
// "Manual participation workflows"). Only behavioural events surface the
// slide-in NotificationBanner.
export type EventKind = 'automatic' | 'behavioural';
export type EventStatus = 'in-progress' | 'upcoming' | 'past';

// Fixed outcome on past-event rows so the "Past" tab has content on first
// paint. Any user action during the demo lives in appState and takes priority.
export type PastOutcome = 'participated' | 'declined' | 'opted-out';

export type DemandResponseEvent = {
  id: string;
  title: string;
  kind: EventKind;
  status: EventStatus;
  windowStart: string; // ISO
  windowEnd: string; // ISO
  windowLabel: string; // human display, e.g. '4:00 – 7:00 pm, today'
  incentiveCents: number;
  reason: string;
  curtailmentOptions: CurtailmentAction[];
  pastOutcome?: PastOutcome;
};

export const events: DemandResponseEvent[] = [
  {
    id: 'evt-2026-07-09-live',
    title: 'Peak demand event',
    kind: 'automatic',
    status: 'in-progress',
    windowStart: '2026-07-09T16:00:00-04:00',
    windowEnd: '2026-07-09T19:00:00-04:00',
    windowLabel: '4:00 – 7:00 pm, today',
    incentiveCents: 480,
    reason: 'Grid stress forecast for late afternoon.',
    curtailmentOptions: ['pause', 'defer', 'off-peak-shift'],
  },
  {
    id: 'evt-2026-07-10-behavioural',
    title: 'Behavioural DR event',
    kind: 'behavioural',
    status: 'upcoming',
    windowStart: '2026-07-10T16:00:00-04:00',
    windowEnd: '2026-07-10T18:00:00-04:00',
    windowLabel: '4:00 – 6:00 pm, tomorrow',
    incentiveCents: 320,
    reason: 'Please pause charging during the window to earn the incentive.',
    curtailmentOptions: ['pause'],
  },
  {
    id: 'evt-2026-07-11-auto',
    title: 'Peak demand event',
    kind: 'automatic',
    status: 'upcoming',
    windowStart: '2026-07-11T17:00:00-04:00',
    windowEnd: '2026-07-11T20:00:00-04:00',
    windowLabel: '5:00 – 8:00 pm, Saturday',
    incentiveCents: 560,
    reason: 'Forecast heatwave — grid stress expected across the network.',
    curtailmentOptions: ['pause', 'defer', 'off-peak-shift'],
  },
  {
    id: 'evt-2026-07-05',
    title: 'Peak demand event',
    kind: 'automatic',
    status: 'past',
    windowStart: '2026-07-05T16:00:00-04:00',
    windowEnd: '2026-07-05T18:00:00-04:00',
    windowLabel: '4:00 – 6:00 pm, Sun Jul 5',
    incentiveCents: 420,
    reason: 'Weekend peak load.',
    curtailmentOptions: ['pause'],
    pastOutcome: 'participated',
  },
  {
    id: 'evt-2026-07-02',
    title: 'Behavioural DR event',
    kind: 'behavioural',
    status: 'past',
    windowStart: '2026-07-02T16:00:00-04:00',
    windowEnd: '2026-07-02T18:00:00-04:00',
    windowLabel: '4:00 – 6:00 pm, Thu Jul 2',
    incentiveCents: 250,
    reason: 'Behavioural test event.',
    curtailmentOptions: ['pause'],
    pastOutcome: 'declined',
  },
  {
    id: 'evt-2026-06-28',
    title: 'Peak demand event',
    kind: 'automatic',
    status: 'past',
    windowStart: '2026-06-28T17:00:00-04:00',
    windowEnd: '2026-06-28T19:00:00-04:00',
    windowLabel: '5:00 – 7:00 pm, Sun Jun 28',
    incentiveCents: 500,
    reason: 'Grid stress advisory.',
    curtailmentOptions: ['pause', 'defer'],
    pastOutcome: 'opted-out',
  },
];

export function getEventById(id: string): DemandResponseEvent | undefined {
  return events.find((e) => e.id === id);
}

// Formatting helpers — Canadian English cents-to-dollars display. Used by
// EventsList, EventDetail, CurtailmentFlow, and later by the Incentives ledger.
export function formatDollars(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

// Rough incentive preview for the CurtailmentFlow: proportional to duration up
// to the event's headline incentive. Not authoritative — the real dispatch
// signal would recompute this after the event closes. Explicitly labelled
// "estimated" in the UI so the panel doesn't misread it as a payout.
export function estimateIncentiveCents(
  event: DemandResponseEvent,
  durationMinutes: number,
): number {
  const windowMinutes = Math.max(
    30,
    (new Date(event.windowEnd).getTime() -
      new Date(event.windowStart).getTime()) /
      60000,
  );
  const capped = Math.min(durationMinutes, windowMinutes);
  const ratio = capped / windowMinutes;
  // Round to nearest 5¢ so the preview reads like a utility payout, not a
  // floating-point residue.
  const raw = event.incentiveCents * ratio;
  return Math.round(raw / 5) * 5;
}
