# Product Requirements Document (PRD)

> **Status:** Locked on scope — §4 (user stories) and §5 (out of scope) confirmed by manager 2026-07-09. Ready for design brief.
> **Last updated:** 2026-07-09
> **Author:** Ana Bogdanova
> **Stakeholder:** Our bid team (internal); Toronto Hydro evaluation panel (external audience)

---

## 1. The problem

Toronto Hydro, a Canadian electric utility, has issued an RFP that requires each bidder to walk the evaluation panel through a working mobile-app prototype during an online bid defense on **2026-07-14**. Internal team review of a first mockup is targeted for **today, 2026-07-09**; the working demo must be delivered by **2026-07-13** (one buffer day before the defense). The RFP includes a strict must-have feature list; extra features are allowed on top.

Toronto Hydro is doing this specifically to filter out bidders who promise a mobile app on a roadmap without proof they can build it. The prototype must therefore feel like a real app when walked through — screens navigate, buttons respond, state changes appear plausible — even though no real APIs are wired in.

Our own team does not currently have a prototyping tool anyone is fluent in, and does not have design bandwidth to hand-craft screens in the time available. Without a credible interactive prototype at the defense, we lose the bid.

Two "users" to keep separate throughout this PRD:
- **The audience of the artifact** — the Toronto Hydro evaluation panel watching the demo.
- **The simulated end-user** — the Toronto Hydro customer / staff the app pretends to serve (to be pinned down in Section 2, driven by the RFP).

**Scope lock:** This PRD covers **only** the Toronto Hydro demo prototype. A reusable prototyping capability for the team is explicitly **not** a goal; it's at best a happy accident of tech choice.

---

## 2. The user

### The audience of the artifact (who watches the demo)
The Toronto Hydro RFP evaluation panel, joining an online bid defense session. They will watch us drive a screenshare walkthrough of the prototype. They are evaluating whether we understand the domain (residential demand response, EV load management) and whether we can actually build the app — not judging pixel-level polish.

### The simulated end-user (who the app pretends to serve)
A **residential homeowner in Toronto Hydro's service area** who participates in the utility's demand response program. Same user, but able to participate in either or both of two modes:

1. **Equipment-based participation** — enrols their **EV and/or EVSE** (electric vehicle supply equipment, i.e. home charger) so Toronto Hydro can dispatch load-control signals during grid stress events. In the demo this enrolment flow is real UI; EV/EVSE integration is faked with dummy data.
2. **Behavioural participation** — receives event notifications like *"Please pause charging 4–6 pm"* and manually complies. The prototype simulates receiving the notification and confirming participation.

- **Technical comfort:** Owns/leases an EV → reasonably app-comfortable; expects a competent mobile experience.
- **Device:** Phone (iOS/Android) primarily. For the online defense we can render as a phone-sized web view (device frame on desktop) so evaluators see it in a "phone" context without any install step.

### Global constraints (apply everywhere in the UI)
- **Metric units only** — kWh, kW, km, °C.
- **Canadian English spelling** — enrolment, behaviour, kilometre, colour, centre, etc.
- Copy tone: utility-professional, plain-language, bilingual-ready is out of scope for v1 (see §5).

---

## 3. What success looks like

- **Must-have outcome:** During the 2026-07-14 bid defense we walk the Toronto Hydro evaluation panel end-to-end through the EVLM Customer Mobile App prototype — every "Vendors shall" bullet in `docs/rfp/hydro-toronto-rfp.md` is demonstrably visible in the UI — without the walkthrough breaking, requiring backend calls, or forcing us to say "this part isn't built yet."
- **The flagship experience** (the part that *must* be interactive and convincing, per stakeholder): the connected-devices → device-data → DR events → incentives arc. If the panel remembers only one thing, it should be watching us drive an EV/EVSE through a DR event and see the incentive land in the ledger.
- **Nice-to-have outcome:** Panel comments in the debrief that the prototype "looks like a real app" and specifically references the DR event flow and incentive ledger as convincing.
- **Success signal we can measure:** All must-have RFP bullets ticked in a pre-defense checklist, all screens reachable via at least two navigation paths, no dead ends.
- **Not a goal:** No production readiness. No real APIs. No App Store submission. No user telemetry. No i18n beyond en-CA.

---

## 4. Core user stories

Strawman drawn directly from `docs/rfp/hydro-toronto-rfp.md`. Every Must item ties to a "Vendors shall" bullet in the RFP; every Won't is deliberate. Argue with the ranking before we build.

### Must — demo will fail without these

1. **[Must]** As an enrolled homeowner, I want to open the app to a **dashboard showing my connected EV and EVSE**, latest activity, current SOC, and current charge power, so I can see my equipment at a glance. *(RFP: "visibility into connected EVs and EV chargers")*
2. **[Must]** As an enrolled homeowner, I want to view **historical charging status and power history charts** for my EV/EVSE, so I can understand my usage. *(RFP: "real-time and historical charging status and SOC", "power history")*
3. **[Must]** As an enrolled homeowner, I want to see a list of **DR events — in-progress, upcoming, and past** — and open any event for details. *(RFP: "in-progress events, future events, event history")*
4. **[Must]** As an enrolled homeowner, I want a **pre-event notification** with a one-tap **opt-out link** for upcoming DR events, so I control my participation. *(RFP: "pre-event notifications with opt-out links")*
5. **[Must]** As an enrolled homeowner, I want to **manually pause / resume / defer / off-peak-shift** my EV charging from the app, with a **time-bound recommended action** (e.g. "pause for 2 hours") and clear disclosure of duration, impact, and incentive. *(RFP: entire "Curtailment using Only Customer Mobile App" section)*
6. **[Must]** As a **behavioural (notify-only) participant**, I want to receive a "please pause charging 4–6 pm" notification and **confirm or decline** it in the app, so I can participate without networked equipment. *(RFP: "behavioral event participation (notify-only customers)", "Manual participation workflows")*
7. **[Must]** As an enrolled homeowner, I want an **incentive ledger** showing earned / pending / paid amounts and per-event participation history, so I can trust the program. *(RFP: "Incentive ledger design (earned, pending, paid)")*
8. **[Must]** As an enrolled homeowner, I want to **change my participation level, opt out of an event, or withdraw consent** from Settings, so I stay in control. *(RFP: "modify participation level, opt out, or withdraw consent")*
9. **[Must]** As an enrolled homeowner, I want an **in-app FAQ** explaining the program and app. *(RFP: "Provide FAQ tab about the program and mobile app")*
10. **[Must]** As an enrolled homeowner, I want to **contact customer care** through the app and see confirmation my request was logged. *(RFP: "reach out to vendor customer care through the app… log and provide details")*
11. **[Must]** As an enrolled homeowner, I want to **rate the program and submit feedback** via an in-app survey. *(RFP: "rate and provide program feedback")*
12. **[Must]** As an enrolled homeowner, I want a **notifications inbox** showing DR, incentive, and charging-status notifications with read/acknowledged state. *(RFP: "Notification types (DR, incentives, charging status)", "acknowledgement tracking")*
13. **[Must]** As an enrolled homeowner, I want the app to **disclose the SOC source (OEM telematics vs EVSE)** on the equipment screen, so I know how accurate the reading is. *(RFP: "SOC source and accuracy disclosure")*

### Should — clearly asked for, cut only under time pressure

14. **[Should]** As an enrolled homeowner, I want the app to be **AODA accessible** (colour contrast, focus rings, screen-reader labels, target sizes). *(RFP: mandatory in spirit; treated as Should for the *demo* because full audit is out of scope — see §5.)*
15. **[Should]** As an enrolled homeowner, I want **automated throttle / auto-resume** behaviour on my EVSE during DR events (visible in the UI even if fake). *(RFP: "throttle if applicable", "auto-resume behavior")*
16. **[Should]** As an enrolled homeowner, I want **optional phone-number verification** in Settings. *(RFP: "Optional phone verification when enabled" — RFP itself marks optional.)*

### Could — nice if there's time

17. **[Could]** As a new customer, I want a **digital enrolment flow** (VIN capture / OAuth, service address, T&C sign-off, error recovery). *(RFP itself labels this "nice to have" and permits "via web or mobile app"; downloading an app just to submit a form you might get rejected on is a weak UX. Default = cut for demo, keep in verbal roadmap answer.)*

### Won't — v1 explicitly
18. **[Won't]** As an enrolled homeowner, I want a **"notification delivery reliability" indicator** (retry status, ack state) surfaced somewhere. *(RFP mentions retry logic; can be shown as a small metadata line on notifications rather than a full screen.)*
19. **[Won't]** Real EV telematics or EVSE integration. All device data is dummy.
20. **[Won't]** Real push notifications through APNs/FCM. In-app simulated banners only.
21. **[Won't]** Real customer-care ticketing backend. Form + confirmation screen only.
22. **[Won't]** Real survey backend. Form + thank-you screen only.
23. **[Won't]** Bilingual (fr-CA). en-CA only for demo.
24. **[Won't]** Native iOS/Android builds. Web app in a phone-shaped frame for screenshare (see §6).
25. **[Won't]** Payment / bank-account entry for incentive payouts. Ledger view only.
26. **[Won't]** Authentication / login. Prototype starts in an already-logged-in state.

_MoSCoW rule: if we later promote something out of Won't, something in Must has to move down. No net-adds under 4 days._

### Interaction levels (second dimension — how much we actually build)

Instead of cutting Must-have features to fit 4 days, we tier them by **how interactive** they are in the demo. Every Must-have screen still exists and is reachable in navigation; it just does more or less when the panel taps on it. The rule of thumb: **the flagship arc (§3) is fully interactive; supporting flows are semi-interactive; disclosures and content are static.**

**A — Fully interactive.** Multiple screens; taps change visible state; back/forward works; feels like a real app.
- #3 DR events list + event detail
- #4 Pre-event notification → opt-out
- #5 Manual curtailment (pause / resume / defer / off-peak shift) with duration picker + incentive preview
- #6 Behavioural event notification → confirm / decline
- #8 Settings: change participation level, opt out of a live event, withdraw consent

**B — Semi-interactive.** Screens navigate; one primary interaction (submit, mark read, switch tab); the rest is display.
- #7 Incentive ledger — earned / pending / paid tabs, drill down to source event
- #10 Contact customer care — form submits to a confirmation screen
- #11 Feedback / survey — form submits to a thank-you screen
- #12 Notifications inbox — list navigates to detail; mark-as-read works

**C — Static display.** Rendered content only. Panel sees it, we narrate it, no state changes required.
- #1 Dashboard hero cards (SOC %, current charge power in kW, latest activity) — fixed sample values
- #2 Historical charging status + power history — pre-rendered chart with a sample week
- #9 FAQ — static markdown page, real copy
- #13 SOC source disclosure — one line of copy on the equipment screen ("Source: OEM telematics — updated 3 min ago")
- #15 Automated throttle / auto-resume — visible badge/state on the equipment screen during a DR event

**Rules of the tiering:**
- No Must item is allowed to be *invisible*. Even Tier C items must be present, real-looking, and named on-screen.
- Tier C copy is not lorem ipsum. It's real utility-domain text so the panel can read it and it makes sense.
- If we run out of time, we downgrade a Tier A item to Tier B or B to C before we cut a screen entirely.

**Copy authoring plan:** All Tier B/C copy (FAQ text, SOC-source disclosure, incentive numbers, notification wording, sample event language, support-form confirmations, survey questions) is drafted by Claude against `docs/rfp/hydro-toronto-rfp.md` and public Toronto Hydro material, then reviewed by Ana before it lands in the app. Owner-of-record for copy: Ana.

---

## 5. Out of scope

Consolidated from §4 "Won't" list plus a few strategic cuts. If mid-week someone asks "can we just add X?" — X is on this list, X is out.

**Product surface out of scope for v1 demo:**
- Digital enrolment flow (VIN capture, service address verification, T&C sign-off, error recovery). RFP labels nice-to-have; verbal roadmap answer only.
- Bilingual UI (fr-CA). en-CA only.
- Native iOS or Android builds. Web app in a phone frame only.
- Payment / bank-account entry for incentive payouts. Ledger view only, no cash-out flow.
- Authentication and login screens. Boot-in already-enrolled.
- Real push notifications via APNs / FCM. In-app simulated banners only.
- Full AODA accessibility audit. We apply accessible defaults (contrast, focus rings, labels) but do not run a formal audit — that lives in the actual delivery post-bid.

**Technical surface out of scope:**
- Real EV telematics / EVSE integration. All device data is hard-coded JSON fixtures.
- Real customer-care ticketing backend. Contact form → confirmation screen only; no ticket persistence.
- Real survey / feedback backend. Form → thank-you screen only.
- Any database (D1), key-value store (KV), or object storage (R2).
- Analytics / telemetry / user tracking.
- Multi-user / multi-account support. One sample user.
- Full unit-test coverage. Smoke tests on Tier A flows only (see §6).
- CI/CD beyond `wrangler deploy` on merge to main. No GitHub Actions matrix, no preview environments per PR.

**Explicitly-considered-and-rejected temptations:**
- "Let's also demo the utility-side admin dashboard" — no. RFP asks for the customer mobile app, nothing else.
- "Let's use a real AI-generated tip: 'you saved 12 kWh this week'" — no. Static sample text is faster and cannot hallucinate.
- "Let's set up the copy in a CMS so we can iterate" — no. Copy lives in `src/strings.ts` as per CLAUDE.md convention.

---

## 6. Technical shape

- **Type of app:** Client-side **React single-page app** rendered inside a **CSS phone-frame overlay** (iPhone + Pixel shells drawable side-by-side for the "iOS and Android" defense moment). Full-screen browser at iPhone-15-Pro dimensions during the defense.
- **Storage:** None (no backend persistence). Demo state lives in React + `localStorage` so that "mark notification read", "opt out of event", and settings toggles persist across a mid-demo page refresh.
- **Authentication:** None. Prototype boots into an **already-enrolled** state with a hard-coded sample user (name, Toronto service address, one EV, one EVSE).
- **External services:** None. All device data, DR events, incentives, and notifications load from JSON fixtures in `src/fixtures/`.
- **Who pays for hosting:** Cloudflare Workers free tier — well under 100k requests/day. Zero recurring cost for the demo.

### Proposed Cloudflare stack

Verified against `developers.cloudflare.com/llms.txt` (index) and `/workers/static-assets/` on 2026-07-09.

| Need | CF Product | Why |
|---|---|---|
| Hosting the web UI | **Workers with Static Assets** | One deploy unit for React build + any optional mock endpoints; unified `wrangler.toml`; single `wrangler deploy`. Cloudflare's current recommended model for new projects. |
| Optional mock API for verisimilitude | **Workers + Hono** | If we want a fake `GET /api/events` etc. to imply a real backend during the walkthrough. Purely cosmetic — the same JSON could be imported directly into React. Decide day 1. |
| Structured data | *(not needed)* | Demo state is in-memory + localStorage. No D1. |
| File storage | *(not needed)* | All images are bundled with the app. No R2. |
| Key-value / session | *(not needed)* | No KV. |
| AI features | *(not needed)* | No Workers AI in v1. |

### Client stack (per `CLAUDE.md` defaults)

- **React 18 + TypeScript** + **Vite** dev server — cheap to spin up; hot-reload; produces a static build Workers Static Assets serves as-is.
- **Tailwind CSS + Headless UI** — utility-first matches the utility-professional copy tone from §2; Headless UI provides accessible dialogs for opt-out / withdraw-consent modals (helps toward Should item #14, AODA-ish).
- **Recharts** — for the power-history chart in Tier C item #2. ~40kB gzipped, acceptable for a demo.
- **Phone-frame overlay** — hand-rolled CSS iPhone and Pixel shells; toggleable to render either alone or side-by-side.
- **Framer Motion** *(new dependency — asking before adding per CLAUDE.md rules)* — for page transitions that sell "this looks like a real app." Optional; skip if you'd rather not add a dep.

### Testing scope in a 4-day sprint

- Vitest (per CLAUDE.md) with `@cloudflare/vitest-pool-workers` if we add the Hono Worker.
- **Smoke tests only** — one test per Tier A flow that clicks the primary path end-to-end. No unit tests for presentational components. Explicitly a departure from CLAUDE.md's TDD-by-default rule, justified by the 4-day deadline. Full test coverage is out of scope for v1.

### Deployment cadence

- Every merge to `main` runs `wrangler deploy` (Workers with Static Assets).
- Feature branches get preview URLs for the internal team review scheduled for **today, 2026-07-09**.

### Alternatives considered and rejected

- **Cloudflare Pages** — works fine, mature, well-supported. Rejected only because we may want a Hono endpoint for the mock API and Workers Static Assets keeps one deploy unit. If we drop the mock API idea, Pages is an equally defensible choice.
- **Native iOS (Xcode / SwiftUI)** — see chat discussion 2026-07-09. iOS-only, requires Swift knowledge, can't share a preview URL with the team, and the RFP asks for both iOS and Android.
- **React Native / Flutter** — reasonable, but adds a new runtime to learn and gains us little on a Zoom screenshare vs. a phone-framed web app.
- **Figma prototype** — no design bandwidth on the team; also the RFP explicitly wants the panel to see interactions, and Figma's interaction model is limited.

---

## 7. Risks and unknowns

Strawman — add your own; challenge mine.

### Biggest risk
**A hard, immovable external deadline with a one-person critical path.** The 2026-07-14 defense is fixed. If Ana is out for a day (illness, meeting, family), the buffer disappears fast. **Mitigation:** land the Day 1 skeleton with team-shareable preview URL early enough today that at least one teammate is running it and could pick up if needed.

### Other risks, ranked

1. **RFP interpretation gaps.** Several RFP bullets are vague:
   - *"acknowledgement tracking"* — is that a per-notification "seen" state, or a per-DR-event participation ack?
   - *"delivery reliability, retry logic"* — the RFP asks vendors to describe it; we'll show a metadata line, but the panel may expect more.
   - *"SOC source and accuracy disclosure"* — one-line disclosure is our read; panel may expect a whole disclosure screen.
   *Mitigation:* draft Ana's talking points for each ambiguous bullet before Day 4 dress rehearsal so the walkthrough narrates the interpretation confidently.

2. ~~**Toronto Hydro branding assets.**~~ **Resolved 2026-07-09** — Ana confirmed we may use Toronto Hydro's real logo and brand palette for the demo, on the basis that this is a bid response shown only to Toronto Hydro and is not published, listed, or distributed. Real palette (#005D55 / #EFB02D / #5AAFE3) and logo captured in `docs/DESIGN.md` §1 and `docs/design-references/`.

3. **Copy review bandwidth.** Ana has to approve a lot of utility-domain text (FAQ, notifications, event copy, incentive language) alongside PM + build oversight. If copy review lags a day, Tier C screens ship with unreviewed copy. *Mitigation:* Claude drafts in one batch mid-Day 2 so Ana reviews once, not five times.

4. **Team-review meeting today surfaces net-new requirements.** Someone will want to add something. *Mitigation:* the "no net-adds under 4 days" rule in §4 exists specifically for this; when it happens, refer to that rule.

5. **Live demo failure modes.** A tab crash, a Wi-Fi drop, or a Zoom screenshare glitch during the defense. *Mitigation:* a fallback screen-recorded walkthrough of the flagship arc, ready to play if the live version misbehaves.

### Things we're assuming but haven't verified
- The bid defense is a Zoom-style screenshare, not a "here's a device, show us" session. *Verify:* re-read RFP defense-format language.
- The panel will not ask us to click *outside* the flagship arc. *Verify:* impossible — we prepare for arbitrary clicks by making every Must screen reachable and non-broken.
- Toronto Hydro's brand palette can be approximated safely without a formal asset handoff. *Verify:* check with legal/BD lead before Day 4.
- The Day 5 buffer is real and won't be swallowed by "just one more thing." *Verify:* Ana commits to a change-freeze at EOD 2026-07-12.

---

## 8. Milestones

Not weeks — days. This is a 5-day sprint including buffer.

| Date | Milestone | What's deployed & visible |
|---|---|---|
| **Day 1 — 2026-07-09 (today)** | **Team-review mockup deployed.** Static skeleton, phone-frame overlay, navigation between all Must-item screens (even if screens are placeholder content). React + Vite + Tailwind scaffolded, first `wrangler deploy` to a Cloudflare Workers preview URL that the team can click through today. Reviews the shape and screen list; catches anything missing from RFP mapping before we build interactions. | Preview URL: TBD after first deploy. |
| **Day 2 — 2026-07-10** | **Flagship arc interactive (Tier A).** All 5 Tier A stories click end-to-end: DR events list → event detail → opt-out, manual curtailment with duration picker + incentive preview, behavioural event confirm/decline, Settings → participation level / opt-out / withdraw consent. Fixtures for events, EV/EVSE, incentives written. | Preview URL updated; team can drive the flagship arc end-to-end. |
| **Day 3 — 2026-07-11** | **Tier B semi-interactive + Tier C static content.** Notifications inbox + mark-read, incentive ledger tabs, contact-support form, feedback survey form. All Tier C copy drafted (Claude) and reviewed (Ana). Power-history chart rendered. FAQ page populated. | Every Must-item screen is populated with real utility-domain copy. |
| **Day 4 — 2026-07-12** | **Polish + dress rehearsal.** Framer Motion transitions (if approved), side-by-side iPhone + Pixel frames for the "iOS and Android" moment, RFP-bullet checklist walked through in a mock defense. All smoke tests green. | Prototype is defense-ready in principle. |
| **Day 5 — 2026-07-13** | **Buffer.** Fix anything the dress rehearsal surfaced. No new features. If empty, sleep. | Final `wrangler deploy` frozen. Change window closes. |
| **2026-07-14** | **Bid defense.** Screenshare the phone-framed prototype. Walk the RFP checklist. Do not open the code editor on the shared screen. | — |

**Milestone rules:**
- If we slip Day 2, the first cut is Framer Motion (drop to CSS transitions).
- If we slip Day 3, the next cut is downgrading Tier B items to Tier C (form still submits but confirmation screens are static).
- We do not slip Day 5. The buffer is real.
