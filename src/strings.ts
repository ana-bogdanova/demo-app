// User-facing text lives here (CLAUDE.md convention). Phase 2 adds Tier A copy
// for events, curtailment, behavioural, opt-out, and Settings — Ana reviews
// Tier B/C copy in one batch mid-Phase-3 (PRD §4 copy authoring plan).
// Canadian English spelling — enrolment, behaviour, colour — per PRD §2.
export const strings = {
  screens: {
    home: 'Home',
    events: 'DR events',
    eventDetail: 'Event',
    curtailment: 'Take action',
    behavioural: 'Behavioural event',
    incentives: 'Incentives',
    notifications: 'Notifications',
    notificationDetail: 'Notification',
    menu: 'Menu',
    settings: 'Settings',
    faq: 'FAQ',
    support: 'Contact support',
    feedback: 'Feedback',
  },
  tabs: {
    home: 'Home',
    events: 'Events',
    incentives: 'Incentives',
    notifications: 'Alerts',
  },
  menu: {
    settings: 'Settings',
    faq: 'FAQ',
    support: 'Contact customer care',
    feedback: 'Program feedback',
  },
  events: {
    filters: {
      inProgress: 'In progress',
      upcoming: 'Upcoming',
      past: 'Past',
    },
    empty: 'No events in this list.',
    optOut: 'Opt out of this event',
    takeAction: 'Take action',
    respond: 'Respond',
    windowLabel: 'Window',
    reasonLabel: 'Reason',
    incentiveLabel: 'Incentive',
    kindLabel: 'Type',
    kind: {
      automatic: 'Automatic (Toronto Hydro dispatched)',
      behavioural: 'Behavioural (notify-only)',
    },
    // Pill labels — every colour is paired with a text label per DESIGN §5
    // "colour is never the only signal".
    status: {
      enrolled: 'Enrolled',
      notified: 'Notified',
      inProgress: 'In progress',
      optedOut: 'Opted out',
      participated: 'Participated',
      declined: 'Declined',
      actionTaken: 'Action taken',
      past: 'Past',
    },
  },
  optOut: {
    dialogTitle: 'Opt out of this event?',
    dialogBody:
      'You won’t earn an incentive for this event and your equipment won’t be curtailed. You stay enrolled in the program.',
    cancel: 'Keep me in',
    confirm: 'Opt out',
    confirmed: 'You’re opted out of this event.',
  },
  curtailment: {
    heading: 'Choose an action',
    hint: 'Recommended action based on the event window. All options are voluntary.',
    actions: {
      pause: 'Pause charging',
      defer: 'Defer charging',
      'off-peak-shift': 'Shift to off-peak',
    },
    actionHint: {
      pause: 'Stop charging for the selected duration.',
      defer: 'Delay the start of the next charging session.',
      'off-peak-shift': 'Resume charging after 9:00 pm.',
    },
    durationLabel: 'Duration',
    durations: {
      30: '30 minutes',
      60: '1 hour',
      90: '1.5 hours',
      120: '2 hours',
      180: '3 hours',
    },
    incentivePreviewLabel: 'Estimated incentive',
    incentivePreviewHint:
      'Final amount is confirmed after the event closes and appears in your ledger.',
    confirm: 'Confirm action',
    successTitle: 'Action confirmed',
    successBody:
      'Your pending incentive is in the ledger. You can change or cancel until the event window ends.',
    backToEvent: 'Back to event',
  },
  behavioural: {
    heading: 'Behavioural DR event',
    bannerTitle: 'Please pause charging',
    bannerAction: 'Tap to respond',
    body: 'Toronto Hydro is calling a behavioural event. Confirm participation to receive the incentive; decline if you cannot pause charging.',
    confirm: 'Confirm participation',
    decline: 'Decline',
    confirmedTitle: 'Thanks — participation confirmed.',
    confirmedBody:
      'We’ll credit the incentive after the event window closes.',
    declinedTitle: 'No problem — decline recorded.',
    declinedBody: 'You will not receive an incentive for this event.',
    resetForDemo: 'Reset behavioural event demo',
  },
  settings: {
    participationHeading: 'Participation level',
    participationHint:
      'Choose how Toronto Hydro can dispatch your EV or charger during DR events. You can change this at any time.',
    levels: {
      automatic: {
        label: 'Automatic',
        description:
          'Toronto Hydro dispatches your equipment directly during events. You still receive notifications and can opt out.',
      },
      behavioural: {
        label: 'Behavioural (notify-only)',
        description:
          'You receive a notification and choose whether to participate. Equipment is never controlled remotely.',
      },
      off: {
        label: 'Off',
        description:
          'You will not receive DR events or earn incentives. Your enrolment stays on file.',
      },
    },
    phoneHeading: 'Phone verification',
    phoneHint:
      'Optional. Toronto Hydro can send SMS reminders before high-incentive events.',
    phoneToggleLabel: 'SMS event reminders',
    withdrawHeading: 'Withdraw consent',
    withdrawHint:
      'Withdrawing consent unenrols you from the program and stops all events, incentives, and notifications.',
    withdraw: 'Withdraw consent',
    withdrawn: 'Consent withdrawn. Contact support to re-enrol.',
    restoreConsent: 'Restore consent',
    dialog: {
      title: 'Withdraw program consent?',
      body: 'This will stop all Demand Response events, incentives, and program notifications. You can re-enrol through customer support.',
      cancel: 'Cancel',
      confirm: 'Yes, withdraw consent',
    },
  },
  // Placeholder body kept for Phase 3 screens that haven’t landed yet.
  placeholderBody: 'Content lands in a later phase.',
} as const;
