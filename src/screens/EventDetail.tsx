import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { StatusPill } from '../components/StatusPill';
import { OptOutDialog } from '../components/OptOutDialog';
import { formatDollars, getEventById } from '../fixtures/events';
import { useAppState } from '../state/appState';
import { pillForEvent } from './eventDisplay';
import { strings } from '../strings';

// Central hub of the flagship arc: from here Ana can drive opt-out (dialog),
// manual curtailment (Take action → CurtailmentFlow), or — for behavioural
// events — confirm/decline participation. Whichever action was taken shows as
// a StatusPill in the header so the panel sees the effect immediately.
export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { eventOutcomes, optOutOfEvent } = useAppState();
  const [dialogOpen, setDialogOpen] = useState(false);

  const event = id ? getEventById(id) : undefined;

  if (!event) {
    // No matching event id in the fixture — surface the miss so a broken
    // deep-link during the walkthrough is obvious rather than blank.
    return (
      <Screen title={strings.screens.eventDetail} showBack>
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
  const pill = pillForEvent(event, outcome);
  // Past events are read-only. Opted-out events hide the primary CTAs so the
  // user isn't invited to "take action" on an event they already declined.
  const isPast = event.status === 'past';
  const isTerminal = outcome?.kind === 'opted-out' || isPast;

  return (
    <Screen title={strings.screens.eventDetail} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-ink">{event.title}</h2>
              <p className="text-sm text-ink-muted mt-1">{event.reason}</p>
            </div>
            <StatusPill tone={pill.tone}>{pill.label}</StatusPill>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <dt className="text-ink-muted">{strings.events.windowLabel}</dt>
            <dd className="col-span-2 text-ink">{event.windowLabel}</dd>
            <dt className="text-ink-muted">{strings.events.incentiveLabel}</dt>
            <dd className="col-span-2 text-ink">
              {formatDollars(event.incentiveCents)}
            </dd>
            <dt className="text-ink-muted">{strings.events.kindLabel}</dt>
            <dd className="col-span-2 text-ink">
              {strings.events.kind[event.kind]}
            </dd>
          </dl>
        </Card>

        {outcome?.kind === 'opted-out' && (
          // Terminal-state confirmation. Rendered as its own card so the pill
          // isn't the only signal — DESIGN §5 "colour is never the only signal"
          // applies here too.
          <Card className="bg-danger/5">
            <p className="text-sm text-danger font-medium">
              {strings.optOut.confirmed}
            </p>
          </Card>
        )}

        {outcome?.kind === 'action-taken' && (
          <Card className="bg-info/5">
            <p className="text-sm text-ink font-medium">
              {strings.events.status.actionTaken}:{' '}
              {strings.curtailment.actions[outcome.action]} ·{' '}
              {outcome.durationMinutes} min
            </p>
            <p className="text-xs text-ink-muted mt-1">
              {strings.curtailment.incentivePreviewLabel}:{' '}
              {formatDollars(outcome.incentiveCents)}
            </p>
          </Card>
        )}

        {!isTerminal && (
          <div className="space-y-2">
            {event.kind === 'behavioural' ? (
              // Behavioural events go through a distinct confirm/decline
              // screen because RFP §Notifications treats "manual participation
              // workflows" as its own bullet — the UI should read as such.
              <Link
                to={`/events/${event.id}/behavioural`}
                className="w-full block text-center py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                {strings.events.respond}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => navigate(`/events/${event.id}/curtailment`)}
                className="w-full py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                {strings.events.takeAction}
              </button>
            )}
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              {strings.events.optOut}
            </button>
          </div>
        )}
      </div>

      <OptOutDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={() => {
          optOutOfEvent(event.id);
          setDialogOpen(false);
        }}
      />
    </Screen>
  );
}
