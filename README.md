# Toronto Hydro EVLM Customer Mobile App — Demo Prototype

Interactive walkthrough prototype for our Toronto Hydro RFP bid defense on **2026-07-14**. Client-side React SPA rendered inside a phone-frame overlay, served from Cloudflare Workers Static Assets.

**Not production.** No real APIs, no auth, no persistence beyond `localStorage`. See `docs/PRD.md` for the full scope lock.

## Project docs

- `CLAUDE.md` — how Claude Code works on this repo
- `docs/PRD.md` — product requirements (locked 2026-07-09)
- `docs/DESIGN.md` — visual identity, IA, tokens (source of truth for `tailwind.config.js`)
- `docs/BUILDPLAN.md` — phased build plan; **current phase: Phase 4 (polish + dress rehearsal)**
- `docs/rfp-checklist.md` — RFP "Vendors shall" bullets ↔ visible screen mapping + 4-minute walkthrough script
- `docs/rfp/hydro-toronto-rfp.md` — the RFP we're responding to

## Getting started (local)

```bash
npm install
npm run dev        # vite dev server on http://localhost:5173
npm test           # smoke tests (vitest, jsdom)
npm run typecheck  # tsc --noEmit
npm run build      # -> dist/, ready for wrangler deploy
```

## Deploying

Assets-only Worker; `wrangler.toml` points at `./dist` with SPA fallback.

```bash
wrangler login       # once, if not already
npm run deploy       # runs vite build then wrangler deploy
```

## Live preview

🔗 **Preview URL:** https://th-evlm-demo.mail-for-anastasia.workers.dev

📼 **Fallback walkthrough video:** _TBD_ — recorded during Day-4 dress rehearsal (2026-07-12). Kept locally in case of Wi-Fi drop on defense day (PRD §7 risk #5).

## Defense-day operator notes

- The `Host` chrome around the phone frame carries a small variant toggle (top-right) plus a **`V` hotkey** that cycles iOS → Android → Both. Use "Both" only for the "iOS AND Android" reveal moment — do not drive flows in side-by-side view, the two frames maintain independent state.
- Read `docs/rfp-checklist.md` before rehearsal. Steps 1–5 are the flagship arc; drop 9 first if time-boxed.
- State persists in `localStorage` under `th-evlm.v1`. To reset the demo between run-throughs, run `localStorage.clear()` in devtools or open a private-mode tab.

## Stack

- **React 18 + TypeScript + Vite** — client SPA
- **Tailwind CSS + Headless UI + Heroicons** — DESIGN §4 tokens
- **react-router-dom** — client-side routes (SPA fallback in `wrangler.toml`)
- **Framer Motion** — page transitions (installed Phase 0, used Phase 4)
- **Recharts** — the one power-history chart
- **Vitest + @testing-library/react** — smoke tests only (per PRD §6)
- **Cloudflare Workers Static Assets** — hosting

## Phase status

- ✅ **Phase 0 — Scaffolding** — Vite/React/TS/Tailwind/Wrangler bootstrapped; smoke test green; first `wrangler deploy` live.
- ✅ **Phase 1 — Shell + Toronto Hydro chrome** — all 10 DESIGN §2 routes reachable inside `PhoneFrame` (`ios` / `android` / `side-by-side`); real Toronto Hydro logo in Home header; yellow-indicator bottom tab bar; 17 shell tests green.
- ✅ **Phase 2 — Tier A flagship arc** — connected-devices → DR events → opt-out → manual curtailment → behavioural confirm/decline → Settings participation level + withdraw consent, all interactive with `localStorage` persistence; 4 Tier A smoke tests green.
- ✅ **Phase 3 — Tier B semi-interactive + Tier C static** — real dashboard hero (SoC / power / next event / auto-throttle / incentive summary), power-history chart, notifications inbox with mark-read, incentive ledger tabs, support form + confirmation, feedback survey + thank-you, FAQ Disclosure list; 4 Tier B smoke tests green.
- ⏳ **Phase 4 — Polish + dress rehearsal** — Framer Motion page transitions, `Host` variant toggle + `V` hotkey, `docs/rfp-checklist.md`. **Remaining:** capture fallback walkthrough recording; run one mock defense end-to-end.
- ⏳ Phase 5 — Buffer
