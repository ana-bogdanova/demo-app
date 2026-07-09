import { useNavigate } from 'react-router-dom';
import { Cog6ToothIcon } from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// Phase 1 placeholder. Real hero cards (connected EV/EVSE, SOC, current power,
// next-DR-event callout, incentive summary) land in Phase 3 per BUILDPLAN.md
// §Phase 3. Header is real: logo left, gear icon right routes to /menu per
// DESIGN §2 IA (gear on Home tab is how we avoid a 5th "More" tab).
export function HomeDashboard() {
  const navigate = useNavigate();
  return (
    <Screen
      showLogo
      rightIcon={Cog6ToothIcon}
      rightIconLabel="Menu"
      onRightIconClick={() => navigate('/menu')}
    >
      <div className="p-4 space-y-4">
        <Card>
          <h2 className="text-base font-semibold text-ink">
            {strings.screens.home}
          </h2>
          <p className="text-sm text-ink-muted mt-2">
            {strings.placeholderBody}
          </p>
        </Card>
      </div>
    </Screen>
  );
}
