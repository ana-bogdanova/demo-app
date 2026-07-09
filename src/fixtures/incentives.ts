// Phase 2 leaves the ledger as a stub. Live curtailments append entries into
// `appState.pendingIncentives` — that's the interactive part the panel sees.
// Phase 3 will pre-seed real earned / paid history here alongside the
// Incentives screen tabs (BUILDPLAN §Phase 3).
import type { CurtailmentAction } from './events';

export type LedgerBucket = 'earned' | 'pending' | 'paid';

export type IncentiveEntry = {
  id: string;
  eventId: string;
  bucket: LedgerBucket;
  // Actions come from the flagship arc; the two extra kinds cover past
  // automatic dispatches and past behavioural confirms so Phase 3 can render
  // the same shape without a schema change.
  action: CurtailmentAction | 'automatic' | 'behavioural';
  durationMinutes: number | null;
  amountCents: number;
  createdAt: string;
  paidAt?: string;
};

// Deliberately empty in Phase 2. Any UI reading this today falls back to
// `appState.pendingIncentives`. Phase 3 seeds earned/paid rows here.
export const seededIncentives: IncentiveEntry[] = [];
