// SVG battery-arc gauge for the dashboard EV card (DESIGN §3 custom
// component #8, Tier C in the PRD). Purely presentational — the percentage
// is passed in as a fixture value. Draws a 3/4-circle arc so it reads as a
// gauge, not a full ring; the empty top wedge gives room for the label to
// breathe at small sizes.

type SoCGaugeProps = {
  /** 0-100 */
  percent: number;
  size?: number;
};

// Arc math: sweep from 135° through 405° (i.e. 270° of arc), leaving a 90°
// gap at the top. The gap-around-top is deliberate — a fully circular arc
// with a centered label reads as a donut chart; a broken arc reads as a
// gauge, which is the mental model for a battery.
const START_ANGLE = 135;
const END_ANGLE = 405;
const SWEEP = END_ANGLE - START_ANGLE;

function polarToCartesian(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
): { x: number; y: number } {
  const rad = (angleDeg - 90) * (Math.PI / 180);
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
): string {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

export function SoCGauge({ percent, size = 128 }: SoCGaugeProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const cx = size / 2;
  const cy = size / 2;
  // Radius chosen so a stroke-width of 10 sits fully inside the viewBox with
  // ~6px breathing room on all sides.
  const r = size / 2 - 12;
  const fillEnd = START_ANGLE + (SWEEP * clamped) / 100;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`State of charge ${clamped} percent`}
    >
      {/* Track — the empty arc behind the fill. */}
      <path
        d={arcPath(cx, cy, r, START_ANGLE, END_ANGLE)}
        stroke="#E8F5F2"
        strokeWidth={10}
        fill="none"
        strokeLinecap="round"
      />
      {/* Fill — brand-teal arc up to the current percent. */}
      {clamped > 0 && (
        <path
          d={arcPath(cx, cy, r, START_ANGLE, fillEnd)}
          stroke="#005D55"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
        />
      )}
      <text
        x={cx}
        y={cy + 6}
        textAnchor="middle"
        fontSize={28}
        fontWeight={700}
        fill="#005D55"
      >
        {clamped}%
      </text>
    </svg>
  );
}
