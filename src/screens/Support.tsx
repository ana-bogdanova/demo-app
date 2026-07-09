import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 turns this into the contact-customer-care form
// that submits to a confirmation screen (no persistence — PRD §5).
export function Support() {
  return (
    <Screen title={strings.screens.support} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{strings.placeholderBody}</p>
        </Card>
      </div>
    </Screen>
  );
}
