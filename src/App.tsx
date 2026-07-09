import { Host } from './components/Host';
import { BottomTabBar } from './components/BottomTabBar';
import { AppStateProvider } from './state/appState';
import { NotificationBanner } from './components/NotificationBanner';
import { PageTransition } from './components/PageTransition';

// App is the layout route (see src/router.tsx). Every screen renders inside
// Host → PhoneFrame → (AppStateProvider + PageTransition + BottomTabBar).
// - Host owns the iOS/Android/side-by-side variant selection + hotkey V,
//   so Ana can flip mid-defense (DESIGN §6).
// - AppStateProvider gives every screen access to shared context +
//   localStorage-persisted state (opt-out, participation, curtailment, etc.).
// - PageTransition wraps <Outlet /> with a Framer Motion fade/lift so route
//   changes feel animated (PRD §6 optional dep, decision-logged approved).
//   It renders the Outlet directly in test mode so vitest doesn't race the
//   exit animation.
// - NotificationBanner overlays every screen for the behavioural push
//   simulation.
export default function App() {
  return (
    <Host>
      <AppStateProvider>
        <PageTransition />
        <NotificationBanner />
        <BottomTabBar />
      </AppStateProvider>
    </Host>
  );
}
