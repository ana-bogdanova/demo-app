// Sample enrolled homeowner used across every screen in Phase 2 and beyond.
// One EV + one EVSE keeps the demo tightly focused on the flagship arc
// (PRD §3): the RFP asks for equipment visibility and DR participation, not a
// fleet-management story. If we start needing "vehicle 2" everywhere, that's a
// signal we've drifted from the arc — go back and reread PRD §4.
export type SampleUser = {
  name: string;
  serviceAddress: string;
  ev: { make: string; model: string; year: number; nickname: string };
  evse: { manufacturer: string; model: string; nickname: string };
};

export const sampleUser: SampleUser = {
  name: 'Alex Chen',
  serviceAddress: '412 Bathurst St, Toronto, ON',
  ev: {
    make: 'Ford',
    model: 'Mustang Mach-E',
    year: 2024,
    nickname: 'Mach-E',
  },
  evse: {
    manufacturer: 'ChargePoint',
    model: 'Home Flex',
    nickname: 'Home charger',
  },
};
