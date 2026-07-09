import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 populates with real DR / incentive / charging-
// status notifications and mark-as-read persistence.
export function NotificationsInbox() {
  return (
    <Screen title={strings.screens.notifications}>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{strings.placeholderBody}</p>
        </Card>
      </div>
    </Screen>
  );
}
