// User-facing text lives here (CLAUDE.md convention). Phase 3 batches the
// Tier B/C copy for one Ana review pass (PRD §4 copy authoring plan).
// Canadian English throughout — enrolment, behaviour, colour, kilometre.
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
  home: {
    greetingLead: 'Welcome back,',
    equipmentSectionLabel: 'Connected equipment',
    evLabel: 'Vehicle',
    evseLabel: 'Home charger',
    socLabel: 'State of charge',
    // DESIGN §2 hero rubric — "in 3 seconds it must communicate: enrolled,
    // doing something, event imminent, earning". Copy below carries each beat.
    socSourceOEM: 'Source: OEM telematics — updated 3 min ago',
    socSourceEVSE: 'Source: EVSE estimate — updated 3 min ago',
    currentPowerLabel: 'Current charge power',
    currentPowerUnit: 'kW',
    autoThrottleBadge: 'Auto-throttled during DR event',
    autoThrottleHint:
      'Toronto Hydro is limiting charge power for the current event. You can opt out from the event screen.',
    nextEventHeading: 'Next DR event',
    nextEventInProgress: 'DR event in progress',
    nextEventNone: 'No upcoming events. We’ll notify you when one is called.',
    nextEventCta: 'Open event',
    weeklySectionLabel: 'This week',
    weeklyTotalLabel: 'Delivered',
    weeklyTotalUnit: 'kWh',
    incentiveSummaryPrefix: 'Pending this month',
    incentiveSummaryCta: 'See ledger',
  },
  notifications: {
    inboxLead: 'All Demand Response, incentive, and charging alerts.',
    unreadDotLabel: 'Unread',
    markAllRead: 'Mark all as read',
    empty: 'You’re all caught up.',
    categoryLabel: {
      dr: 'DR event',
      incentive: 'Incentive',
      charging: 'Charging',
    },
    detailBackToInbox: 'Back to alerts',
    openSource: {
      event: 'Open event',
      incentives: 'Open ledger',
      home: 'Open dashboard',
    },
  },
  incentives: {
    lead: 'Earned credits pay out on your next Toronto Hydro bill.',
    tabs: {
      earned: 'Earned',
      pending: 'Pending',
      paid: 'Paid',
    },
    tabTotalPrefix: 'Total',
    empty: {
      earned: 'No earned incentives yet. Participate in an event to earn.',
      pending:
        'No pending incentives. Take action on an active event to add one.',
      paid: 'No paid incentives yet. Earned credits appear here after your next bill.',
    },
    rowActionLabel: {
      pause: 'Paused charging',
      defer: 'Deferred charging',
      'off-peak-shift': 'Shifted to off-peak',
      automatic: 'Automatic dispatch',
      behavioural: 'Behavioural participation',
    },
    rowDurationSuffix: 'min',
    rowOpenEvent: 'Open source event',
    paidOnPrefix: 'Paid on',
  },
  support: {
    lead: 'Reach Toronto Hydro customer care. We log every request and reply within 2 business days.',
    categoryLabel: 'What can we help with?',
    categories: {
      billing: 'Billing or incentive payout',
      enrolment: 'Program enrolment',
      equipment: 'EV or charger equipment',
      other: 'Something else',
    },
    subjectLabel: 'Subject',
    subjectPlaceholder: 'A short summary',
    messageLabel: 'Message',
    messagePlaceholder: 'Add any detail that helps us route your request.',
    submit: 'Submit request',
    validationRequired: 'Please fill in every field before submitting.',
    confirmedTitle: 'Request received',
    confirmedBody:
      'Thanks — a Toronto Hydro customer care agent will be in touch within 2 business days.',
    confirmedTicketPrefix: 'Reference',
    confirmedNewRequest: 'Send another request',
  },
  feedback: {
    lead: 'Your feedback shapes the program. It takes about a minute.',
    ratingLabel: 'How would you rate the program overall?',
    ratingHint: '1 = poor, 5 = excellent',
    ratingStarLabel: (n: number) => `${n} star${n === 1 ? '' : 's'}`,
    commentLabel: 'Anything you’d like to add?',
    commentPlaceholder: 'Optional — one or two sentences is plenty.',
    submit: 'Submit feedback',
    validationRequired: 'Please pick a rating before submitting.',
    thankTitle: 'Thanks for the feedback',
    thankBody:
      'Your response is on its way to the Toronto Hydro program team.',
    thankNewFeedback: 'Send more feedback',
  },
  faq: {
    lead: 'Answers to the questions Toronto Hydro customers ask most often.',
    items: [
      {
        q: 'What is the Demand Response program?',
        a: 'Toronto Hydro’s Demand Response (DR) program helps balance the grid by asking participating homes to reduce EV charging during short peak-demand windows. In exchange, you earn a bill credit for each event you participate in.',
      },
      {
        q: 'How are incentives calculated?',
        a: 'Each event has a headline incentive amount. If you participate through automatic dispatch, you earn the full amount. If you take manual action, the incentive scales with how long you pause, defer, or shift charging during the event window.',
      },
      {
        q: 'What’s the difference between Automatic and Behavioural participation?',
        a: 'Automatic lets Toronto Hydro dispatch your equipment directly during events. Behavioural (notify-only) sends you a notification and you decide whether to participate manually. You can switch levels any time from Settings.',
      },
      {
        q: 'Can I opt out of an event?',
        a: 'Yes. Open the event in the Events tab and tap “Opt out of this event”. You stay enrolled in the program — you just won’t participate in that specific event.',
      },
      {
        q: 'When are incentives paid?',
        a: 'Earned incentives move to Paid on your next Toronto Hydro bill and appear as a line-item credit.',
      },
      {
        q: 'Where does the State of Charge reading come from?',
        a: 'When your EV is connected through OEM telematics, we display the reading directly from your vehicle. If only your EVSE is connected, we estimate SOC from power delivered. The dashboard labels which source is in use.',
      },
      {
        q: 'What if I don’t want to participate anymore?',
        a: 'Change your participation level to Off in Settings, or withdraw consent to leave the program. Contact customer care through this app to re-enrol at any time.',
      },
      {
        q: 'How does Toronto Hydro send event notifications?',
        a: 'Notifications appear in the Alerts tab of this app. Optional SMS reminders can be enabled in Settings after verifying your phone number.',
      },
    ] as ReadonlyArray<{ q: string; a: string }>,
  },
  powerHistory: {
    heading: 'Charging power history',
    subheading: 'kWh delivered per day this week',
    weeklyTotalPrefix: 'Weekly total',
    weeklyTotalUnit: 'kWh',
  },
  // Placeholder body kept for future screens that haven’t landed yet.
  placeholderBody: 'Content lands in a later phase.',
} as const;
