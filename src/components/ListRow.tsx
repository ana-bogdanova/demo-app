import type { ComponentType, SVGProps } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRightIcon } from '@heroicons/react/24/outline';

// DESIGN §1 signature pattern #3: pale-teal circle badge (~40px) around a
// brand-teal Heroicon, label to the right, chevron on the far right, thin
// divider between rows. Used everywhere a list-of-links appears (Menu, FAQ
// index, Notifications inbox, Events list, etc.).
type ListRowProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  sublabel?: string;
  to: string;
  // Escape hatch for the last row in a group — Tailwind's divide-y at parent
  // level handles most cases, but a11y announcements sometimes want the border
  // suppressed for a single row.
  noDivider?: boolean;
};

export function ListRow({
  icon: Icon,
  label,
  sublabel,
  to,
  noDivider = false,
}: ListRowProps) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 px-4 py-3 min-h-[56px] hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0 focus:bg-surface-alt ${
        noDivider ? '' : 'border-b border-line-soft'
      }`}
    >
      <span className="flex-none w-10 h-10 rounded-full bg-brand-tint flex items-center justify-center">
        <Icon className="w-5 h-5 text-brand" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-base text-ink">{label}</span>
        {sublabel && (
          <span className="block text-sm text-ink-muted mt-0.5">
            {sublabel}
          </span>
        )}
      </span>
      <ChevronRightIcon className="w-5 h-5 text-line flex-none" />
    </Link>
  );
}
