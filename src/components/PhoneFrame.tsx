import type { ReactNode } from 'react';
import { IOSStatusBar } from './IOSStatusBar';
import { AndroidStatusBar } from './AndroidStatusBar';

// DESIGN §3 custom component #1 + §6 responsive strategy.
// Locked at 390 × 844 (iPhone 15 Pro) inside a device shell. Not responsive —
// the *host* page around the frame is responsive so Ana can toggle between one
// iPhone, one Pixel, or side-by-side during the walkthrough. This is on the
// critical path per DESIGN §7 — every screen renders inside it, so we build it
// before the tabs and before any screen.
type Variant = 'ios' | 'android' | 'side-by-side';

type PhoneFrameProps = {
  variant?: Variant;
  children: ReactNode;
};

const SCREEN_WIDTH = 390;
const SCREEN_HEIGHT = 844;

export function PhoneFrame({ variant = 'ios', children }: PhoneFrameProps) {
  if (variant === 'side-by-side') {
    // Both frames render the same app content — DESIGN §6 rationale is "iOS
    // and Android in one shot" for RFP compliance. The children mount twice,
    // which is fine for the placeholder shell; when we get to stateful Tier A
    // in Phase 2, the shared app state must live above PhoneFrame so both
    // copies stay in sync.
    return (
      <div className="min-h-screen bg-surface-alt flex items-center justify-center gap-8 p-8 flex-wrap">
        <SinglePhone variant="ios">{children}</SinglePhone>
        <SinglePhone variant="android">{children}</SinglePhone>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-alt flex items-center justify-center p-4">
      <SinglePhone variant={variant}>{children}</SinglePhone>
    </div>
  );
}

function SinglePhone({
  variant,
  children,
}: {
  variant: 'ios' | 'android';
  children: ReactNode;
}) {
  const isIOS = variant === 'ios';
  // The bezel is a thick black border with a large radius. iPhone: 55px radius
  // and a dynamic island rendered by IOSStatusBar. Pixel: 42px radius, punch-
  // hole camera rendered here on top of the status bar.
  const bezelRadius = isIOS ? 'rounded-[55px]' : 'rounded-[42px]';
  const bezelPadding = isIOS ? 'p-3' : 'p-2';
  const innerRadius = isIOS ? 'rounded-[42px]' : 'rounded-[32px]';

  return (
    <div
      // Fixed pixel size so all app-level layout is truly mobile-only per
      // DESIGN §6. Outer host page around this is what handles zoom levels.
      className={`relative bg-black ${bezelRadius} ${bezelPadding} shadow-2xl`}
      style={{
        // Width includes bezel padding; height similarly. Screen is 390×844
        // + bezel thickness on all sides.
        width: SCREEN_WIDTH + (isIOS ? 24 : 16),
        height: SCREEN_HEIGHT + (isIOS ? 24 : 16),
      }}
      data-phone-variant={variant}
    >
      {/* Android punch-hole camera — small black circle at the top-center
          overlapping the AndroidStatusBar. iOS's dynamic island lives inside
          IOSStatusBar so it hides the notch region correctly. */}
      {!isIOS && (
        <span
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-3.5 w-3 h-3 bg-black rounded-full z-10 ring-1 ring-white/10"
        />
      )}
      <div
        className={`relative overflow-hidden bg-surface ${innerRadius} h-full w-full flex flex-col`}
        style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
      >
        {isIOS ? <IOSStatusBar /> : <AndroidStatusBar />}
        <div className="flex-1 min-h-0 flex flex-col">{children}</div>
      </div>
    </div>
  );
}
