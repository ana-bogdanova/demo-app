import { useParams } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 wires this into the behavioural-event
// confirm/decline flow (per DESIGN §2, this is the entry point).
export function NotificationDetail() {
  const { id } = useParams<{ id: string }>();
  return (
    <Screen title={strings.screens.notificationDetail} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">
            Notification <span className="font-mono text-ink">{id}</span> —{' '}
            {strings.placeholderBody}
          </p>
        </Card>
      </div>
    </Screen>
  );
}
