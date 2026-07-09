import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier B smoke #4 per BUILDPLAN Phase 3: feedback survey submits to a
// thank-you screen (no persistence). A rating is required.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('feedback survey', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('picking a rating and submitting shows the thank-you view', () => {
    renderAt('/menu/feedback');

    fireEvent.click(screen.getByRole('radio', { name: /^4 stars$/i }));
    fireEvent.click(screen.getByRole('button', { name: /submit feedback/i }));

    expect(screen.getByText(/thanks for the feedback/i)).toBeDefined();
  });

  it('submitting without a rating surfaces a validation error', () => {
    renderAt('/menu/feedback');
    fireEvent.click(screen.getByRole('button', { name: /submit feedback/i }));

    const alert = screen.getByRole('alert');
    expect(alert.textContent).toMatch(/pick a rating/i);
    expect(screen.queryByText(/thanks for the feedback/i)).toBeNull();
  });
});
