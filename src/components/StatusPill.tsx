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
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClasses[tone]}`}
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
