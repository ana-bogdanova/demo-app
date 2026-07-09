import type { ComponentType, ReactNode, SVGProps } from 'react';
import { TopNavBar } from './TopNavBar';

// Common shell for a single screen: TopNavBar on top, scrollable body below.
// Every Must-item screen mounts through this so the top-bar chrome stays
// perfectly consistent (DESIGN §1 pattern #1). Home is the only screen that
// swaps its title for the logo — that's a prop, not a special case.
type ScreenProps = {
  title?: string;
  showLogo?: boolean;
  showBack?: boolean;
  rightIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  rightIconLabel?: string;
  onRightIconClick?: () => void;
  children: ReactNode;
};

export function Screen({
  title,
  showLogo,
  showBack,
  rightIcon,
  rightIconLabel,
  onRightIconClick,
  children,
}: ScreenProps) {
  return (
    <>
      <TopNavBar
        title={title}
        showLogo={showLogo}
        showBack={showBack}
        rightIcon={rightIcon}
        rightIconLabel={rightIconLabel}
        onRightIconClick={onRightIconClick}
      />
      <main className="flex-1 min-h-0 overflow-y-auto bg-surface">
        {children}
      </main>
    </>
  );
}
