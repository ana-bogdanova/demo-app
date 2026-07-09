import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { notifications } from '../fixtures/notifications';
import type { NotificationItem } from '../fixtures/notifications';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// Detail marks the notification as read on mount. Effect (not render) so a
// StrictMode double-mount still results in one visible "read" write; the
// reducer is idempotent so a repeat during the double-invoke doesn't matter.
export function NotificationDetail() {
  const { id } = useParams<{ id: string }>();
  const { markNotificationRead } = useAppState();

  const notification = id ? notifications.find((n) => n.id === id) : undefined;

  useEffect(() => {
    if (notification) {
      markNotificationRead(notification.id);
    }
    // Only re-fire on notification id change, not on every reducer bump.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notification?.id]);

  if (!notification) {
    return (
      <Screen title={strings.screens.notificationDetail} showBack>
        <div className="p-4">
          <Card>
            <p className="text-sm text-ink-muted">
              Notification <span className="font-mono text-ink">{id}</span>{' '}
              not found.
            </p>
          </Card>
        </div>
      </Screen>
    );
  }

  return (
    <Screen title={strings.screens.notificationDetail} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
            {strings.notifications.categoryLabel[notification.category]} ·{' '}
            {notification.timestampLabel}
          </p>
          <h2 className="text-xl font-semibold text-ink mt-1">
            {notification.title}
          </h2>
          <p className="text-sm text-ink mt-3 whitespace-pre-line">
            {notification.body}
          </p>
        </Card>

        <OpenSourceLink notification={notification} />

        <Link
          to="/notifications"
          className="w-full block text-center py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        >
          {strings.notifications.detailBackToInbox}
        </Link>
      </div>
    </Screen>
  );
}

// Tri-branch link kept out of the main render to keep it scannable. Each
// case resolves to a real route; the union is exhaustive so no default.
function OpenSourceLink({ notification }: { notification: NotificationItem }) {
  let to: string;
  let label: string;
  switch (notification.link.kind) {
    case 'event':
      to = `/events/${notification.link.eventId}`;
      label = strings.notifications.openSource.event;
      break;
    case 'incentives':
      to = '/incentives';
      label = strings.notifications.openSource.incentives;
      break;
    case 'home':
      to = '/';
      label = strings.notifications.openSource.home;
      break;
  }
  return (
    <Link
      to={to}
      className="w-full block text-center py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
    >
      {label}
    </Link>
  );
}
