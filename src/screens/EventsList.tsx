import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Tab } from '@headlessui/react';
import { BoltIcon } from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { StatusPill } from '../components/StatusPill';
import { events, formatDollars } from '../fixtures/events';
import type { EventStatus } from '../fixtures/events';
import { useAppState } from '../state/appState';
import { pillForEvent } from './eventDisplay';
import { strings } from '../strings';

// Headless UI Tab.Group per DESIGN §3 mapping. Three filter buckets exactly
// match the RFP wording ("in-progress events, future events, event history").
const FILTERS: Array<{ label: string; status: EventStatus }> = [
  { label: strings.events.filters.inProgress, status: 'in-progress' },
  { label: strings.events.filters.upcoming, status: 'upcoming' },
  { label: strings.events.filters.past, status: 'past' },
];

export function EventsList() {
  const { eventOutcomes } = useAppState();
  const [tabIndex, setTabIndex] = useState(0);
  const rows = events.filter((e) => e.status === FILTERS[tabIndex].status);

  return (
    <Screen title={strings.screens.events}>
      <div className="p-4 space-y-4">
        <Tab.Group selectedIndex={tabIndex} onChange={setTabIndex}>
          <Tab.List className="flex bg-brand-tint rounded-md p-1 gap-1">
            {FILTERS.map((f) => (
              <Tab
                key={f.status}
                // Selected tab picks up the brand fill; the tint container
                // keeps the segmented-control feel from the reference app.
                className={({ selected }) =>
                  [
                    'flex-1 text-sm font-medium rounded-md py-2 min-h-[36px]',
                    'focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0',
                    selected ? 'bg-brand text-white' : 'text-brand',
                  ].join(' ')
                }
              >
                {f.label}
              </Tab>
            ))}
          </Tab.List>
        </Tab.Group>

        {rows.length === 0 ? (
          <p className="text-sm text-ink-muted">{strings.events.empty}</p>
        ) : (
          <ul
            className="bg-surface rounded-lg shadow-sm divide-y divide-line-soft overflow-hidden"
            aria-label={FILTERS[tabIndex].label}
          >
            {rows.map((event) => {
              const pill = pillForEvent(event, eventOutcomes[event.id]);
              return (
                <li key={event.id}>
                  <Link
                    to={`/events/${event.id}`}
                    // Row styling deliberately mirrors ListRow (DESIGN §1
                    // pattern #3) but adds a StatusPill on the right — we
                    // couldn't use ListRow directly because the trailing slot
                    // needs a pill, not a chevron.
                    className="flex items-center gap-3 px-4 py-3 min-h-[56px] hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                  >
                    <span className="flex-none w-10 h-10 rounded-full bg-brand-tint flex items-center justify-center">
                      <BoltIcon className="w-5 h-5 text-brand" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-base text-ink">
                        {event.title}
                      </span>
                      <span className="block text-sm text-ink-muted mt-0.5">
                        {event.windowLabel} ·{' '}
                        {formatDollars(event.incentiveCents)}
                      </span>
                    </span>
                    <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Screen>
  );
}
