import type { ComponentType, SVGProps } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeftIcon } from '@heroicons/react/24/outline';
// White wordmark + white star — teal wordmark would disappear into the teal
// top-nav fill. Colour swap decided 2026-07-09 mid-Phase-1.
import logoUrl from '../assets/th-logo-white.png';

// DESIGN §1 signature pattern #1: solid #005D55 fill, white 20px title
// centered, white back chevron on left, optional white icon on right. Every
// screen except Home has one. Home passes `showLogo` instead of `title` so the
// real Toronto Hydro logo renders in the header per DESIGN §1 logo policy.
type TopNavBarProps = {
  title?: string;
  showLogo?: boolean;
  showBack?: boolean;
  rightIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  rightIconLabel?: string;
  onRightIconClick?: () => void;
};

export function TopNavBar({
  title,
  showLogo = false,
  showBack = false,
  rightIcon: RightIcon,
  rightIconLabel,
  onRightIconClick,
}: TopNavBarProps) {
  const navigate = useNavigate();

  return (
    <header
      // 56px is the iOS/Android common nav-bar height. Solid brand fill; white
      // content. `relative` so the absolutely-centered title stays visually
      // centered regardless of icon width.
      className="relative flex-none h-14 bg-brand text-white flex items-center px-2"
    >
      <div className="w-12 flex justify-start">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Back"
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-0"
          >
            <ChevronLeftIcon className="w-6 h-6" />
          </button>
        )}
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center max-w-[60%]">
        {showLogo ? (
          <img
            src={logoUrl}
            alt="Toronto Hydro"
            // DESIGN §1: logo re-export to SVG is a Phase 1 nice-to-have; the
            // PNG at 2× density is legible at this size in the meantime.
            className="h-8 w-auto"
          />
        ) : (
          <h1 className="text-lg font-semibold truncate">{title}</h1>
        )}
      </div>
      <div className="w-12 ml-auto flex justify-end">
        {RightIcon && (
          <button
            type="button"
            onClick={onRightIconClick}
            aria-label={rightIconLabel ?? 'Menu'}
            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-brand-hover focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-0"
          >
            <RightIcon className="w-6 h-6" />
          </button>
        )}
      </div>
    </header>
  );
}
