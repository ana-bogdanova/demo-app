// Phase 3 populates real ledger seed data. Live curtailments still append to
// `appState.pendingIncentives`; the Incentives screen merges the two lists at
// render time so both fixture history and demo-time actions show up together.
import type { CurtailmentAction } from './events';

export type LedgerBucket = 'earned' | 'pending' | 'paid';

export type IncentiveEntry = {
  id: string;
  eventId: string;
  bucket: LedgerBucket;
  action: CurtailmentAction | 'automatic' | 'behavioural';
  durationMinutes: number | null;
  amountCents: number;
  createdAt: string;
  paidAt?: string;
};

// Seed history: two paid entries so the "Paid" tab isn't empty, one earned
// (event closed, awaiting payout), one behavioural pending. The eventIds
// point at past events in the fixture so drill-throughs resolve.
export const seededIncentives: IncentiveEntry[] = [
  {
    id: 'inc-2026-06-28',
    eventId: 'evt-2026-06-28',
    bucket: 'paid',
    action: 'automatic',
    durationMinutes: 120,
    amountCents: 500,
    createdAt: '2026-06-28T19:00:00-04:00',
    paidAt: '2026-07-01T00:00:00-04:00',
  },
  {
    id: 'inc-2026-06-14',
    eventId: 'evt-legacy-2026-06-14',
    bucket: 'paid',
    action: 'automatic',
    durationMinutes: 90,
    amountCents: 375,
    createdAt: '2026-06-14T18:00:00-04:00',
    paidAt: '2026-07-01T00:00:00-04:00',
  },
  {
    id: 'inc-2026-07-05',
    eventId: 'evt-2026-07-05',
    bucket: 'earned',
    action: 'automatic',
    durationMinutes: 120,
    amountCents: 420,
    createdAt: '2026-07-05T18:00:00-04:00',
  },
  {
    id: 'inc-2026-07-02',
    eventId: 'evt-2026-07-02',
    bucket: 'pending',
    action: 'behavioural',
    durationMinutes: null,
    amountCents: 0,
    createdAt: '2026-07-02T18:00:00-04:00',
  },
];

export const seededIncentiveTotalsCents = seededIncentives.reduce(
  (acc, entry) => {
    acc[entry.bucket] += entry.amountCents;
    return acc;
  },
  { earned: 0, pending: 0, paid: 0 } as Record<LedgerBucket, number>,
);
