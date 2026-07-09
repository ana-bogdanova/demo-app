import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 turns this into a program-feedback survey that
// submits to a thank-you screen (no persistence — PRD §5).
export function Feedback() {
  return (
    <Screen title={strings.screens.feedback} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{strings.placeholderBody}</p>
        </Card>
      </div>
    </Screen>
  );
}
