import { Link } from 'react-router-dom';
import {
  BoltIcon,
  BanknotesIcon,
  Battery100Icon,
} from '@heroicons/react/24/outline';
import type { ComponentType, SVGProps } from 'react';
import { Screen } from '../components/Screen';
import { notifications } from '../fixtures/notifications';
import type { NotificationCategory } from '../fixtures/notifications';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// Category → icon so each row reads at a glance. Charging notifications get
// a battery-ish icon; incentives get the tab-bar dollar icon; DR events the
// bolt. Colour is unified brand-teal — the icon itself carries the meaning.
const CATEGORY_ICON: Record<
  NotificationCategory,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  dr: BoltIcon,
  incentive: BanknotesIcon,
  charging: Battery100Icon,
};

export function NotificationsInbox() {
  const { notificationsRead, markAllNotificationsRead } = useAppState();

  const anyUnread = notifications.some((n) => !notificationsRead[n.id]);

  return (
    <Screen title={strings.screens.notifications}>
      <div className="p-4 space-y-3">
        <p className="text-sm text-ink-muted">{strings.notifications.inboxLead}</p>

        {anyUnread && (
          <button
            type="button"
            // Mark-all is a small productivity nicety and a nice defense-day
            // demo of the persistence guarantee — one tap, all six rows lose
            // their unread dot, and it stays that way across reload.
            onClick={() =>
              markAllNotificationsRead(notifications.map((n) => n.id))
            }
            className="text-sm font-medium text-brand focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 rounded"
          >
            {strings.notifications.markAllRead}
          </button>
        )}

        <ul className="bg-surface rounded-lg shadow-sm divide-y divide-line-soft overflow-hidden">
          {notifications.map((n) => {
            const Icon = CATEGORY_ICON[n.category];
            const isRead = !!notificationsRead[n.id];
            return (
              <li key={n.id}>
                <Link
                  to={`/notifications/${n.id}`}
                  className="flex items-start gap-3 px-4 py-3 min-h-[64px] hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset"
                >
                  <span className="flex-none w-10 h-10 rounded-full bg-brand-tint flex items-center justify-center">
                    <Icon className="w-5 h-5 text-brand" aria-hidden="true" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-sm ${
                          isRead ? 'text-ink font-normal' : 'text-ink font-semibold'
                        }`}
                      >
                        {n.title}
                      </p>
                      {/* Unread dot — the a11y label makes the state readable
                          for screen readers per DESIGN §5 (colour is never
                          the only signal). */}
                      {!isRead && (
                        <span
                          className="flex-none w-2.5 h-2.5 mt-1 rounded-full bg-accent"
                          role="status"
                          aria-label={strings.notifications.unreadDotLabel}
                        />
                      )}
                    </div>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {strings.notifications.categoryLabel[n.category]} ·{' '}
                      {n.timestampLabel}
                    </p>
                    <p className="text-sm text-ink-muted mt-1 line-clamp-2">
                      {n.body}
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </Screen>
  );
}
