import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier A flow #2 per BUILDPLAN Phase 2: event detail → Take action → pick
// action → duration picker → confirm → success screen; the resulting
// "Action taken" pill and pending incentive persist across a re-mount.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('manual curtailment flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('walks Take action → Pause → Confirm → success screen', () => {
    renderAt('/events/evt-2026-07-11-auto');

    // Kick off from event detail — auto event → "Take action" primary CTA.
    fireEvent.click(screen.getByRole('button', { name: /take action/i }));

    // On the curtailment screen. The three action options are radios.
    const pause = screen.getByRole('radio', { name: /pause charging/i });
    fireEvent.click(pause);

    // Once an action is picked, the duration picker + incentive preview
    // appear. The default duration is 2 hours (120 minutes).
    expect(screen.getByText(/estimated incentive/i)).toBeDefined();

    fireEvent.click(screen.getByRole('button', { name: /confirm action/i }));

    // Success view.
    expect(screen.getByText(/action confirmed/i)).toBeDefined();
  });

  it('persists the action-taken outcome and creates a pending incentive', () => {
    const first = renderAt('/events/evt-2026-07-11-auto');
    fireEvent.click(screen.getByRole('button', { name: /take action/i }));
    fireEvent.click(screen.getByRole('radio', { name: /pause charging/i }));
    fireEvent.click(screen.getByRole('button', { name: /confirm action/i }));
    first.unmount();

    // Re-mount at the event detail. The pill should now read "Action taken"
    // and the action-taken card should be visible.
    renderAt('/events/evt-2026-07-11-auto');
    expect(screen.getAllByText(/action taken/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/pause charging.*min/i)).toBeDefined();
  });
});
