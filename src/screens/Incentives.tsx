import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import { Screen } from '../components/Screen';
import { formatDollars, getEventById } from '../fixtures/events';
import {
  seededIncentives,
  type IncentiveEntry,
  type LedgerBucket,
} from '../fixtures/incentives';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// RFP §Incentives & Reporting: earned / pending / paid buckets with drill-down
// to the source event. Live pending entries from the Tier A curtailment flow
// (appState.pendingIncentives) are merged in so the ledger reflects any
// action the panel just took — same list, same shape.

type Bucket = LedgerBucket;
const BUCKETS: Bucket[] = ['earned', 'pending', 'paid'];

export function Incentives() {
  const { pendingIncentives } = useAppState();

  // Merge fixture history with live pending entries. Kept as a memo so we
  // don't sort/rebuild on every unrelated context change.
  const entries = useMemo<IncentiveEntry[]>(() => {
    const livePending: IncentiveEntry[] = pendingIncentives.map((p) => ({
      id: p.id,
      eventId: p.eventId,
      bucket: 'pending',
      action: p.action,
      durationMinutes: p.durationMinutes,
      amountCents: p.amountCents,
      createdAt: p.createdAt,
    }));
    // Newest-first is easier to reason about when the demo appends a row.
    return [...seededIncentives, ...livePending].sort((a, b) =>
      a.createdAt < b.createdAt ? 1 : -1,
    );
  }, [pendingIncentives]);

  const [tabIndex, setTabIndex] = useState(0);
  const currentBucket = BUCKETS[tabIndex];
  const rows = entries.filter((e) => e.bucket === currentBucket);
  const total = rows.reduce((sum, r) => sum + r.amountCents, 0);

  return (
    <Screen title={strings.screens.incentives}>
      <div className="p-4 space-y-4">
        <p className="text-sm text-ink-muted">{strings.incentives.lead}</p>

        <Tab.Group selectedIndex={tabIndex} onChange={setTabIndex}>
          <Tab.List className="flex bg-brand-tint rounded-md p-1 gap-1">
            {BUCKETS.map((b) => (
              <Tab
                key={b}
                className={({ selected }) =>
                  [
                    'flex-1 text-sm font-medium rounded-md py-2 min-h-[36px]',
                    'focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0',
                    selected ? 'bg-brand text-white' : 'text-brand',
                  ].join(' ')
                }
              >
                {strings.incentives.tabs[b]}
              </Tab>
            ))}
          </Tab.List>
        </Tab.Group>

        <div className="flex items-baseline justify-between">
          <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
            {strings.incentives.tabTotalPrefix}
          </p>
          <p className="text-2xl font-bold text-brand">{formatDollars(total)}</p>
        </div>

        {rows.length === 0 ? (
          <p className="text-sm text-ink-muted">
            {strings.incentives.empty[currentBucket]}
          </p>
        ) : (
          <ul className="bg-surface rounded-lg shadow-sm divide-y divide-line-soft overflow-hidden">
            {rows.map((row) => (
              <LedgerRow key={row.id} row={row} />
            ))}
          </ul>
        )}
      </div>
    </Screen>
  );
}

function LedgerRow({ row }: { row: IncentiveEntry }) {
  const event = getEventById(row.eventId);
  // Some seeded paid entries point at legacy event IDs (evt-legacy-…) that
  // don't exist in the fixture. That's intentional: it exercises the "no
  // source drill-in" branch so we know it doesn't crash.
  const rowInner = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-base font-medium text-ink">
          {strings.incentives.rowActionLabel[row.action]}
        </p>
        <p className="text-base font-semibold text-brand">
          {formatDollars(row.amountCents)}
        </p>
      </div>
      <p className="text-sm text-ink-muted mt-0.5">
        {event ? event.windowLabel : row.createdAt.slice(0, 10)}
        {row.durationMinutes
          ? ` · ${row.durationMinutes} ${strings.incentives.rowDurationSuffix}`
          : ''}
      </p>
      {row.paidAt && (
        <p className="text-xs text-ink-muted mt-0.5">
          {strings.incentives.paidOnPrefix} {row.paidAt.slice(0, 10)}
        </p>
      )}
      {event && (
        <p className="text-xs text-brand mt-1">
          {strings.incentives.rowOpenEvent} →
        </p>
      )}
    </>
  );

  return event ? (
    <li>
      <Link
        to={`/events/${event.id}`}
        className="block px-4 py-3 hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
      >
        {rowInner}
      </Link>
    </li>
  ) : (
    <li className="px-4 py-3">{rowInner}</li>
  );
}
