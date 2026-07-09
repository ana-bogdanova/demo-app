import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier B smoke #2 per BUILDPLAN Phase 3: incentive ledger tabs switch and
// each pending entry drills to its source event.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('incentives ledger', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('switching to Paid shows the paid-history rows', () => {
    renderAt('/incentives');

    fireEvent.click(screen.getByRole('tab', { name: /^paid$/i }));

    // Paid entries in the seed carry "Automatic dispatch" rows.
    expect(screen.getAllByText(/automatic dispatch/i).length).toBeGreaterThan(0);
    // Paid-on line appears on paid rows.
    expect(screen.getAllByText(/paid on/i).length).toBeGreaterThan(0);
  });

  it('curtailment adds a pending row that drills to its source event', () => {
    // Prime a pending row through the Tier A flow: pick an upcoming auto
    // event → Take action → Pause → Confirm.
    const first = renderAt('/events/evt-2026-07-11-auto');
    fireEvent.click(screen.getByRole('button', { name: /take action/i }));
    fireEvent.click(screen.getByRole('radio', { name: /pause charging/i }));
    fireEvent.click(screen.getByRole('button', { name: /confirm action/i }));
    first.unmount();

    // Ledger should now show a Pending row with the paused-charging action.
    renderAt('/incentives');
    fireEvent.click(screen.getByRole('tab', { name: /^pending$/i }));
    expect(screen.getAllByText(/paused charging/i).length).toBeGreaterThan(0);

    // Drill to source: the row is a link to the event detail screen.
    const openLinks = screen.getAllByText(/open source event/i);
    fireEvent.click(openLinks[0]);
    expect(
      screen.getByRole('heading', { level: 1, name: /^event$/i }),
    ).toBeDefined();
  });
});
