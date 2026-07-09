import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Phase 3 fills this with a Headless UI Disclosure list
// of 6-8 real Q&As drawn from the Toronto Hydro RFP and public material.
export function FAQ() {
  return (
    <Screen title={strings.screens.faq} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <p className="text-sm text-ink-muted">{strings.placeholderBody}</p>
        </Card>
      </div>
    </Screen>
  );
}
