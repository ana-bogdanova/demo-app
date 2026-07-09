import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { XMarkIcon, BellAlertIcon } from '@heroicons/react/24/outline';
import { events } from '../fixtures/events';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// DESIGN §3 component #7: an ephemeral top-of-screen "toast" that simulates a
// push notification. This is what makes the behavioural-event flow feel real
// without real APNs / FCM (PRD §4 Won't item #20). It only surfaces for
// behavioural events the user hasn't decided AND hasn't dismissed, and it hides
// itself while the user is already on the behavioural-flow screen (otherwise
// the banner floats over the flow it's advertising, which reads as broken).
export function NotificationBanner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { eventOutcomes, bannerDismissed, dismissBanner } = useAppState();
  // Small entrance delay so the banner literally slides in — mimics a
  // real push showing up a beat after the app opens. Zero-delay would read
  // as chrome, not as a notification.
  const [visible, setVisible] = useState(false);

  const target = events.find(
    (e) =>
      e.kind === 'behavioural' &&
      e.status === 'upcoming' &&
      !eventOutcomes[e.id] &&
      !bannerDismissed[e.id],
  );

  const onBehaviouralScreen = target
    ? location.pathname === `/events/${target.id}/behavioural`
    : false;

  useEffect(() => {
    if (!target || onBehaviouralScreen) {
      setVisible(false);
      return;
    }
    const t = setTimeout(() => setVisible(true), 250);
    return () => clearTimeout(t);
  }, [target, onBehaviouralScreen]);

  if (!target || onBehaviouralScreen) return null;

  return (
    <div
      // Positioned absolutely inside the PhoneFrame's inner container so it
      // overlays the current screen chrome without pushing content around.
      // top-11 sits under the IOSStatusBar (h-11) so the fake status bar isn't
      // covered — that ruins the "real phone" illusion.
      className={`absolute inset-x-3 z-40 transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
      }`}
      style={{ top: '3rem' }}
      role="status"
      aria-live="polite"
    >
      <div className="rounded-lg bg-ink text-white shadow-lg px-3 py-2.5 flex items-start gap-2">
        <span className="flex-none mt-0.5">
          <BellAlertIcon className="w-5 h-5 text-accent" aria-hidden="true" />
        </span>
        <button
          type="button"
          onClick={() => navigate(`/events/${target.id}/behavioural`)}
          className="flex-1 text-left focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-0 rounded"
          aria-label={`${strings.behavioural.bannerTitle} — ${strings.behavioural.bannerAction}`}
        >
          <span className="block text-sm font-semibold">
            {strings.behavioural.bannerTitle}
          </span>
          <span className="block text-xs text-white/80">
            {target.windowLabel} · {strings.behavioural.bannerAction}
          </span>
        </button>
        <button
          type="button"
          onClick={() => dismissBanner(target.id)}
          aria-label="Dismiss"
          className="flex-none w-7 h-7 flex items-center justify-center rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-accent"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
