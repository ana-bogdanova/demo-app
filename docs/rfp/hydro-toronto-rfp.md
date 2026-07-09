# Customer Mobile App

The EVLM solution must provide a Toronto Hydro branded iOS and Android mobile
application that enables customer onboarding, visibility into EV charging and State of
Charge (SOC), participation in smart charging and Demand Response (DR), incentive
tracking, and transparent communication between Toronto Hydro program administrators
and customer. The mobile app is the primary customer engagement interface and must
support privacy, accessibility, and reliability at utility scale.

Vendors shall:

- • Provide a branded iOS and Android app (native or equivalent) for customers with Canadian localization.(metric system and words) 
- The App provides visibility into connected EVs and EV chargers, including 
1) Display real-time and historical charging status and SOC
2) Provide visibility into connected EVs and EV charger
3) latest activity
4) power history
5) EV battery level
6) EVSE charge power and power-limit data.

- • Enable Demand Response participation, including automated control and manual opt-out
- • Deliver pre-event notifications with opt-out links, notifications for Demand Response events, incentives, and charging updates 
- Provide Demand Response  participation visibility: show in-progress events, future events, event history 
- • Provide incentive visibility (earned, pending, history)
- • Support behavioral event participation (notify-only customers)
- • Comply with AODA accessibility requirements
- • Provide FAQ tab about the program and mobile app.
- • Provide customers the ability to reach out to vendor customer care through the app.
- Vendor shall log and provide details to Toronto Hydro support team.
- • Customer shall be able to rate and provide program feedback through the app (surveys).

Key Items Vendors Must Include
 Vendors must explicitly include the following in their Proposal:
## Onboarding & Identity - nice to have 
- Provide a digital enrolment workflow via mobile app 
- Validate customer eligibility, including:
  - EV (VIN capture or suggest to login through oauth) and/or EVSE compatibility
  -  Service address and utility account verification
  - Customer terms and condition digital sign off via mobile app
  - Error handling and recovery paths


## Charging & Control

- • SOC source and accuracy disclosure (OEM vs EVSE)
- • Supported control actions (pause, resume, throttle if applicable)
-  Duration selection and auto-resume behavior
- • DR opt-out and override behavior

## Notifications & Engagement
- • Notification types (DR, incentives, charging status)
- • Delivery reliability, retry logic, and acknowledgement tracking
- • Manual participation workflows - meaning they can participate in the behavioral events
- - Optional phone verification when enabled.

## Incentives & Reporting

- • Incentive ledger design (earned, pending, paid)
- • Participation history and transparency



## Curtailment using Only Customer Mobile App

The EVLM solution must support manual curtailment through the customer mobile
application, enabling customers to voluntarily reduce, pause, or shift EV charging in
response to notifications or grid conditions when automated control is unavailable, declined,
or not applicable. Manual curtailment is a key participation pathway for customers without
networked EVSE or EV telematics and for customers who prefer opt-in, customer-initiated
control.

Vendors shall:

- • Enable customers to manually pause, resume, or defer EV charging through the mobile app. Supported actions (pause, delay, off-peak shift). Allow customers to confirm or decline curtailment requests.
- • Provide clear, time-bound curtailment requests with recommended actions (e.g.,
- “pause charging for 2 hours etc.”)
- • Ensure transparency and customer clarity on duration, impact, and incentives
- • Allow customers to modify participation level, opt out, or withdraw consent






