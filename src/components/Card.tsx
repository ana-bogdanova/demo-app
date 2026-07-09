import type { ReactNode, HTMLAttributes } from 'react';

// White card, `rounded-lg`, subtle shadow — DESIGN §1 signature pattern #4 and
// §4 shadow token. The real Toronto Hydro cards are almost flat, so `shadow-sm`
// is deliberate (using `shadow-lg` would look non-native).
type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`bg-surface rounded-lg shadow-sm p-4 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
