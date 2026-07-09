import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier B smoke #3 per BUILDPLAN Phase 3: support form submits to a
// confirmation screen (no persistence). Validation shows an error when
// required fields are missing.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('support form', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('submitting a filled form shows the confirmation with a ticket reference', () => {
    renderAt('/menu/support');

    fireEvent.change(screen.getByLabelText(/subject/i), {
      target: { value: 'Wrong incentive on July 5 event' },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Only $2.10 credited but the event showed $4.20.' },
    });

    fireEvent.click(screen.getByRole('button', { name: /submit request/i }));

    expect(screen.getByText(/request received/i)).toBeDefined();
    // Reference label + a TH- prefixed monospace ticket ref.
    expect(screen.getByText(/reference/i)).toBeDefined();
    expect(screen.getByText(/^TH-/)).toBeDefined();
  });

  it('submitting with empty fields surfaces a validation error and stays on the form', () => {
    renderAt('/menu/support');
    fireEvent.click(screen.getByRole('button', { name: /submit request/i }));

    const alert = screen.getByRole('alert');
    expect(alert.textContent).toMatch(/fill in every field/i);
    // Still on the form — the submit button is present, the confirmation
    // heading is not.
    expect(
      screen.getByRole('button', { name: /submit request/i }),
    ).toBeDefined();
    expect(screen.queryByText(/request received/i)).toBeNull();
  });
});
