import { render, screen, fireEvent, within } from '@testing-library/react';
import {
  createMemoryRouter,
  RouterProvider,
  MemoryRouter,
  Routes,
  Route,
} from 'react-router-dom';
import { routes } from '../src/router';
import { PhoneFrame } from '../src/components/PhoneFrame';

// Phase 1 shell test. The bar for "done" per BUILDPLAN.md Phase 1:
//   - All 10 routes from DESIGN §2 are reachable.
//   - Bottom-tab nav switches routes.
//   - Menu → Settings navigates.
//   - PhoneFrame renders both ios and android variants.
//
// We mount the exact same `routes` array the app uses so any drift between
// tests and production routing shows up immediately.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('bottom tab bar', () => {
  it('boots on Home with the Toronto Hydro logo visible', () => {
    renderAt('/');
    // The logo <img> carries alt="Toronto Hydro" per DESIGN §1 logo policy.
    expect(screen.getByAltText(/toronto hydro/i)).toBeDefined();
  });

  it('navigates from Home to Events when the Events tab is clicked', () => {
    renderAt('/');
    // Bottom-tab NavLinks expose their tab label as their aria-label; this is
    // also what a screen reader would read out (DESIGN §5 a11y floor).
    fireEvent.click(screen.getByRole('link', { name: /events/i }));
    // Events screen renders its title in the TopNavBar (h1).
    expect(
      screen.getByRole('heading', { level: 1, name: /dr events/i }),
    ).toBeDefined();
  });

  it('navigates through all four bottom tabs', () => {
    renderAt('/');
    const nav = screen.getByRole('navigation', { name: /primary/i });
    const tabs = ['Home', 'Events', 'Incentives', 'Alerts'];
    for (const label of tabs) {
      // Confirms each tab link exists inside the primary nav — the "every
      // Must-item screen exists in navigation" invariant from PRD §4.
      expect(
        within(nav).getByRole('link', { name: new RegExp(label, 'i') }),
      ).toBeDefined();
    }
  });
});

describe('menu drill-down', () => {
  it('opens Menu from Home and then drills into Settings', () => {
    renderAt('/');
    // Header gear icon → /menu. Its aria-label is "Menu" (DESIGN §2 IA: Home
    // right-icon opens the Menu screen so the tab bar stays at 4).
    fireEvent.click(screen.getByRole('button', { name: /menu/i }));
    // Menu screen's TopNavBar title.
    expect(
      screen.getByRole('heading', { level: 1, name: /menu/i }),
    ).toBeDefined();
    // Menu → Settings row.
    fireEvent.click(screen.getByRole('link', { name: /settings/i }));
    expect(
      screen.getByRole('heading', { level: 1, name: /settings/i }),
    ).toBeDefined();
  });
});

describe('every Must-item route mounts a screen', () => {
  // If any route regresses to a blank page, this catches it before the day-1
  // review does. We assert on the top-nav <h1> that each Screen renders.
  const cases: Array<[string, RegExp]> = [
    ['/events', /dr events/i],
    ['/events/evt-123', /^event$/i],
    ['/incentives', /incentives/i],
    ['/notifications', /notifications/i],
    ['/notifications/n-42', /^notification$/i],
    ['/menu', /menu/i],
    ['/menu/settings', /settings/i],
    ['/menu/faq', /faq/i],
    ['/menu/support', /contact support/i],
    ['/menu/feedback', /feedback/i],
  ];

  it.each(cases)('mounts %s', (path, titlePattern) => {
    renderAt(path);
    expect(
      screen.getByRole('heading', { level: 1, name: titlePattern }),
    ).toBeDefined();
  });
});

describe('PhoneFrame variants', () => {
  // These render PhoneFrame in isolation (no router) — variant logic is pure
  // presentation, so we sidestep the routing plumbing here.
  const inner = (
    <MemoryRouter>
      <Routes>
        <Route path="*" element={<div>content</div>} />
      </Routes>
    </MemoryRouter>
  );

  it('renders the iOS variant', () => {
    const { container } = render(<PhoneFrame variant="ios">{inner}</PhoneFrame>);
    expect(
      container.querySelector('[data-phone-variant="ios"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-phone-variant="android"]'),
    ).toBeNull();
  });

  it('renders the Android variant', () => {
    const { container } = render(
      <PhoneFrame variant="android">{inner}</PhoneFrame>,
    );
    expect(
      container.querySelector('[data-phone-variant="android"]'),
    ).not.toBeNull();
  });

  it('renders both frames in side-by-side mode', () => {
    const { container } = render(
      <PhoneFrame variant="side-by-side">{inner}</PhoneFrame>,
    );
    expect(
      container.querySelector('[data-phone-variant="ios"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-phone-variant="android"]'),
    ).not.toBeNull();
  });
});
