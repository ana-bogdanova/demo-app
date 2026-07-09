// Notifications inbox fixture — three categories per RFP §Notifications:
// DR events, incentives, charging status. Each notification links to a
// source screen (event, incentive, or dashboard) so the panel can see the
// "drill from inbox to context" flow the RFP asks for.
//
// Read-state lives in appState.notificationsRead — the fixture only carries
// the message. Fresh loads treat everything as unread.
import { events } from './events';

export type NotificationCategory = 'dr' | 'incentive' | 'charging';

// Where "Open source" navigates on the detail screen. Points at an existing
// route in src/router.tsx.
type NotificationLink =
  | { kind: 'event'; eventId: string }
  | { kind: 'incentives' }
  | { kind: 'home' };

export type NotificationItem = {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  timestampLabel: string; // human display; the RFP asks for "acknowledgement tracking" not real timestamps
  link: NotificationLink;
};

// Deterministic list ordered newest-first. The first entry references the
// live in-progress event so the inbox reads coherently against the events
// list on defense day.
export const notifications: NotificationItem[] = [
  {
    id: 'n-2026-07-09-live',
    category: 'dr',
    title: 'DR event in progress',
    body: 'A Peak Demand event is running from 4:00 – 7:00 pm today. Your equipment is participating automatically. Open the event to opt out or take action.',
    timestampLabel: 'Today, 4:02 pm',
    link: { kind: 'event', eventId: events[0].id },
  },
  {
    id: 'n-2026-07-09-behavioural-pre',
    category: 'dr',
    title: 'Please pause charging tomorrow',
    body: 'Toronto Hydro is calling a behavioural DR event from 4:00 – 6:00 pm tomorrow. Confirm participation to earn the incentive.',
    timestampLabel: 'Today, 11:20 am',
    link: { kind: 'event', eventId: 'evt-2026-07-10-behavioural' },
  },
  {
    id: 'n-2026-07-08-incentive',
    category: 'incentive',
    title: '$4.20 pending from July 5 event',
    body: 'You participated in the Peak Demand event on Sunday, July 5. The pending incentive appears in your ledger and moves to Paid on your next bill cycle.',
    timestampLabel: 'Yesterday',
    link: { kind: 'incentives' },
  },
  {
    id: 'n-2026-07-07-charging',
    category: 'charging',
    title: 'Charging complete',
    body: 'Your Mach-E finished charging at 82% SOC. Charge session added 34 kWh over 4 hours 12 minutes.',
    timestampLabel: 'Jul 7, 6:41 am',
    link: { kind: 'home' },
  },
  {
    id: 'n-2026-07-05-participation',
    category: 'dr',
    title: 'Thanks for participating',
    body: 'The July 5 Peak Demand event has closed. Your participation has been recorded and $4.20 will move to Paid on your next bill.',
    timestampLabel: 'Jul 5, 6:10 pm',
    link: { kind: 'event', eventId: 'evt-2026-07-05' },
  },
  {
    id: 'n-2026-07-02-declined',
    category: 'dr',
    title: 'Behavioural event declined',
    body: 'You declined the July 2 behavioural event. You will not receive an incentive for that event. Change participation level in Settings any time.',
    timestampLabel: 'Jul 2, 4:14 pm',
    link: { kind: 'event', eventId: 'evt-2026-07-02' },
  },
];
