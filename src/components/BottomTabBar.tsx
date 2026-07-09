import type { ComponentType, SVGProps } from 'react';
import { NavLink } from 'react-router-dom';
import {
  HomeIcon,
  BoltIcon,
  BanknotesIcon,
  BellIcon,
} from '@heroicons/react/24/outline';
import {
  HomeIcon as HomeSolid,
  BoltIcon as BoltSolid,
  BanknotesIcon as BanknotesSolid,
  BellIcon as BellSolid,
} from '@heroicons/react/24/solid';
import { strings } from '../strings';

// DESIGN §1 signature pattern #2 + §7 risk callout:
// Solid #005D55 fill, white line-icons + white labels for inactive tabs,
// YELLOW (#EFB02D) label + short yellow indicator line above the active tab.
// This is the app's most distinctive brand moment — if it looks off, the whole
// app reads as "generic mobile app in teal." Get it right the first time.
type TabDef = {
  to: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  activeIcon: ComponentType<SVGProps<SVGSVGElement>>;
  // NavLink's default matching is prefix — Home ('/') would match everything,
  // so we mark it end-exact. All other tabs match by prefix so /events/:id
  // still lights up the Events tab.
  end?: boolean;
};

const tabs: TabDef[] = [
  {
    to: '/',
    label: strings.tabs.home,
    icon: HomeIcon,
    activeIcon: HomeSolid,
    end: true,
  },
  {
    to: '/events',
    label: strings.tabs.events,
    icon: BoltIcon,
    activeIcon: BoltSolid,
  },
  {
    to: '/incentives',
    label: strings.tabs.incentives,
    icon: BanknotesIcon,
    activeIcon: BanknotesSolid,
  },
  {
    to: '/notifications',
    label: strings.tabs.notifications,
    icon: BellIcon,
    activeIcon: BellSolid,
  },
];

export function BottomTabBar() {
  return (
    <nav
      // ~80px tall matches the real Toronto Hydro app screenshot: room for the
      // indicator line, icon, label, and a small home-indicator safe area at
      // the bottom.
      className="flex-none h-20 bg-brand flex items-stretch"
      aria-label="Primary"
    >
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) =>
            [
              // Column layout: yellow indicator line hugs the top edge of the
              // active tab (matches the screenshot). Padding on top so inactive
              // tabs align vertically with active.
              'flex-1 flex flex-col items-center justify-start pt-1 relative min-h-[44px]',
              'focus:outline-none focus:ring-2 focus:ring-white focus:ring-inset',
              isActive ? 'text-accent' : 'text-white',
            ].join(' ')
          }
          aria-label={tab.label}
        >
          {({ isActive }) => {
            const Icon = isActive ? tab.activeIcon : tab.icon;
            return (
              <>
                {/* Yellow indicator line above the active tab — the signature
                    brand moment (DESIGN §1 pattern #2). Rendered as a short
                    horizontal bar hugging the top edge; kept thin so it reads
                    as an indicator, not a divider. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 h-1 w-12 rounded-full ${
                    isActive ? 'bg-accent' : 'bg-transparent'
                  }`}
                />
                <Icon className="w-6 h-6 mt-2" aria-hidden="true" />
                <span className="text-[11px] font-medium mt-1">
                  {tab.label}
                </span>
              </>
            );
          }}
        </NavLink>
      ))}
    </nav>
  );
}
