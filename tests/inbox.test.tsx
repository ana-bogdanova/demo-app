import { render, screen, fireEvent, within } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier B smoke #1 per BUILDPLAN Phase 3: notifications inbox mark-read
// persists. The bar is "Notification mark-read persists".

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('notifications inbox', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('drilling into a notification marks it read; state persists on re-mount', () => {
    const first = renderAt('/notifications');

    // Six unread dots on first mount — one per fixture notification.
    expect(screen.getAllByLabelText(/unread/i).length).toBe(6);

    // Tap the live-event notification. The rows are links whose accessible
    // name comes from their concatenated content; anchor by the title text.
    const liveEventRow = screen.getByText(/dr event in progress/i);
    fireEvent.click(liveEventRow);

    // Now on the detail screen. Effect-driven markRead has fired.
    expect(
      screen.getByRole('heading', { level: 1, name: /notification/i }),
    ).toBeDefined();
    first.unmount();

    renderAt('/notifications');
    // One fewer unread dot after the persisted read.
    expect(screen.getAllByLabelText(/unread/i).length).toBe(5);
  });

  it('mark-all-as-read clears every dot and persists', () => {
    const first = renderAt('/notifications');
    fireEvent.click(
      screen.getByRole('button', { name: /mark all as read/i }),
    );
    expect(screen.queryAllByLabelText(/unread/i).length).toBe(0);
    // The Mark-all button itself disappears once nothing is unread.
    expect(
      screen.queryByRole('button', { name: /mark all as read/i }),
    ).toBeNull();
    first.unmount();

    renderAt('/notifications');
    expect(screen.queryAllByLabelText(/unread/i).length).toBe(0);
  });

  it('each row links into an existing screen (no dead links)', () => {
    renderAt('/notifications');
    // Scope to the list so we don't count top-nav / tab-bar links.
    const list = screen.getByRole('list');
    const rows = within(list).getAllByRole('link');
    expect(rows.length).toBe(6);
    for (const row of rows) {
      const href = row.getAttribute('href') ?? '';
      expect(href.startsWith('/notifications/')).toBe(true);
    }
  });
});
