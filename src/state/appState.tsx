import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { CurtailmentAction } from '../fixtures/events';

// STORAGE_VERSION invalidates any persisted state left over from a previous
// fixture shape. BUILDPLAN §Phase 2 flags this explicitly: bump this whenever
// AppState fields change so a mid-sprint refactor doesn't wedge the demo on
// stale localStorage state Ana can't easily see.
const STORAGE_VERSION = 1;
const STORAGE_KEY = `th-evlm.v${STORAGE_VERSION}`;

// PRD §4 story 8: participation level and consent withdrawal.
// - `automatic`  → Toronto Hydro dispatches directly.
// - `behavioural` → notify-only; user confirms/declines each event.
// - `off`         → out of the program; no events, no incentives.
export type ParticipationLevel = 'automatic' | 'behavioural' | 'off';

// Per-event outcome supersedes the event fixture's `pastOutcome` at render
// time. Tagged union so the "action-taken" case can carry the picked action +
// duration back into the ledger without an extra lookup.
export type EventOutcome =
  | { kind: 'opted-out' }
  | { kind: 'participated' }
  | { kind: 'declined' }
  | {
      kind: 'action-taken';
      action: CurtailmentAction;
      durationMinutes: number;
      incentiveCents: number;
    };

export type PendingIncentive = {
  id: string;
  eventId: string;
  action: CurtailmentAction;
  durationMinutes: number;
  amountCents: number;
  createdAt: string;
};

type AppState = {
  participationLevel: ParticipationLevel;
  consentWithdrawn: boolean;
  phoneVerified: boolean;
  eventOutcomes: Record<string, EventOutcome>;
  pendingIncentives: PendingIncentive[];
  // Per-event so a dismissed banner never re-appears mid-demo. Reset by
  // resetBehaviouralDemo() so Ana can re-trigger the flow on stage.
  bannerDismissed: Record<string, boolean>;
  // Phase 3 additive field — mark-as-read for the notifications inbox.
  // Additive-only means the defensive merge in load() covers old-schema
  // payloads without needing a STORAGE_VERSION bump.
  notificationsRead: Record<string, boolean>;
};

const defaultState: AppState = {
  participationLevel: 'automatic',
  consentWithdrawn: false,
  phoneVerified: false,
  eventOutcomes: {},
  pendingIncentives: [],
  bannerDismissed: {},
  notificationsRead: {},
};

type AppStateContextValue = AppState & {
  setParticipationLevel: (level: ParticipationLevel) => void;
  withdrawConsent: () => void;
  restoreConsent: () => void;
  setPhoneVerified: (verified: boolean) => void;
  optOutOfEvent: (eventId: string) => void;
  markEventParticipated: (eventId: string) => void;
  markEventDeclined: (eventId: string) => void;
  recordCurtailment: (input: {
    eventId: string;
    action: CurtailmentAction;
    durationMinutes: number;
    incentiveCents: number;
  }) => void;
  dismissBanner: (eventId: string) => void;
  resetBehaviouralDemo: (eventId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: (notificationIds: string[]) => void;
};

const AppStateContext = createContext<AppStateContextValue | null>(null);

function load(): AppState {
  if (typeof window === 'undefined') return defaultState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    // Merge defensively — a field added in a later phase without a
    // STORAGE_VERSION bump would otherwise leave the app on `undefined`.
    return { ...defaultState, ...parsed };
  } catch {
    return defaultState;
  }
}

function save(state: AppState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Full quota or private mode — demo still works from in-memory state.
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => load());

  // One persist-on-change effect — BUILDPLAN calls out the persistence
  // requirement explicitly ("State persists across reload via localStorage").
  useEffect(() => save(state), [state]);

  const value = useMemo<AppStateContextValue>(
    () => ({
      ...state,
      setParticipationLevel: (level) =>
        setState((s) => ({ ...s, participationLevel: level })),
      withdrawConsent: () =>
        setState((s) => ({
          ...s,
          consentWithdrawn: true,
          // Withdrawing consent also flips participation to off — the RFP's
          // "modify participation level, opt out, or withdraw consent" bullet
          // reads these as an escalating sequence. Off is the terminal state.
          participationLevel: 'off',
        })),
      restoreConsent: () =>
        setState((s) => ({ ...s, consentWithdrawn: false })),
      setPhoneVerified: (verified) =>
        setState((s) => ({ ...s, phoneVerified: verified })),
      optOutOfEvent: (eventId) =>
        setState((s) => ({
          ...s,
          eventOutcomes: {
            ...s.eventOutcomes,
            [eventId]: { kind: 'opted-out' },
          },
        })),
      markEventParticipated: (eventId) =>
        setState((s) => ({
          ...s,
          eventOutcomes: {
            ...s.eventOutcomes,
            [eventId]: { kind: 'participated' },
          },
          bannerDismissed: { ...s.bannerDismissed, [eventId]: true },
        })),
      markEventDeclined: (eventId) =>
        setState((s) => ({
          ...s,
          eventOutcomes: {
            ...s.eventOutcomes,
            [eventId]: { kind: 'declined' },
          },
          bannerDismissed: { ...s.bannerDismissed, [eventId]: true },
        })),
      recordCurtailment: ({
        eventId,
        action,
        durationMinutes,
        incentiveCents,
      }) =>
        setState((s) => ({
          ...s,
          eventOutcomes: {
            ...s.eventOutcomes,
            [eventId]: {
              kind: 'action-taken',
              action,
              durationMinutes,
              incentiveCents,
            },
          },
          pendingIncentives: [
            ...s.pendingIncentives,
            {
              // Deterministic-ish id: eventId + short suffix. Multiple
              // curtailments on the same event replace the outcome but keep
              // both ledger rows; that matches how a real utility would show
              // repeated action within one window.
              id: `inc-${eventId}-${s.pendingIncentives.length + 1}`,
              eventId,
              action,
              durationMinutes,
              amountCents: incentiveCents,
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      dismissBanner: (eventId) =>
        setState((s) => ({
          ...s,
          bannerDismissed: { ...s.bannerDismissed, [eventId]: true },
        })),
      resetBehaviouralDemo: (eventId) =>
        setState((s) => {
          const nextOutcomes = { ...s.eventOutcomes };
          delete nextOutcomes[eventId];
          const nextBanner = { ...s.bannerDismissed };
          delete nextBanner[eventId];
          return {
            ...s,
            eventOutcomes: nextOutcomes,
            bannerDismissed: nextBanner,
          };
        }),
      markNotificationRead: (notificationId) =>
        setState((s) => ({
          ...s,
          notificationsRead: {
            ...s.notificationsRead,
            [notificationId]: true,
          },
        })),
      markAllNotificationsRead: (notificationIds) =>
        setState((s) => {
          const next = { ...s.notificationsRead };
          for (const id of notificationIds) next[id] = true;
          return { ...s, notificationsRead: next };
        }),
    }),
    [state],
  );

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState called outside AppStateProvider');
  }
  return ctx;
}

// Exposed for tests only — jsdom shares localStorage across tests in a file,
// so beforeEach() calls this to guarantee a clean slate.
export const __TEST_STORAGE_KEY__ = STORAGE_KEY;
