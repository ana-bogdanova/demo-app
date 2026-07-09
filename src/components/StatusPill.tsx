import type { ReactNode } from 'react';

// Small rounded label with semantic colour. DESIGN §5 rule: colour is never the
// only signal, so every pill has readable text. The 'in-progress' variant shows
// a small pulse dot in addition to the yellow tint to reinforce state without
// relying on colour alone.
type Tone = 'enrolled' | 'in-progress' | 'opted-out' | 'past' | 'info';

const toneClasses: Record<Tone, string> = {
  enrolled: 'bg-brand-tint text-brand',
  'in-progress': 'bg-accent/20 text-ink',
  'opted-out': 'bg-danger/10 text-danger',
  past: 'bg-line-soft/40 text-ink-muted',
  info: 'bg-info/10 text-info',
};

type StatusPillProps = {
  tone: Tone;
  children: ReactNode;
};

export function StatusPill({ tone, children }: StatusPillProps) {
  return (
    <span
      // `flex-none` + `whitespace-nowrap` — when the pill sits in a flex row
      // next to a title column (EventDetail header), the parent's flex
      // allocation used to squeeze the pill and wrap "In progress" /
      // "Action taken" onto a second line. Locking width to content forces
      // the sibling text column to absorb the tightness instead.
      className={`inline-flex flex-none items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${toneClasses[tone]}`}
    >
      {tone === 'in-progress' && (
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-accent"
        />
      )}
      {children}
    </span>
  );
}
