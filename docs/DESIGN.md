# Design Brief

_This file is the source of truth for UI/UX decisions on this project. Fill it out with the `design-brief` skill after the PRD is solid. Keep it short — a design brief is a compass, not a spec._

## 1. Visual identity

**Mood (3–5 adjectives):** professional, trustworthy, calm, utilitarian, warm-institutional. The "warm-institutional" is what the dark-teal primary buys us over a plain navy — this is a utility, but not a cold one.

**Reference site (primary):** [torontohydro.com/online-tools-and-services](https://www.torontohydro.com/online-tools-and-services) — we are matching the actual Toronto Hydro visual system as observed 2026-07-09. That is the entire point: this is a **Toronto Hydro branded** app per the RFP, so we borrow tokens from them, not from a lookalike.

**What we're borrowing specifically:**
- Colour: their dominant dark-teal primary (#005d55).
- Density: whitespace-heavy, chunked sections, one idea per band. Not dashboard-dense.
- Corners: light rounding (3–4px on their site).
- Typography: sans-serif, moderate weight, generous line height.

**Anti-references (apps we do NOT want to feel like):**
- **Grafana / AWS Console / typical utility ops dashboards** — too dense, too many charts, cold. Wrong audience: our user is a homeowner, not an ops engineer.
- **Duolingo / Robinhood** — too playful, too consumer-financial. Would feel wrong at a utility bid defense.
- **A generic Bootstrap 3 admin panel** — dated, no personality, screams "we made this quickly." Which we did, but the panel shouldn't see that.

**Brand constraints (confirmed by Ana 2026-07-09, cross-referenced against `torontohydro.com` and the Toronto Hydro mobile app screenshots in `docs/design-references/`):**

| Token | Value | Role |
|---|---|---|
| **Primary — Toronto Hydro green** | `#005D55` | Dark teal-green. Top nav bars, bottom tab bars, primary buttons, headings, brand accents. |
| Primary hover / variant | `#007971` | Slightly brighter teal for hover / active states. |
| Primary tint | `#E8F5F2` | Pale teal — circular icon-badge backgrounds, section highlights, callouts. |
| **Accent — Toronto Hydro yellow** | `#EFB02D` | Signature yellow. Active bottom-tab indicator, illustration highlights, logo star. Used sparingly. |
| Supporting blue | `#5AAFE3` | Available if needed for informational chips / links / secondary charts. Do not use for primary CTAs. |
| Body text | `#464646` | Charcoal for body copy. |
| Muted text | `#58595B` | Slightly lighter charcoal for secondary text. |
| Borders / disabled | `#B7B7B7`, `#CCCCCC` | Gray scale. |
| Page background | `#FFFFFF` primary, `#F5F8FA` optional | White is the dominant background in the mobile app. |
| Danger / error | `#DD0000` | Red for validation / error states. |
| **Font (production)** | Proxima Nova (Adobe Typekit) | Real Toronto Hydro font. Requires license. |
| **Font (demo substitute)** | **Inter** via Google Fonts | Visually close, free, excellent at mobile sizes. |
| Border radius (mobile scale) | **`rounded-lg` (8px)** for cards; **`rounded-md` (6px)** for buttons; **`rounded-full`** for icon badges | Mobile app uses larger rounding than the website — matched to the screenshots. |

### Signature patterns extracted from the real mobile app

Match these in our demo:

1. **Top nav bar:** solid `#005D55` fill, white 20px title centered, white back chevron on left, optional white icon on right. Every screen except Home has one.
2. **Bottom tab bar:** solid `#005D55` fill, white line-icons + white labels for inactive tabs, **yellow (`#EFB02D`) label + short yellow indicator line above the active tab**. This is the app's most distinctive brand moment; get it right.
3. **List rows (used on Menu, FAQ index, Notifications, event list):** pale-teal (`#E8F5F2`) circle badge, ~40px diameter, containing a `#005D55` line-icon; label to the right; chevron on the far right; thin divider between rows. Reuse this component *everywhere* a list-of-links appears.
4. **Cards:** white, `rounded-lg`, subtle shadow (Tailwind `shadow-sm` is enough — not `shadow-lg`; overshadowing looks non-native).
5. **Primary button:** solid `#005D55`, white text, full-width by default, `rounded-md`, generous padding (Tailwind `py-3 px-4`).
6. **Secondary button:** transparent bg, `#005D55` border and text, same size as primary.
7. **Section labels:** small uppercase in muted charcoal (Tailwind `text-xs uppercase tracking-wide text-neutral-500`), used above content groupings like the "ACCOUNT SUMMARY / ACCOUNTS" breadcrumb.
8. **Illustration policy:** the real app uses friendly flat yellow-and-teal illustrations. We do **not** create illustrations — too costly for 4 days. Where an empty state would use one, we use a large single-colour Heroicon (`text-primary-tint`) instead, and note in the walkthrough that final illustrations would be commissioned.

### Logo policy

Confirmed by Ana 2026-07-09: we ship the **real Toronto Hydro logo** in the app header. This is a demo prototype shown only to Toronto Hydro during the bid defense — not published, not shipped to a store, not distributed. Logo file lives at `docs/design-references/th-logo.png`; it should be re-exported as SVG if possible before Day 2 for sharpness at any density.

## 2. Information architecture

**Navigation model:** **Bottom tab bar with 4 tabs**, iOS/Android-native pattern the panel expects from a mobile app. Persistent across all primary screens. No hamburger, no drawer.

| Tab | Icon | Primary screen | Contains |
|---|---|---|---|
| Home | house | Dashboard | Connected EV/EVSE cards, current SOC, current charge power, "next DR event" callout, quick-links |
| Events | bolt / calendar | DR Events list | In-progress / upcoming / past filter. Tap → event detail (opt-out, manual curtailment) |
| Incentives | dollar / leaf | Incentive ledger | Earned / Pending / Paid tabs; event drill-down |
| Notifications | bell | Notifications inbox | DR, incentive, charging-status notifications; mark-as-read; behavioural event confirm/decline entry point |

**Where the non-tab screens live** (to avoid a 5th "More" tab):
- **Top-right gear icon on Home tab** opens a "Menu" screen containing: Settings, FAQ, Contact Support, Feedback / Survey. This keeps the tab bar at 4 and centralises everything the RFP demands but isn't a daily-use surface.
- **Settings** is one level below Menu → participation level, opt-out, withdraw consent, phone verification toggle, SOC source disclosure.

**Primary screens (top-level routes):**
- `/` — Home / Dashboard *(hero screen)*
- `/events` — DR Events list
- `/events/:id` — DR Event detail (opt-out + manual curtailment flow)
- `/incentives` — Incentive ledger
- `/notifications` — Notifications inbox
- `/notifications/:id` — Notification detail (entry point for behavioural event confirm/decline)
- `/menu` — Menu (Settings / FAQ / Support / Feedback)
- `/menu/settings` — Settings
- `/menu/faq` — FAQ
- `/menu/support` — Contact customer care
- `/menu/feedback` — Program feedback / survey

**The hero screen:** **Home / Dashboard** — the first thing the panel sees when the walkthrough starts. In 3 seconds it must communicate:
1. *You are enrolled and connected.* Named EV + named EVSE, both showing "connected" state.
2. *Your equipment is doing something right now.* SOC %, current charge power in kW.
3. *A DR event is imminent or in progress.* One prominent "next DR event" card teasing the flagship arc.
4. *You are earning.* One-line incentive summary ("$14.20 pending this month") linking to the Incentives tab.

Every subsequent screen builds on the trust the Home screen establishes.

## 3. Component approach

- **Framework:** React 18 + TypeScript + Vite (per PRD §6).
- **Component library:** [Headless UI](https://headlessui.com/) for accessible unstyled primitives.
- **Styling:** Tailwind CSS.
- **Icons:** **Heroicons** (line style, 24px default). Same team as Tailwind/Headless UI, one less decision. Every icon in the app is Heroicons unless we're drawing the Toronto Hydro logo star.
- **Charts:** Recharts for power-history (per PRD §6). One chart in the entire app; keep it simple.

### Headless UI primitives → RFP mapping

| Component we need | Headless UI primitive | Where it appears |
|---|---|---|
| Opt-out confirmation, withdraw-consent confirm | `Dialog` | DR event detail, Settings |
| FAQ accordion | `Disclosure` | FAQ page |
| Event filter (In-progress / Upcoming / Past) | `Tab.Group` | Events list |
| Incentive ledger tabs (Earned / Pending / Paid) | `Tab.Group` | Incentives |
| Participation-level chooser (Automatic / Behavioural / Off) | `RadioGroup` | Settings |
| Phone verification, notification toggles | `Switch` | Settings |
| Duration picker for manual curtailment | `Listbox` | Manual curtailment flow |
| Overflow / kebab menu | `Menu` | Optional; only if needed |

### Custom components (Headless UI doesn't cover)

Kept intentionally short. Each is a small, reusable piece:

1. **`PhoneFrame`** — CSS iPhone / Pixel shell that wraps the app content. Two variants (`ios`, `android`) toggleable at the top of the app for the "iOS and Android" defense moment. Optional side-by-side render mode.
2. **`TopNavBar`** — solid teal bar with white title, back chevron, optional right icon.
3. **`BottomTabBar`** — 4 tabs (Home / Events / Incentives / Notifications), teal fill, white icons, **yellow indicator on active tab**. Signature brand moment.
4. **`ListRow`** — pale-teal circular icon badge + label + right chevron. Reused across Menu, FAQ index, Notifications, Settings.
5. **`Card`** — white, `rounded-lg`, subtle shadow, `p-4` default. Wrapper for dashboard cards and content blocks.
6. **`StatusPill`** — small rounded label with semantic color: teal ("Enrolled"), yellow ("In progress"), red ("Opted out"), gray ("Past"). Reused on events, notifications, incentives.
7. **`NotificationBanner`** — ephemeral top-of-screen toast simulating a push notification. Slide-in from the top, tap to open the linked screen. This is what makes the behavioural-event flow feel real without real push.
8. **`SoCGauge`** — simple SVG arc showing battery %. Tier C: static in the dashboard.
9. **`AndroidStatusBar` / `IOSStatusBar`** — fake status bars inside the phone frame showing 11:22, full signal, 100% battery. Small detail; adds a lot of realism on the screenshare.

**Why this stack (short version):** Headless UI gives us accessibility (focus management, ARIA, keyboard nav) for free — helps toward Should item #14 (AODA) at zero effort. Tailwind + our extracted Toronto Hydro tokens lets any hand-written screen match the brand automatically. Custom components are all small; no dependencies to install beyond what's already in PRD §6.

## 4. Visual tokens

Copy this into `tailwind.config.js` on Day 1. Rationale for each colour is in §1; this section is the code-ready form.

### Colour palette

```js
// tailwind.config.js — extend
colors: {
  brand: {
    DEFAULT: '#005D55',   // Toronto Hydro green — primary
    hover:   '#007971',   // brighter teal — hover / active
    tint:    '#E8F5F2',   // pale teal — badge bgs, callouts
  },
  accent: {
    DEFAULT: '#EFB02D',   // Toronto Hydro yellow — active tab, sparingly
  },
  info: {
    DEFAULT: '#5AAFE3',   // supporting blue — chips / links / secondary charts
  },
  danger: {
    DEFAULT: '#DD0000',   // red — errors, "opted out" state
  },
  // Neutrals — override the defaults for closer match to the site
  ink: {
    DEFAULT: '#464646',   // body text
    muted:   '#58595B',   // secondary text
  },
  line: {
    DEFAULT: '#B7B7B7',   // dividers, disabled borders
    soft:    '#CCCCCC',   // lighter dividers
  },
  surface: {
    DEFAULT: '#FFFFFF',   // card / page background
    alt:     '#F5F8FA',   // subtle alternate background
  },
},
```

### Typography

- **Font family:** Inter (Google Fonts), loaded via `<link>` in `index.html`. Weights needed: 400, 500, 600, 700.
- **Fallback stack:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`.
- **Type scale (mobile-first):**

  | Role | Tailwind class | Size | Weight | Line height |
  |---|---|---|---|---|
  | Screen title (top nav) | `text-lg font-semibold` | 18px | 600 | 24px |
  | H1 / hero heading | `text-2xl font-bold` | 24px | 700 | 32px |
  | H2 / section heading | `text-xl font-semibold` | 20px | 600 | 28px |
  | H3 / card title | `text-base font-semibold` | 16px | 600 | 24px |
  | Body | `text-base` | 16px | 400 | 24px |
  | Small / caption | `text-sm` | 14px | 400 | 20px |
  | Section label (uppercase) | `text-xs uppercase tracking-wide font-medium` | 12px | 500 | 16px |
  | Micro / footnote | `text-xs` | 12px | 400 | 16px |

### Spacing

Tailwind defaults (4px base). No override needed.
- Card padding: `p-4` (16px).
- Screen edge margin: `px-4` (16px).
- Section gap: `space-y-6` (24px between major blocks) or `space-y-4` (16px between related blocks).

### Radius

- Cards: `rounded-lg` (8px).
- Buttons / inputs: `rounded-md` (6px).
- Icon badges / avatars / pills: `rounded-full`.
- Do not use `rounded-none` or `rounded-xl` — inconsistent with brand.

### Shadow

- Card lift: `shadow-sm` — subtle only. Real Toronto Hydro cards are almost flat.
- Notification banner (temporary overlay): `shadow-lg` — the one place we allow more elevation.
- No shadows on buttons.

## 5. Accessibility floor

Toronto Hydro's RFP requires AODA compliance (see PRD §4 Should item #14). A full AODA audit is out of scope for the demo (PRD §5), but we ship these non-negotiables so the panel sees credible baseline behaviour:

- **Keyboard navigable end-to-end** — every interactive element reachable via Tab; Enter/Space activate; Esc closes dialogs. Headless UI primitives give us most of this for free.
- **Visible focus states** — Tailwind's `focus:ring-2 focus:ring-brand focus:ring-offset-2` on every button, link, and input. No `outline: none` without replacement.
- **WCAG AA contrast** — Toronto Hydro green (#005D55) on white gives 8.5:1 (AAA). White on Toronto Hydro green gives 8.5:1 too. Yellow (#EFB02D) on dark teal for the tab indicator hits AA large-text only — that's why we use it as a thin indicator line, not as body text.
- **Visible form labels** — every input has a real `<label>`; never placeholder-as-label. Support form + feedback form comply.
- **Colour is never the only signal** — event statuses use both colour *and* text/icon ("Opted out" red pill has text; "In progress" pill has a pulse dot).
- **Touch target ≥ 44px** — all bottom-tab targets, list rows, buttons hit at least 44×44 CSS px.

**Explicitly *not* audited in v1:** screen-reader traversal order beyond Headless UI defaults, dynamic-content live regions (notifications), reduced-motion preferences (we ignore `prefers-reduced-motion` for the demo). Called out in the walkthrough as delivery-scope items.

## 6. Responsive strategy

- **Fixed viewport, not responsive.** The app is designed for **390 × 844** (iPhone 15 Pro dimensions), rendered inside a `PhoneFrame` component during the defense. It is *not* intended to work at desktop widths.
- **No Tailwind `sm/md/lg/xl` breakpoints in app code.** Everything is mobile-first and stays mobile.
- **The phone frame *host page* is responsive** — the outer page (which shows the phone frame + optionally two frames side-by-side) scales to whatever the presenter's monitor is. This lets Ana toggle between "one iPhone", "one Pixel", or "iPhone + Pixel side by side" during the walkthrough.
- **The device chrome around the app:**
  - `PhoneFrame variant="ios"` — iPhone-15-style rounded frame with notch/dynamic island, black bezel.
  - `PhoneFrame variant="android"` — Pixel-style rounded frame with punch-hole camera.
  - `PhoneFrame variant="side-by-side"` — both frames rendering the same app, showing "iOS and Android" RFP compliance in one shot.
- **Why not responsive:** the RFP demands a mobile app. A responsive web app that reflows to desktop dilutes that message. Locking to phone dimensions makes the demo unambiguous.

## 7. Risks & unknowns

Design-specific — for build/timeline risks see PRD §7.

- **Bottom-tab yellow indicator is our signature brand moment.** If it looks off (wrong colour, wrong weight, wrong animation), the whole thing reads as "generic mobile app in teal." Prioritise on Day 1 skeleton; get it right the first time.
- **The `PhoneFrame` component is on the critical path.** Every screen renders inside it. Build the frame *before* building the tabs, before building any screen. If we discover it doesn't work on Day 3, we're done.
- **Charts (Recharts) at 358px content width.** The power-history chart has to legibly show a week of data at phone width. If Recharts defaults look cramped, escape hatch: hand-rolled SVG bar chart, ~20 lines.
- **Illustrations gap.** The real Toronto Hydro app uses friendly flat illustrations; we won't. Two empty states in the demo (empty notifications, empty incentive history) risk feeling flat. Mitigation: use a large single-colour Heroicon (`w-16 h-16 text-brand-tint`) with a friendly one-sentence explainer.
- **Font-loading flash.** Inter loading from Google Fonts may briefly show a system-font flash on first paint. Mitigation: preload with `<link rel="preload" as="font">` and use `font-display: swap` with a matched system fallback stack.

## 8. Out of scope (for v1)

Design-specific cuts. Overlaps with PRD §5 but scoped to look-and-feel decisions.

- **Dark mode.** Toronto Hydro's app is light-mode only. We match.
- **Custom illustrations.** No hand-drawn hero art. Heroicons in brand colours only.
- **Motion beyond page transitions and simulated notification slide-ins.** No parallax, no scroll-driven animations, no confetti on incentive earn.
- **A design system beyond §4.** No component playbook, no Storybook, no Figma library.
- **Bilingual layout affordances.** en-CA only. No French-length overflow considerations.
- **Full AODA screen-reader audit.** We ship the a11y floor in §5 and no more.
- **Tablet, iPad, and desktop breakpoints.** Phone dimensions only.
- **Custom cursors, custom scrollbars, custom selection styles.** Browser defaults.
- **Landing / marketing pages.** The app boots straight into the Home tab; there is no splash screen or onboarding intro.
