import { render, screen, fireEvent } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../src/router';

// Tier A flow #4 per BUILDPLAN Phase 2: change participation level; withdraw
// consent through a two-step confirmation. The "explicit second confirmation"
// requirement lives on the WithdrawConsentDialog checkbox.

function renderAt(path: string) {
  const testRouter = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={testRouter} />);
}

describe('Settings — participation and consent', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('changes the participation level and persists across a re-mount', () => {
    const first = renderAt('/menu/settings');

    // Default is 'automatic'. Switch to behavioural.
    const behavioural = screen.getByRole('radio', {
      name: /behavioural.*notify-only/i,
    });
    fireEvent.click(behavioural);
    expect(behavioural.getAttribute('aria-checked')).toBe('true');
    first.unmount();

    renderAt('/menu/settings');
    const persisted = screen.getByRole('radio', {
      name: /behavioural.*notify-only/i,
    });
    expect(persisted.getAttribute('aria-checked')).toBe('true');
  });

  it('withdraw consent requires the second acknowledgement before the confirm button enables', () => {
    renderAt('/menu/settings');

    fireEvent.click(screen.getByRole('button', { name: /withdraw consent/i }));
    // Dialog open — confirm button starts disabled per the "explicit second
    // confirmation" requirement.
    const confirm = screen.getByRole('button', {
      name: /yes, withdraw consent/i,
    });
    expect(confirm.hasAttribute('disabled')).toBe(true);

    // Tick the "I understand" checkbox to enable the confirm.
    const ack = screen.getByRole('checkbox', {
      name: /i understand this ends my program enrolment/i,
    });
    fireEvent.click(ack);
    expect(confirm.hasAttribute('disabled')).toBe(false);

    fireEvent.click(confirm);
    // Post-withdraw state: "Consent withdrawn" banner + Restore consent
    // button available.
    expect(screen.getByText(/consent withdrawn/i)).toBeDefined();
    expect(
      screen.getByRole('button', { name: /restore consent/i }),
    ).toBeDefined();
  });
});
