import { Link, useParams } from 'react-router-dom';
import {
  CheckCircleIcon,
  XCircleIcon,
  BoltIcon,
} from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { formatDollars, getEventById } from '../fixtures/events';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// The behavioural (notify-only) equivalent of CurtailmentFlow. RFP §Notifications
// singles out "manual participation workflows" as its own bullet; giving it a
// dedicated screen — rather than folding it into EventDetail — makes it easy
// to demo when the panel asks "and how does the notify-only path work?"
export function BehaviouralEventFlow() {
  const { id } = useParams<{ id: string }>();
  const {
    eventOutcomes,
    markEventParticipated,
    markEventDeclined,
    resetBehaviouralDemo,
  } = useAppState();

  const event = id ? getEventById(id) : undefined;

  if (!event) {
    return (
      <Screen title={strings.screens.behavioural} showBack>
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

  const outcome = eventOutcomes[event.id];
  const decided =
    outcome?.kind === 'participated' || outcome?.kind === 'declined';

  return (
    <Screen title={strings.screens.behavioural} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <div className="flex items-start gap-3">
            <span className="flex-none w-10 h-10 rounded-full bg-brand-tint flex items-center justify-center">
              <BoltIcon className="w-5 h-5 text-brand" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-semibold text-ink">
                {strings.behavioural.heading}
              </h2>
              <p className="text-sm text-ink-muted mt-1">{event.reason}</p>
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <dt className="text-ink-muted">{strings.events.windowLabel}</dt>
            <dd className="col-span-2 text-ink">{event.windowLabel}</dd>
            <dt className="text-ink-muted">{strings.events.incentiveLabel}</dt>
            <dd className="col-span-2 text-ink">
              {formatDollars(event.incentiveCents)}
            </dd>
          </dl>
          <p className="text-sm text-ink mt-4">{strings.behavioural.body}</p>
        </Card>

        {outcome?.kind === 'participated' && (
          <Card className="bg-brand-tint">
            <div className="flex items-start gap-2">
              <CheckCircleIcon
                className="w-5 h-5 text-brand flex-none mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-brand">
                  {strings.behavioural.confirmedTitle}
                </p>
                <p className="text-sm text-ink mt-1">
                  {strings.behavioural.confirmedBody}
                </p>
              </div>
            </div>
          </Card>
        )}

        {outcome?.kind === 'declined' && (
          <Card className="bg-line-soft/40">
            <div className="flex items-start gap-2">
              <XCircleIcon
                className="w-5 h-5 text-ink-muted flex-none mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-ink">
                  {strings.behavioural.declinedTitle}
                </p>
                <p className="text-sm text-ink-muted mt-1">
                  {strings.behavioural.declinedBody}
                </p>
              </div>
            </div>
          </Card>
        )}

        {!decided ? (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => markEventParticipated(event.id)}
              className="w-full py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {strings.behavioural.confirm}
            </button>
            <button
              type="button"
              onClick={() => markEventDeclined(event.id)}
              className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {strings.behavioural.decline}
            </button>
          </div>
        ) : (
          // Post-decision affordances. The "reset for demo" hook lets Ana
          // re-run the flow on stage — the alternative was fiddling with
          // localStorage in devtools mid-defense, which is a nightmare.
          <div className="space-y-2">
            <Link
              to={`/events/${event.id}`}
              className="w-full block text-center py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {strings.curtailment.backToEvent}
            </Link>
            <button
              type="button"
              onClick={() => resetBehaviouralDemo(event.id)}
              className="w-full py-3 rounded-md border border-brand text-brand text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {strings.behavioural.resetForDemo}
            </button>
          </div>
        )}
      </div>
    </Screen>
  );
}
