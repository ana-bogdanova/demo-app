import { useState } from 'react';
import { RadioGroup, Switch } from '@headlessui/react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { WithdrawConsentDialog } from '../components/WithdrawConsentDialog';
import { useAppState } from '../state/appState';
import type { ParticipationLevel } from '../state/appState';
import { strings } from '../strings';

// PRD §4 story 8 lives here: change participation level, withdraw consent,
// and (Should-tier item #16) optional phone verification. RadioGroup + Switch
// per DESIGN §3 Headless UI mapping — same components on both iOS and Android
// with correct ARIA baked in.
const LEVELS: ParticipationLevel[] = ['automatic', 'behavioural', 'off'];

export function Settings() {
  const {
    participationLevel,
    consentWithdrawn,
    phoneVerified,
    setParticipationLevel,
    setPhoneVerified,
    withdrawConsent,
    restoreConsent,
  } = useAppState();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Screen title={strings.screens.settings} showBack>
      <div className="p-4 space-y-4">
        <Card>
          <h2 className="text-base font-semibold text-ink">
            {strings.settings.participationHeading}
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            {strings.settings.participationHint}
          </p>
          <RadioGroup
            value={participationLevel}
            onChange={setParticipationLevel}
            // Guard against re-enabling participation after withdraw — the
            // withdraw flow forces level to `off`; if you want to re-enrol
            // you go through Restore consent, not by picking a level.
            disabled={consentWithdrawn}
            className="mt-3 space-y-2"
          >
            <RadioGroup.Label className="sr-only">
              {strings.settings.participationHeading}
            </RadioGroup.Label>
            {LEVELS.map((level) => (
              <RadioGroup.Option
                key={level}
                value={level}
                className={({ checked, disabled }) =>
                  [
                    'block rounded-lg border p-3 cursor-pointer',
                    'focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2',
                    checked
                      ? 'border-brand bg-brand-tint'
                      : 'border-line-soft bg-surface',
                    disabled ? 'opacity-50 cursor-not-allowed' : '',
                  ].join(' ')
                }
              >
                {({ checked }) => (
                  <div className="flex items-start gap-3">
                    <span
                      // Custom radio dot — Headless UI provides state, the
                      // circle is presentational. Sized 20px to hit the
                      // touch-target math without shrinking the row.
                      className={`flex-none mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        checked ? 'border-brand' : 'border-line'
                      }`}
                      aria-hidden="true"
                    >
                      {checked && (
                        <span className="w-2.5 h-2.5 rounded-full bg-brand" />
                      )}
                    </span>
                    <div className="flex-1 min-w-0">
                      <RadioGroup.Label
                        as="p"
                        className="text-base font-medium text-ink"
                      >
                        {strings.settings.levels[level].label}
                      </RadioGroup.Label>
                      <RadioGroup.Description
                        as="p"
                        className="text-sm text-ink-muted mt-0.5"
                      >
                        {strings.settings.levels[level].description}
                      </RadioGroup.Description>
                    </div>
                  </div>
                )}
              </RadioGroup.Option>
            ))}
          </RadioGroup>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-ink">
            {strings.settings.phoneHeading}
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            {strings.settings.phoneHint}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <Switch.Group>
              <Switch.Label className="text-base text-ink">
                {strings.settings.phoneToggleLabel}
              </Switch.Label>
              <Switch
                checked={phoneVerified}
                onChange={setPhoneVerified}
                className={`${
                  phoneVerified ? 'bg-brand' : 'bg-line-soft'
                } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2`}
              >
                <span
                  aria-hidden="true"
                  className={`${
                    phoneVerified ? 'translate-x-6' : 'translate-x-1'
                  } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
                />
              </Switch>
            </Switch.Group>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold text-ink">
            {strings.settings.withdrawHeading}
          </h2>
          <p className="text-sm text-ink-muted mt-1">
            {strings.settings.withdrawHint}
          </p>
          {consentWithdrawn ? (
            <div className="mt-3 space-y-2">
              <div className="flex items-start gap-2 rounded-md bg-danger/5 p-3">
                <CheckCircleIcon
                  className="w-5 h-5 text-danger flex-none mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-danger font-medium">
                  {strings.settings.withdrawn}
                </p>
              </div>
              <button
                type="button"
                onClick={restoreConsent}
                className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
              >
                {strings.settings.restoreConsent}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="mt-3 w-full py-3 rounded-md border border-danger text-danger font-medium focus:outline-none focus:ring-2 focus:ring-danger focus:ring-offset-2"
            >
              {strings.settings.withdraw}
            </button>
          )}
        </Card>
      </div>

      <WithdrawConsentDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onConfirm={() => {
          withdrawConsent();
          setDialogOpen(false);
        }}
      />
    </Screen>
  );
}
