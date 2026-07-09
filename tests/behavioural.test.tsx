import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier A flow #3 per BUILDPLAN Phase 2: behavioural DR event → confirm or
// decline. RFP §Notifications "Manual participation workflows" — the notify-
// only path is a distinct bullet, so it gets its own screen.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('behavioural event flow', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('confirm participation records the outcome and shows the confirmation card', () => {
    renderAt('/events/evt-2026-07-10-behavioural/behavioural');

    fireEvent.click(
      screen.getByRole('button', { name: /confirm participation/i }),
    );

    expect(screen.getByText(/participation confirmed/i)).toBeDefined();
  });

  it('decline records the outcome and shows the decline card', () => {
    renderAt('/events/evt-2026-07-10-behavioural/behavioural');

    fireEvent.click(screen.getByRole('button', { name: /^decline$/i }));

    expect(screen.getByText(/decline recorded/i)).toBeDefined();
  });

  it('persists the confirmed outcome across re-mount and pill reflects it on event detail', () => {
    const first = renderAt('/events/evt-2026-07-10-behavioural/behavioural');
    fireEvent.click(
      screen.getByRole('button', { name: /confirm participation/i }),
    );
    first.unmount();

    renderAt('/events/evt-2026-07-10-behavioural');
    // Event detail header pill shows "Participated" for a confirmed outcome.
    expect(screen.getAllByText(/participated/i).length).toBeGreaterThan(0);
  });
});
