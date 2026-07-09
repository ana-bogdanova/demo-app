import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Listbox, Transition } from '@headlessui/react';
import {
  CheckIcon,
  ChevronUpDownIcon,
  PauseIcon,
  ClockIcon,
  MoonIcon,
} from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import {
  estimateIncentiveCents,
  formatDollars,
  getEventById,
} from '../fixtures/events';
import type { CurtailmentAction } from '../fixtures/events';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// Duration options in minutes. Keep small — a curtailment picker with 20
// choices reads as data entry, not as a friendly action sheet. The five values
// below cover the RFP example ("pause for 2 hours") plus quick-hit windows.
const DURATIONS = [30, 60, 90, 120, 180] as const;
type Duration = (typeof DURATIONS)[number];

// Heroicon per action so the chooser reads as tap targets, not radio buttons.
const ACTION_ICONS: Record<CurtailmentAction, typeof PauseIcon> = {
  pause: PauseIcon,
  defer: ClockIcon,
  'off-peak-shift': MoonIcon,
};

export function CurtailmentFlow() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recordCurtailment } = useAppState();

  const event = id ? getEventById(id) : undefined;

  // Local flow state — no persistence for the picker itself. Once the user
  // confirms, the resulting outcome + pending incentive land in appState.
  const [action, setAction] = useState<CurtailmentAction | null>(null);
  const [duration, setDuration] = useState<Duration>(120);
  const [confirmed, setConfirmed] = useState(false);

  const incentiveCents = useMemo(
    () => (event && action ? estimateIncentiveCents(event, duration) : 0),
    [event, action, duration],
  );

  if (!event) {
    return (
      <Screen title={strings.screens.curtailment} showBack>
        <div className="p-4">
          <Card>
            <p className="text-sm text-ink-muted">
              Event <span className="font-mono text-ink">{id}</span> not found.
            </p>
          </Card>
        </div>
      </Screen>
    );
  }

  if (confirmed) {
    return (
      <Screen title={strings.screens.curtailment} showBack>
        <div className="p-4 space-y-4">
          <Card className="bg-brand-tint">
            <h2 className="text-lg font-semibold text-brand">
              {strings.curtailment.successTitle}
            </h2>
            <p className="text-sm text-ink mt-2">
              {strings.curtailment.successBody}
            </p>
          </Card>
          <Link
            to={`/events/${event.id}`}
            className="w-full block text-center py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.curtailment.backToEvent}
          </Link>
          <Link
            to="/incentives"
            className="w-full block text-center py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.screens.incentives}
          </Link>
        </div>
      </Screen>
    );
  }

  return (
    <Screen title={strings.screens.curtailment} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{event.windowLabel}</p>
          <h2 className="text-lg font-semibold text-ink mt-1">
            {strings.curtailment.heading}
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            {strings.curtailment.hint}
          </p>
        </Card>

        <div className="space-y-2" role="radiogroup" aria-label="Action">
          {event.curtailmentOptions.map((opt) => {
            const Icon = ACTION_ICONS[opt];
            const selected = action === opt;
            return (
              <button
                key={opt}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setAction(opt)}
                className={[
                  'w-full text-left rounded-lg border p-4 flex items-start gap-3',
                  'focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2',
                  selected
                    ? 'border-brand bg-brand-tint'
                    : 'border-line-soft bg-surface',
                ].join(' ')}
              >
                <span
                  className={`flex-none w-10 h-10 rounded-full flex items-center justify-center ${
                    selected ? 'bg-brand text-white' : 'bg-brand-tint text-brand'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-base font-medium text-ink">
                    {strings.curtailment.actions[opt]}
                  </span>
                  <span className="block text-sm text-ink-muted mt-0.5">
                    {strings.curtailment.actionHint[opt]}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {action && (
          <Card>
            <label
              // The Listbox button gets `id` via aria-labelledby indirectly —
              // Headless UI wires the label if we use Listbox.Label. That
              // reads better for AT than a bare <label htmlFor>.
              className="text-sm font-medium text-ink block"
            >
              {strings.curtailment.durationLabel}
            </label>
            <Listbox value={duration} onChange={setDuration}>
              <div className="relative mt-2">
                <Listbox.Button className="w-full flex items-center justify-between rounded-md border border-line-soft bg-surface px-3 py-2 text-left text-base text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0">
                  <span>{strings.curtailment.durations[duration]}</span>
                  <ChevronUpDownIcon
                    className="w-5 h-5 text-line"
                    aria-hidden="true"
                  />
                </Listbox.Button>
                <Transition
                  as="div"
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="absolute z-10 mt-1 w-full rounded-md bg-surface shadow-lg ring-1 ring-line-soft focus:outline-none overflow-hidden">
                    {DURATIONS.map((d) => (
                      <Listbox.Option
                        key={d}
                        value={d}
                        className={({ active }) =>
                          `flex items-center justify-between px-3 py-2 text-base cursor-pointer ${
                            active ? 'bg-brand-tint text-brand' : 'text-ink'
                          }`
                        }
                      >
                        {({ selected }) => (
                          <>
                            <span>{strings.curtailment.durations[d]}</span>
                            {selected && (
                              <CheckIcon
                                className="w-5 h-5 text-brand"
                                aria-hidden="true"
                              />
                            )}
                          </>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            </Listbox>

            <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
              <div>
                <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
                  {strings.curtailment.incentivePreviewLabel}
                </p>
                <p className="text-2xl font-bold text-brand mt-1">
                  {formatDollars(incentiveCents)}
                </p>
              </div>
              <p className="text-xs text-ink-muted max-w-[55%] text-right">
                {strings.curtailment.incentivePreviewHint}
              </p>
            </div>
          </Card>
        )}

        <button
          type="button"
          disabled={!action}
          onClick={() => {
            if (!action) return;
            recordCurtailment({
              eventId: event.id,
              action,
              durationMinutes: duration,
              incentiveCents,
            });
            setConfirmed(true);
          }}
          className="w-full py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 disabled:bg-line disabled:cursor-not-allowed"
        >
          {strings.curtailment.confirm}
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        >
          {strings.optOut.cancel}
        </button>
      </div>
    </Screen>
  );
}
