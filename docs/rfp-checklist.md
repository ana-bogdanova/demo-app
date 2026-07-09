# RFP Checklist

_Pass/fail against every "Vendors shall" bullet in `docs/rfp/hydro-toronto-rfp.md`. Each item maps to a specific screen the panel can be walked to during the 2026-07-14 bid defense. This document is the pre-defense narration script — read it before the mock rehearsal (BUILDPLAN §Phase 4)._

> **Status:** Phase 4 draft. Update on Day 5 (2026-07-13) after dress rehearsal.
> **Last updated:** 2026-07-09
> **Source RFP:** `docs/rfp/hydro-toronto-rfp.md`
> **Live preview:** _TBD after next `wrangler deploy`._

Legend:
- ✅ **Shipped** — reachable in the current build.
- 🟡 **Partial** — visible surface exists; full behaviour is out of scope per PRD §5.
- ❌ **Not shipped** — explicit cut, with the reason.

---

## Customer Mobile App — headline bullets

| # | RFP bullet | Where in the app | Status |
|---|---|---|---|
| 1 | "Provide a branded iOS and Android app (native or equivalent) for customers with Canadian localization" | `Host` variant toggle → `PhoneFrame` iOS + Android + side-by-side. All copy en-CA (kWh, kilometre, enrolment). | ✅ |
| 2a | "Real-time and historical charging status and SOC" | Home dashboard — `SoCGauge` + `PowerHistoryChart`. | ✅ |
| 2b | "Visibility into connected EVs and EV charger" | Home dashboard — EV card (Mach-E) + EVSE card (ChargePoint Home Flex). | ✅ |
| 2c | "Latest activity" | Notifications inbox charging row + Home dashboard current power. | ✅ |
| 2d | "Power history" | Home dashboard — 7-day SVG bar chart under "Charging power history". | ✅ |
| 2e | "EV battery level" | Home dashboard `SoCGauge` (72%). | ✅ |
| 2f | "EVSE charge power and power-limit data" | Home dashboard "Current charge power" (6.4 kW) + auto-throttle badge during a live DR event. | ✅ |
| 3 | "Enable Demand Response participation, including automated control and manual opt-out" | Events → event detail → Opt out dialog; Settings → participation level `Automatic`. | ✅ |
| 4 | "Deliver pre-event notifications with opt-out links, notifications for DR events, incentives, and charging updates" | Notifications inbox (6 seeded items covering all three categories); slide-in `NotificationBanner` for behavioural events. | ✅ |
| 5 | "Provide DR participation visibility: in-progress events, future events, event history" | Events list — `Tab.Group` filter (In progress / Upcoming / Past). | ✅ |
| 6 | "Provide incentive visibility (earned, pending, history)" | Incentives ledger — `Tab.Group` (Earned / Pending / Paid) with drill to source event. | ✅ |
| 7 | "Support behavioural event participation (notify-only customers)" | `NotificationBanner` → `BehaviouralEventFlow` (Confirm / Decline). | ✅ |
| 8 | "Comply with AODA accessibility requirements" | DESIGN §5 a11y floor: focus rings on every interactive; real `<label>` on every input; Headless UI dialogs (focus trap + Esc); 44 px min touch targets; 8.5:1 contrast on brand teal. Full audit is post-bid. | 🟡 |
| 9 | "Provide FAQ tab about the program and mobile app" | FAQ screen — Headless UI `Disclosure`, 8 real Q&As. | ✅ |
| 10 | "Provide the ability to reach out to customer care through the app" | Support form — category + subject + message → confirmation with `TH-######` ticket ref. | ✅ |
| 11 | "Vendor shall log and provide details to Toronto Hydro support team" | Confirmation ticket ref simulates the log entry the ticketing backend would emit. Real backend out of scope for demo (PRD §5). | 🟡 |
| 12 | "Rate and provide program feedback (surveys)" | Feedback screen — 5-star rating + comment → thank-you. | ✅ |

---

## Onboarding & Identity — RFP labels "nice to have"

| # | RFP bullet | Status |
|---|---|---|
| 13 | Digital enrolment workflow via mobile app | ❌ **Not shipped** — Could-tier, cut per PRD §4 story 17. Verbal roadmap answer only. |
| 14 | Validate customer eligibility (VIN/OAuth, service address, T&C, error paths) | ❌ **Not shipped** — same as #13. |

---

## Charging & Control

| # | RFP bullet | Where in the app | Status |
|---|---|---|---|
| 15 | "SOC source and accuracy disclosure (OEM vs EVSE)" | Home dashboard EV card — "Source: OEM telematics — updated 3 min ago". Copy also names EVSE-estimate fallback. | ✅ |
| 16 | "Supported control actions (pause, resume, throttle if applicable)" | `CurtailmentFlow` action chooser (Pause / Defer / Off-peak shift) + auto-throttle badge on Home. | ✅ |
| 17 | "Duration selection and auto-resume behavior" | `CurtailmentFlow` `Listbox` durations (30 min – 3 h) + "Resume charging after 9 pm" copy on Off-peak shift. | ✅ |
| 18 | "DR opt-out and override behavior" | Event detail Opt out dialog; Settings withdraw consent. | ✅ |

---

## Notifications & Engagement

| # | RFP bullet | Where in the app | Status |
|---|---|---|---|
| 19 | "Notification types (DR, incentives, charging status)" | Notifications inbox — 3 category icons + `categoryLabel`. | ✅ |
| 20 | "Delivery reliability, retry logic, acknowledgement tracking" | Acknowledgement tracked via `notificationsRead` state (persisted). Delivery-reliability indicator explicitly cut (PRD §4 Won't #18); narrate as "server-side retry with dead-letter fallback" in defense. | 🟡 |
| 21 | "Manual participation workflows (behavioural events)" | `BehaviouralEventFlow` at `/events/:id/behavioural`. | ✅ |
| 22 | "Optional phone verification when enabled" | Settings — `Switch` toggle "SMS event reminders". | ✅ |

---

## Incentives & Reporting

| # | RFP bullet | Where in the app | Status |
|---|---|---|---|
| 23 | "Incentive ledger design (earned, pending, paid)" | Incentives — three `Tab.Group` buckets. | ✅ |
| 24 | "Participation history and transparency" | Events list Past tab + Incentives history with drill to source event. | ✅ |

---

## Curtailment using Only Customer Mobile App

| # | RFP bullet | Where in the app | Status |
|---|---|---|---|
| 25 | "Manually pause, resume, or defer EV charging through the mobile app" | `CurtailmentFlow` action chooser. | ✅ |
| 26 | "Confirm or decline curtailment requests" | `BehaviouralEventFlow` Confirm / Decline; auto-events Opt out. | ✅ |
| 27 | "Clear, time-bound curtailment requests with recommended actions (e.g., 'pause charging for 2 hours')" | `CurtailmentFlow` Listbox defaults to 2 hours; each event carries its own window label. | ✅ |
| 28 | "Transparency on duration, impact, and incentives" | `CurtailmentFlow` "Estimated incentive" preview + hint "Final amount is confirmed after the event closes and appears in your ledger." | ✅ |
| 29 | "Modify participation level, opt out, or withdraw consent" | Settings — `RadioGroup` Automatic / Behavioural / Off; per-event Opt out dialog; `WithdrawConsentDialog` with two-step ack. | ✅ |

---

## Rehearsal script — 4-minute walkthrough

Follow this order in the mock defense. If you're time-boxed to 2 minutes, do only 1–5.

1. **Home dashboard.** Land on `/`. Read out: enrolled homeowner, one EV + one EVSE, current SOC 72% (OEM source disclosed), current charge power, next DR event callout, $ pending. → Covers RFP bullets 2a–2f, 15.
2. **Live event → auto-throttle.** Tap the in-progress event callout. Show the auto-throttle badge on the equipment card back on Home. → Covers 3, 16.
3. **Take action → curtailment.** From `/events/evt-2026-07-11-auto` → Take action → Pause → 2 hours → Confirm. Show ledger pending appears. → Covers 17, 25, 27, 28.
4. **Behavioural event.** Tap the yellow banner (or navigate to `/events/evt-2026-07-10-behavioural/behavioural`). Confirm participation. → Covers 7, 21.
5. **Opt out.** From any upcoming event → Opt out → confirm dialog. → Covers 18, 26.
6. **Notifications inbox.** Tap Alerts tab. Show unread state, mark-all-read, drill into an incentive notification → Opens ledger. → Covers 4, 19, 20.
7. **Incentives ledger.** Show Earned/Pending/Paid tabs. Drill from a pending row → source event. → Covers 6, 23, 24.
8. **Settings.** Menu (gear) → Settings. Change participation level. Withdraw consent (with ack checkbox). → Covers 29, 22.
9. **FAQ + Support + Feedback.** Menu → FAQ, expand two questions. Menu → Contact support, submit a request → ticket ref. Menu → Feedback, 4-star rating → thank-you. → Covers 9, 10, 11, 12.
10. **iOS + Android.** Press `V` twice to reach side-by-side. → Covers 1.

---

## Fallback recording

If Wi-Fi or Zoom drops (PRD §7 risk #5), Ana plays a screen-recorded walkthrough of steps 1–5 above. **Video file location: _TBD._** Record on 2026-07-12 as part of the dress rehearsal.

---

## Change log

| Date | What | Why |
|---|---|---|
| 2026-07-09 | Initial checklist, Phase 4 draft | Every RFP bullet mapped to a route the panel can be walked to. Cuts explicit and reason-linked. |
