import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 replaces the body with a Tab.Group of
// Earned/Pending/Paid drilling down to source events.
export function Incentives() {
  return (
    <Screen title={strings.screens.incentives}>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{strings.placeholderBody}</p>
        </Card>
      </div>
    </Screen>
  );
}
