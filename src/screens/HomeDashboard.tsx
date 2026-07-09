import { Link, useNavigate } from 'react-router-dom';
import {
  Cog6ToothIcon,
  BoltIcon,
  ChevronRightIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { SoCGauge } from '../components/SoCGauge';
import { PowerHistoryChart } from '../components/PowerHistoryChart';
import { sampleUser } from '../fixtures/user';
import { events, formatDollars } from '../fixtures/events';
import {
  powerHistoryTotalKWh,
  powerHistoryWeek,
} from '../fixtures/powerHistory';
import {
  seededIncentives,
  seededIncentiveTotalsCents,
} from '../fixtures/incentives';
import { useAppState } from '../state/appState';
import { strings } from '../strings';

// Fixed sample values per PRD Tier C — the dashboard is display-only; the
// panel sees a plausible "you're enrolled, doing something, event imminent,
// earning" story (DESIGN §2 hero rubric) in 3 seconds. Numbers are hard-coded
// here rather than in fixtures/ because they don't participate in any flow;
// promoting them would just add plumbing without value.
const CURRENT_SOC_PERCENT = 72;
const CURRENT_CHARGE_POWER_KW = 6.4;

export function HomeDashboard() {
  const navigate = useNavigate();
  const { pendingIncentives } = useAppState();

  // Merge fixture pending totals + live pending incentives from Tier A flows
  // so the dashboard reflects any curtailment the panel just triggered. This
  // is the "you are earning" beat of the hero rubric.
  const pendingCents =
    seededIncentiveTotalsCents.pending +
    pendingIncentives.reduce((sum, e) => sum + e.amountCents, 0) +
    // Fixture "earned" bucket is money the customer has accrued but not yet
    // been paid — from the customer's point of view that's "pending on the
    // next bill", which is what the dashboard summary is about.
    seededIncentiveTotalsCents.earned +
    seededIncentives
      .filter((e) => e.bucket === 'pending' && e.amountCents === 0)
      .reduce(() => 0, 0);

  const liveEvent = events.find((e) => e.status === 'in-progress');
  const nextUpcoming = events.find((e) => e.status === 'upcoming');
  const featuredEvent = liveEvent ?? nextUpcoming;

  return (
    <Screen
      showLogo
      rightIcon={Cog6ToothIcon}
      rightIconLabel="Menu"
      onRightIconClick={() => navigate('/menu')}
    >
      <div className="p-4 space-y-4">
        <p className="text-sm text-ink-muted">
          {strings.home.greetingLead}{' '}
          <span className="text-ink font-medium">
            {sampleUser.name.split(' ')[0]}
          </span>
        </p>

        {/* Next-event / in-progress-event callout — biggest visual beat, up
            top so it dominates first paint (DESIGN §2 hero rubric #3). */}
        {featuredEvent && (
          <Link
            to={`/events/${featuredEvent.id}`}
            className={`block rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 ${
              liveEvent ? 'bg-accent/20' : 'bg-brand text-white'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p
                  className={`text-xs uppercase tracking-wide font-medium ${
                    liveEvent ? 'text-ink' : 'text-white/80'
                  }`}
                >
                  {liveEvent
                    ? strings.home.nextEventInProgress
                    : strings.home.nextEventHeading}
                </p>
                <p
                  className={`text-base font-semibold mt-1 ${
                    liveEvent ? 'text-ink' : 'text-white'
                  }`}
                >
                  {featuredEvent.title}
                </p>
                <p
                  className={`text-sm mt-0.5 ${
                    liveEvent ? 'text-ink' : 'text-white/90'
                  }`}
                >
                  {featuredEvent.windowLabel} ·{' '}
                  {formatDollars(featuredEvent.incentiveCents)}
                </p>
              </div>
              <ChevronRightIcon
                className={`w-5 h-5 flex-none mt-1 ${
                  liveEvent ? 'text-ink' : 'text-white'
                }`}
                aria-hidden="true"
              />
            </div>
          </Link>
        )}

        {/* Equipment section: EV card with SoCGauge + power + source
            disclosure + auto-throttle badge, then a compact EVSE row. */}
        <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
          {strings.home.equipmentSectionLabel}
        </p>

        <Card>
          <div className="flex items-start gap-3">
            <SoCGauge percent={CURRENT_SOC_PERCENT} size={112} />
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
                {strings.home.evLabel}
              </p>
              <p className="text-base font-semibold text-ink">
                {sampleUser.ev.year} {sampleUser.ev.make} {sampleUser.ev.model}
              </p>
              <p className="text-sm text-ink-muted mt-0.5">
                {strings.home.socLabel}
              </p>
              <p className="text-xs text-ink-muted mt-0.5">
                {strings.home.socSourceOEM}
              </p>
            </div>
          </div>
          <div className="mt-3 border-t border-line-soft pt-3 flex items-baseline justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
                {strings.home.currentPowerLabel}
              </p>
              <p className="text-xl font-bold text-ink mt-1">
                {CURRENT_CHARGE_POWER_KW}{' '}
                <span className="text-sm font-normal text-ink-muted">
                  {strings.home.currentPowerUnit}
                </span>
              </p>
            </div>
            {liveEvent && (
              // PRD §4 Should item #15 auto-throttle badge — visible on the
              // equipment card during a DR event. Colour-plus-icon so the
              // badge reads without depending on colour alone (DESIGN §5).
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/20 px-2.5 py-1 text-xs font-medium text-ink">
                <ShieldCheckIcon
                  className="w-4 h-4 text-brand"
                  aria-hidden="true"
                />
                {strings.home.autoThrottleBadge}
              </span>
            )}
          </div>
          {liveEvent && (
            <p className="text-xs text-ink-muted mt-2">
              {strings.home.autoThrottleHint}
            </p>
          )}
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <span className="flex-none w-10 h-10 rounded-full bg-brand-tint flex items-center justify-center">
              <BoltIcon className="w-5 h-5 text-brand" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
                {strings.home.evseLabel}
              </p>
              <p className="text-base font-medium text-ink">
                {sampleUser.evse.manufacturer} {sampleUser.evse.model}
              </p>
            </div>
          </div>
        </Card>

        {/* Weekly power history — Tier C: static chart, real data shape. */}
        <p className="text-xs uppercase tracking-wide font-medium text-ink-muted">
          {strings.home.weeklySectionLabel}
        </p>
        <Card>
          <div className="flex items-baseline justify-between">
            <p className="text-base font-semibold text-ink">
              {strings.powerHistory.heading}
            </p>
            <p className="text-sm text-ink-muted">
              <span className="text-ink font-medium">
                {powerHistoryTotalKWh}
              </span>{' '}
              {strings.powerHistory.weeklyTotalUnit}
            </p>
          </div>
          <p className="text-xs text-ink-muted mt-1">
            {strings.powerHistory.subheading}
          </p>
          <div className="mt-3">
            <PowerHistoryChart data={powerHistoryWeek} />
          </div>
        </Card>

        {/* Incentive summary line — hero rubric #4 (you are earning). */}
        <Link
          to="/incentives"
          className="block rounded-lg bg-brand-tint p-4 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide font-medium text-brand">
                {strings.home.incentiveSummaryPrefix}
              </p>
              <p className="text-2xl font-bold text-brand mt-1">
                {formatDollars(pendingCents)}
              </p>
            </div>
            <span className="text-sm font-medium text-brand">
              {strings.home.incentiveSummaryCta} →
            </span>
          </div>
        </Link>
      </div>
    </Screen>
  );
}
