import { Outlet } from 'react-router-dom';
import { PhoneFrame } from './components/PhoneFrame';
import { BottomTabBar } from './components/BottomTabBar';
import { AppStateProvider } from './state/appState';
import { NotificationBanner } from './components/NotificationBanner';

// App is the layout route (see src/router.tsx). Every screen renders inside
// PhoneFrame + BottomTabBar; the screen itself owns its TopNavBar so Home can
// swap the title for the logo and other screens can vary the back chevron /
// right icon (DESIGN §1 pattern #1).
//
// Phase 2 adds two responsibilities to this layout:
//  1. AppStateProvider — shared context + localStorage-persisted state for
//     opt-out, participation, curtailment outcomes, pending incentives.
//     Wraps <Outlet /> so every screen has access via useAppState().
//  2. NotificationBanner — the ephemeral push-simulation banner (DESIGN §3
//     component #7). Mounted here so it can slide in over any screen without
//     each screen having to opt in.
//
// PhoneFrame variant is currently locked to 'ios'. Phase 4 flips a toggle above
// the frame so Ana can switch between iPhone / Pixel / side-by-side during the
// walkthrough (DESIGN §6). Deliberately not exposed as a URL param yet.
export default function App() {
  return (
    <PhoneFrame variant="ios">
      <AppStateProvider>
        <Outlet />
        <NotificationBanner />
        <BottomTabBar />
      </AppStateProvider>
    </PhoneFrame>
  );
}
