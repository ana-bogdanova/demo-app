import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier A flow #1 per BUILDPLAN Phase 2: event detail → opt-out (with dialog)
// → persisted "Opted out" pill on re-mount. The bar for done is "Opt-out from
// event detail changes the event's StatusPill to 'Opted out'; persists across
// reload".

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('opt-out flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('opens the dialog, confirms opt-out, and shows the Opted out pill', () => {
    renderAt('/events/evt-2026-07-09-live');

    // The event detail screen mounts with an "In progress" pill; no user
    // outcome yet.
    expect(screen.getAllByText(/in progress/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /opt out of this event/i }));

    // Headless UI Dialog renders with role="dialog".
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeDefined();

    // The dialog's confirm button uses the "Opt out" label. Scope to the
    // dialog to avoid matching the "Opt out of this event" trigger button.
    const confirm = screen.getByRole('button', { name: /^opt out$/i });
    fireEvent.click(confirm);

    // Pill updates and the terminal-state card appears.
    expect(screen.getAllByText(/opted out/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/you.?re opted out of this event/i),
    ).toBeDefined();
  });

  it('persists the opt-out across a re-mount', () => {
    // First mount: opt out.
    const first = renderAt('/events/evt-2026-07-09-live');
    fireEvent.click(
      screen.getByRole('button', { name: /opt out of this event/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: /^opt out$/i }));
    first.unmount();

    // Second mount: state must hydrate from localStorage and render the pill
    // in the "Opted out" state on first paint.
    renderAt('/events/evt-2026-07-09-live');
    expect(screen.getAllByText(/opted out/i).length).toBeGreaterThan(0);
  });
});
