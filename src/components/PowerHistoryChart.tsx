import type { PowerHistoryPoint } from '../fixtures/powerHistory';

// DESIGN §7 / BUILDPLAN Phase 3 flagged Recharts at 358 px content width as
// a risk with an escape hatch to a hand-rolled ~20-line SVG bar chart. This
// component is that escape hatch. Reasons for going straight to it:
//   1. Only 7 bars — Recharts’s axis/tooltip machinery is overkill.
//   2. No hover in a screenshare-driven defense; the value labels sit above
//      each bar, which is what a real utility bill graph does anyway.
//   3. Fewer moving parts to explain if the panel asks about our stack.
// Recharts stays in dependencies for any future chart that needs it.

type PowerHistoryChartProps = {
  data: PowerHistoryPoint[];
  height?: number;
};

export function PowerHistoryChart({
  data,
  height = 180,
}: PowerHistoryChartProps) {
  // viewBox is width-flexible: bars are laid out at 7 columns, height fixed.
  // Rendering with `preserveAspectRatio` "none" would stretch bars horizontally;
  // we let the SVG scale uniformly so the bars stay pleasingly proportioned
  // no matter what width the phone gives us.
  const barWidth = 24;
  const gap = 12;
  const width = data.length * barWidth + (data.length - 1) * gap;
  const labelSpace = 24; // room for x-axis weekday labels
  const valueSpace = 18; // room for kWh values above each bar
  const plotHeight = height - labelSpace - valueSpace;

  const maxValue = Math.max(...data.map((d) => d.kWh), 1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full"
      style={{ height }}
      role="img"
      aria-label="Weekly charging power history"
    >
      {data.map((d, i) => {
        const x = i * (barWidth + gap);
        const barHeight = (d.kWh / maxValue) * plotHeight;
        const y = valueSpace + (plotHeight - barHeight);
        return (
          <g key={d.date}>
            {/* kWh value above the bar — omitted for zero-value days so the
                chart doesn’t read as noisy. */}
            {d.kWh > 0 && (
              <text
                x={x + barWidth / 2}
                y={y - 4}
                textAnchor="middle"
                fontSize={10}
                fontWeight={500}
                fill="#464646"
              >
                {d.kWh}
              </text>
            )}
            <rect
              x={x}
              y={y}
              width={barWidth}
              height={Math.max(barHeight, 2)}
              rx={4}
              // Zero-value days still get a thin baseline tick — DESIGN §5
              // "colour is never the only signal": a missing bar could read
              // as a chart error, a 2 px stub reads as "no charging that day".
              fill={d.kWh > 0 ? '#005D55' : '#B7B7B7'}
            />
            <text
              x={x + barWidth / 2}
              y={height - 6}
              textAnchor="middle"
              fontSize={11}
              fill="#58595B"
            >
              {d.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
