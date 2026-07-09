import { useCallback, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { PhoneFrame } from './PhoneFrame';

// DESIGN §6: the "phone frame host page" is what Ana sees on her monitor.
// The panel screenshares this tab so anything in the host chrome is visible
// to them too. Host lives above PhoneFrame and owns the variant selection.
//
// State-sync callout: AppStateProvider lives inside PhoneFrame (via the App
// layout), so in side-by-side mode each SinglePhone mounts its own copy of
// the provider. Ana doesn't drive flows in side-by-side — it's the "iOS AND
// Android in one shot" reveal moment (DESIGN §6) — so the desync is fine.
// If we ever need synced state across the two frames, lift AppStateProvider
// out of App into main.tsx.

export type PhoneVariant = 'ios' | 'android' | 'side-by-side';

const STORAGE_KEY = 'th-evlm.variant';
const CYCLE: PhoneVariant[] = ['ios', 'android', 'side-by-side'];
const LABEL: Record<PhoneVariant, string> = {
  ios: 'iOS',
  android: 'Android',
  'side-by-side': 'Both',
};

function loadVariant(): PhoneVariant {
  if (typeof window === 'undefined') return 'ios';
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === 'ios' || raw === 'android' || raw === 'side-by-side') return raw;
  return 'ios';
}

export function Host({ children }: { children: ReactNode }) {
  const [variant, setVariant] = useState<PhoneVariant>(loadVariant);

  const change = useCallback((next: PhoneVariant) => {
    setVariant(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* quota / private mode */
      }
    }
  }, []);

  // 'V' cycles the variant. Kept simple — no modifier keys so Ana can
  // trigger it one-handed mid-narration. Ignored when focus is on an input
  // so typing "V" into the support form doesn't switch phones.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() !== 'v') return;
      const target = e.target as HTMLElement | null;
      if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
      const idx = CYCLE.indexOf(variant);
      change(CYCLE[(idx + 1) % CYCLE.length]);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [variant, change]);

  return (
    <>
      <PhoneFrame variant={variant}>{children}</PhoneFrame>
      {/* Toggle chip — small, muted, top-right of the host page so it
          reads as presenter UI rather than app chrome. Absolute positioning
          on the fixed-min-height background inside PhoneFrame's host div. */}
      <div className="fixed top-3 right-3 z-30 flex items-center gap-1 rounded-full bg-white/90 shadow-sm border border-line-soft px-1 py-1 text-xs">
        {CYCLE.map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => change(v)}
            aria-pressed={variant === v}
            className={`px-2.5 py-1 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand ${
              variant === v
                ? 'bg-brand text-white'
                : 'text-ink-muted hover:bg-brand-tint'
            }`}
          >
            {LABEL[v]}
          </button>
        ))}
        <span className="text-[10px] text-ink-muted px-1.5" aria-hidden="true">
          V
        </span>
      </div>
    </>
  );
}
