// One-week power-history sample for the dashboard chart (RFP §Charging &
// Control: "power history"). Numbers are in kWh delivered per day at the EVSE
// — nothing exotic; the chart just needs to look like a plausible residential
// week. Deliberately not randomised so the panel sees the same shape twice.
//
// The chart-at-358px risk (DESIGN §7) is why we bucket by day, not hour: a
// 7-bar chart reads at phone width; a 168-hour chart doesn't.

export type PowerHistoryPoint = {
  date: string; // ISO date, no time
  label: string; // 3-letter weekday for the axis
  kWh: number;
};

// Anchored to the week ending 2026-07-08 so the chart aligns with the DR
// events fixture. Tuesday/Thursday spikes match a common "charge every other
// day" pattern.
export const powerHistoryWeek: PowerHistoryPoint[] = [
  { date: '2026-07-02', label: 'Thu', kWh: 34 },
  { date: '2026-07-03', label: 'Fri', kWh: 8 },
  { date: '2026-07-04', label: 'Sat', kWh: 0 },
  { date: '2026-07-05', label: 'Sun', kWh: 21 },
  { date: '2026-07-06', label: 'Mon', kWh: 32 },
  { date: '2026-07-07', label: 'Tue', kWh: 12 },
  { date: '2026-07-08', label: 'Wed', kWh: 28 },
];

export const powerHistoryTotalKWh = powerHistoryWeek.reduce(
  (sum, p) => sum + p.kWh,
  0,
);
