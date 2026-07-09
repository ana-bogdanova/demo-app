# Build Plan

_Phased build plan for the Toronto Hydro EVLM Customer Mobile App demo prototype. Bridge between `docs/PRD.md` + `docs/DESIGN.md` and the actual code._

> **Status:** Draft
> **Last updated:** 2026-07-09
> **Current phase:** Phase 0 — Scaffolding

---

## Why a build plan exists

Claude Code sessions have a finite context window. The cheaper a session is to start, the better the work tends to be. Each phase below has a single user-visible outcome, a bounded file set, and an explicit list of PRD/DESIGN sections + files to load. That way each phase fits in a focused session — no full-repo loads, no thrashing.

---

## Strategy

- **Slicing principle:** Scaffold, then vertical-by-tier. Phase 0 bootstraps the stack; Phase 1 builds the navigation shell + Toronto Hydro chrome with every Must-item screen routed as a placeholder; Phases 2–3 fill in Tier A → Tier B/C content. This matches PRD §8 milestones directly and preserves the "every Must screen exists in navigation" invariant so PRD §4's downgrade-tier-before-cutting-screen safety valve stays available.
- **Critical path:** Phase 1 (shell). `PhoneFrame` + `BottomTabBar` are on the critical path per DESIGN §7 — every screen renders inside them. Get them right the first time or nothing after works.
- **Deferred to later phases on purpose:**
  - Real content on Tier C screens deferred to Phase 3 — Phase 1 renders titles + placeholder body.
  - Framer Motion transitions deferred to Phase 4 (polish) — dep is installed in Phase 0 so no scramble later, but no transitions land until Phase 4. PRD §8 slip-plan says drop this first if we're late.
  - Full smoke-test coverage of Tier B/C deferred to Phase 3 — Phase 2 only tests Tier A flows.
- **`/clear` boundaries:** clear context between every phase. The whole point of this plan is that Phase N+1 does not need Phase N's chat history — only the files Phase N produced. Start each phase from a fresh session with only that phase's `Context to load` list.
- **Copy authoring cadence:** Per PRD §4, Claude drafts all Tier B/C copy in one batch during Phase 3 mid-session so Ana reviews once, not five times.

---

## Phases

### Phase 0 — Scaffolding

**Goal:** Vite + React + TS + Tailwind + Cloudflare Workers Static Assets bootstrapped; first `wrangler deploy` produces a shareable preview URL; smoke test green.

**Context to load:**
- `CLAUDE.md` (tech stack + project rules)
- `docs/PRD.md` §6 (technical shape — exact stack decisions)
- `docs/DESIGN.md` §4 (Tailwind tokens — go straight into `tailwind.config.js`)
- `https://developers.cloudflare.com/llms.txt` → then the Workers Static Assets page (verify current `wrangler.toml` schema)

**Files this phase creates:**
- `package.json` — deps: react, react-dom, react-router-dom, framer-motion, tailwindcss, headlessui, heroicons, recharts, vite, typescript, vitest, @testing-library/react
- `wrangler.toml` — Workers with Static Assets binding
- `vite.config.ts`, `tsconfig.json`
- `tailwind.config.js` — brand/accent/ink/line/surface tokens from DESIGN §4 baked in
- `postcss.config.js`
- `index.html` — Inter preload + fallback stack
- `src/main.tsx` — React root
- `src/App.tsx` — minimal "Hello Toronto Hydro" placeholder
- `src/index.css` — Tailwind directives
- `vitest.config.ts`, `tests/smoke.test.tsx` — renders `<App />` and finds greeting
- `README.md` — updated with preview URL

**Tests this phase adds:**
- `smoke.test.tsx` — App renders without crashing.

**Done-when:**
- [ ] `npm test` passes
- [ ] `wrangler deploy` succeeds and returns a public URL
- [ ] Preview URL committed to `README.md`
- [ ] `bg-brand`, `text-accent`, `text-ink` render as expected on the smoke element
- [ ] Inter font loads (no system-font flash on refresh)

**Session budget:** < 1

**Risks / unknowns:**
- Cloudflare Workers Static Assets `wrangler.toml` schema is the moving part. Fetch `llms.txt` first if unsure — don't guess from training data.

---

### Phase 1 — Shell + Toronto Hydro chrome

**Goal:** All 13 Must-item screens exist as reachable placeholder routes inside a phone-framed shell with Toronto Hydro's tab-bar chrome. Internal team can click through the whole surface at the 2026-07-09 review.

**Context to load:**
- `docs/PRD.md` §4 (Must list — screen inventory), §6 (phone-frame decision)
- `docs/DESIGN.md` §1 (visual identity + signature patterns), §2 (IA — full route list), §3 (custom component inventory), §4 (Tailwind tokens), §5 (a11y floor), §6 (responsive strategy)
- `docs/design-references/` (Toronto Hydro logo + mobile-app screenshots for the tab bar reference)

**Files this phase creates:**
- `src/components/PhoneFrame.tsx` — variants `ios`, `android`, `side-by-side`
- `src/components/IOSStatusBar.tsx`, `src/components/AndroidStatusBar.tsx`
- `src/components/TopNavBar.tsx` — solid `#005D55`, white title, back chevron, optional right icon
- `src/components/BottomTabBar.tsx` — **yellow (`#EFB02D`) active indicator** (signature moment; get right first pass)
- `src/components/ListRow.tsx`, `src/components/Card.tsx`, `src/components/StatusPill.tsx`
- `src/router.tsx` — routes for all 10 top-level paths in DESIGN §2
- `src/screens/HomeDashboard.tsx` (placeholder)
- `src/screens/EventsList.tsx`, `src/screens/EventDetail.tsx`
- `src/screens/Incentives.tsx`
- `src/screens/NotificationsInbox.tsx`, `src/screens/NotificationDetail.tsx`
- `src/screens/Menu.tsx`
- `src/screens/Settings.tsx`, `src/screens/FAQ.tsx`, `src/screens/Support.tsx`, `src/screens/Feedback.tsx`
- `src/strings.ts` — screen titles only (per CLAUDE.md convention; no hardcoded copy in components)
- `src/App.tsx` — wraps `<PhoneFrame>` around `<Outlet />` + `<BottomTabBar>`
- `tests/shell.test.tsx` — bottom-tab nav switches routes; every route mounts a screen

**Tests this phase adds:**
- `shell.test.tsx` — 4 bottom tabs navigate; menu → settings navigates; `PhoneFrame` renders both variants.

**Done-when:**
- [ ] All 10 routes from DESIGN §2 reachable
- [ ] Bottom tab bar shows yellow indicator on active tab
- [ ] Real Toronto Hydro logo renders in Home top-bar
- [ ] Every Must-item screen shows a screen title in the top nav (body may be placeholder)
- [ ] `PhoneFrame` renders `ios`, `android`, and `side-by-side` variants
- [ ] Focus rings visible on tab targets (DESIGN §5 a11y floor)
- [ ] Preview URL updated in README

**Session budget:** 1–2

**Risks / unknowns:**
- Bottom-tab yellow indicator is the signature brand moment (DESIGN §7). If it looks off, redo before Phase 2.
- Logo asset in `docs/design-references/th-logo.png` should be re-exported to SVG this phase for sharpness (called out in DESIGN §1).

---

### Phase 2 — Tier A flagship arc

**Goal:** The connected-devices → device-data → DR events → incentives arc is fully interactive. Panel can drive: events list → event detail → opt-out (with dialog) → manual curtailment (pause / resume / defer / off-peak-shift, duration picker, incentive preview) → behavioural event confirm/decline → Settings participation-level change and withdraw-consent flow. State persists across reload via `localStorage`.

**Context to load:**
- `docs/PRD.md` §4 stories 3, 4, 5, 6, 8 + Tier A description + copy-authoring plan
- `docs/DESIGN.md` §3 (Headless UI mapping: `Dialog`, `Tab.Group`, `RadioGroup`, `Listbox`), §5 (dialog a11y)
- `docs/rfp/hydro-toronto-rfp.md` (for RFP-authentic event language)
- Phase 1 output: `src/components/*`, `src/router.tsx`

**Files this phase creates:**
- `src/fixtures/user.ts` — sample enrolled homeowner, 1 EV (make + model), 1 EVSE
- `src/fixtures/events.ts` — 1 in-progress, 2 upcoming, 3 past DR events with metadata (window, incentive, curtailment options)
- `src/fixtures/incentives.ts` — stub with pending entries created by Tier A curtailment
- `src/state/appState.ts` — React context + `localStorage` persistence for opt-out, participation, mark-read, settings toggles
- `src/screens/EventsList.tsx` — `Tab.Group` filter (In-progress / Upcoming / Past), list rows w/ `StatusPill`
- `src/screens/EventDetail.tsx` — event metadata, opt-out button, "Take action" → curtailment
- `src/screens/CurtailmentFlow.tsx` — action chooser, `Listbox` duration picker, incentive preview, confirm
- `src/screens/BehaviouralEventFlow.tsx` — `NotificationBanner` → confirm/decline
- `src/screens/Settings.tsx` — `RadioGroup` participation-level (Automatic / Behavioural / Off), `Dialog` withdraw consent
- `src/components/OptOutDialog.tsx`, `src/components/WithdrawConsentDialog.tsx`
- `src/components/NotificationBanner.tsx` — simulated push banner
- `tests/curtailment.test.tsx`, `tests/optout.test.tsx`, `tests/behavioural.test.tsx`, `tests/settings.test.tsx`

**Tests this phase adds:**
- One smoke test per Tier A flow (4 total). Click the primary path end-to-end and assert the visible state change persists after re-mount.

**Done-when:**
- [ ] Opt-out from event detail changes the event's `StatusPill` to "Opted out"; persists across reload
- [ ] Curtailment action + duration + confirm shows incentive preview and appends a new pending incentive
- [ ] Behavioural notification banner → confirm changes event to "Participated"; decline changes to "Declined"
- [ ] Settings participation-level change persists
- [ ] Withdraw-consent dialog requires explicit second confirmation
- [ ] All 4 flow smoke tests green

**Session budget:** 1–2

**Risks / unknowns:**
- Fixture shape ripples into Phase 3 (ledger and inbox both read events + incentives). If we shape events poorly here, we refactor in Phase 3. Have PRD §4 Must items 3–8 open when writing types.
- `localStorage` schema versioning — bump a version key so a mid-sprint fixture change doesn't wedge the demo on stale state.

---

### Phase 3 — Tier B semi-interactive + Tier C static content

**Goal:** Every remaining Must screen populated with real utility-domain copy and its primary interaction working. Notifications inbox marks-read; ledger tabs switch and drill; support and feedback forms submit to confirmation screens. Dashboard hero cards show fixture SOC/power/next-event; power-history chart renders; FAQ and SOC-source disclosure ship real copy. Auto-throttle badge visible on equipment card during a DR event.

**Context to load:**
- `docs/PRD.md` §4 stories 1, 2, 7, 9, 10, 11, 12, 13, 15 + Tier B/C descriptions + copy-authoring plan
- `docs/DESIGN.md` §3 (Headless UI: `Tab.Group` for ledger, `Disclosure` for FAQ), §7 (chart-at-358px risk)
- `docs/rfp/hydro-toronto-rfp.md` (RFP-authentic language for FAQ, notifications, disclosures)
- Phase 2 output: fixtures + `appState.ts`

**Files this phase creates/modifies:**
- `src/fixtures/notifications.ts`, extend `src/fixtures/incentives.ts` (earned/pending/paid), `src/fixtures/powerHistory.ts` (one sample week)
- `src/screens/NotificationsInbox.tsx`, `src/screens/NotificationDetail.tsx` — mark-read persists
- `src/screens/Incentives.tsx` — earned/pending/paid `Tab.Group`, drill to source event
- `src/screens/Support.tsx` — form + confirmation screen (no persistence)
- `src/screens/Feedback.tsx` — survey + thank-you screen (no persistence)
- `src/screens/HomeDashboard.tsx` — connected EV/EVSE cards, `SoCGauge`, current power, next-DR-event callout, incentive summary line
- `src/components/SoCGauge.tsx` — SVG arc, static
- `src/components/PowerHistoryChart.tsx` — Recharts, mobile-tuned; escape hatch: hand-rolled SVG bar chart
- `src/screens/FAQ.tsx` — Headless UI `Disclosure` list, real copy
- Extends `src/strings.ts` — all Tier B/C copy (Claude drafts one batch, Ana reviews once)
- SOC-source disclosure line on EV card ("Source: OEM telematics — updated 3 min ago")
- Auto-throttle badge on equipment card during a DR event
- `tests/inbox.test.tsx`, `tests/ledger.test.tsx`, `tests/support.test.tsx`, `tests/feedback.test.tsx`

**Tests this phase adds:**
- Primary interaction per Tier B screen (4 total). Tier C is display-only, no tests.

**Done-when:**
- [ ] Dashboard tells the "you're enrolled, doing something, event imminent, earning" story in 3 seconds (DESIGN §2 hero-screen rubric)
- [ ] Notification mark-read persists
- [ ] Ledger tabs work; each pending entry drills to its source event
- [ ] Support form → confirmation; Feedback form → thank-you
- [ ] Power-history chart legible at 358 px content width
- [ ] FAQ has 6–8 real Q&As drawn from RFP + Toronto Hydro material
- [ ] All Tier B/C copy in `src/strings.ts` reviewed by Ana

**Session budget:** 1–2 (may split — see risks)

**Risks / unknowns:**
- **This phase bundles 9 screens; most likely phase to re-plan.** If the ledger drill-down or dashboard turns out more interactive than "Tier B" implies, split into P3a (Tier B interactive) and P3b (Tier C static + copy).
- Recharts at 358 px width may look cramped (DESIGN §7). Escape hatch: hand-rolled ~20-line SVG bar chart.
- Copy review is the schedule risk — batch to Ana in one review pass mid-phase, not screen-by-screen.

---

### Phase 4 — Polish + dress rehearsal

**Goal:** Prototype defense-ready. Framer Motion page transitions (if Ana approves adding the dep), side-by-side iPhone + Pixel frames toggle working, RFP-checklist walked end-to-end in a mock defense, fallback screen recording captured.

**Context to load:**
- `docs/PRD.md` §3 (success signal — RFP checklist), §7 (live-demo failure modes), §8 Day 4 milestone
- `docs/DESIGN.md` §6 (side-by-side variant spec), §7 (design risks)
- `docs/rfp/hydro-toronto-rfp.md` — for the pre-defense "Vendors shall" checklist

**Files this phase creates/modifies:**
- `src/components/PhoneFrame.tsx` — revisit side-by-side variant if it hasn't been used since Phase 1
- `src/components/PageTransition.tsx` — Framer Motion wrapper (conditional on approval; otherwise CSS transitions)
- `docs/rfp-checklist.md` — pass/fail against every "Vendors shall" bullet
- `README.md` — final preview URL, walkthrough video link, RFP-checklist link
- External artifact: fallback screen-recorded walkthrough of the flagship arc

**Tests this phase adds:** none new; full smoke suite from Phases 0–3 must stay green.

**Done-when:**
- [ ] Every "Vendors shall" bullet in the RFP maps to a visible screen in `docs/rfp-checklist.md`
- [ ] iPhone + Pixel side-by-side renders cleanly on Ana's monitor
- [ ] Framer Motion decision made (approved or dropped for CSS transitions — the PRD §8 slip-plan says drop this first)
- [ ] Fallback screen recording captured and stored somewhere Ana can find it during a Wi-Fi drop
- [ ] Mock defense run once end-to-end without narration gaps

**Session budget:** 1

**Risks / unknowns:**
- If polish reveals brokenness, it eats into the Day 5 buffer. Buffer is real (PRD §8 milestone rules) — don't sacrifice it for polish.

---

### Phase 5 — Buffer

**Goal:** Fix what the dress rehearsal surfaced. No new features. If empty, sleep.

**Context to load:** whatever the rehearsal punch list from Phase 4 names. Do not pre-load anything.

**Files this phase creates/modifies:** whatever the fix requires.

**Tests this phase adds:** none new; full suite green.

**Done-when:**
- [ ] Rehearsal punch list from Phase 4 is empty
- [ ] Final `wrangler deploy` at EOD 2026-07-12
- [ ] Change-freeze declared for 2026-07-13 → 2026-07-14

**Session budget:** 0–1

**Risks / unknowns:**
- Buffer swallowed by "just one more thing" — PRD §7 explicitly names this. Refuse feature adds; this phase is fix-only.

---

## Decision log

| Date | Phase touched | Change | Reason |
|---|---|---|---|
| 2026-07-09 | — | Initial plan | Six phases: scaffold, shell, Tier A, Tier B+C, polish, buffer. Maps 1:1 to PRD §8 milestones. |
| 2026-07-09 | 0, 1 | Locked router = `react-router-dom`; approved Framer Motion. | Router: DESIGN §2 route notation implies path-based routing; phone-frame back chevron needs `useNavigate(-1)`; well-known primitive reduces per-phase context cost. Framer Motion: Ana approved PRD §6 open item. Both installed in Phase 0 so no scramble later. |

---

## Handoff notes

Repo is "done" when:

- Public URL deployed and linked from `README.md`.
- All Must-have user stories (PRD §4 items 1–13) have a reachable screen and pass their smoke test where applicable.
- `docs/rfp-checklist.md` shows every "Vendors shall" bullet mapped to a visible screen.
- Fallback walkthrough video captured and linked from `README.md`.
- Architecture diagram (if produced later) reflects the shipped state.
- Change-freeze declared at EOD 2026-07-12; no commits between then and 2026-07-14 defense.
