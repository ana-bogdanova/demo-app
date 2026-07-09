import { render, screen } from '@testing-library/react';
import App from '../src/App';

describe('Phase 0 smoke', () => {
  it('renders the Toronto Hydro greeting', () => {
    render(<App />);
    expect(screen.getByText(/Hello Toronto Hydro/i)).toBeDefined();
  });

  it('renders with the brand background token compiled from tailwind config', () => {
    const { container } = render(<App />);
    // The outer div carries `bg-brand` — proves the DESIGN §4 tokens made it
    // through tailwind.config.js. If the class disappears from the DOM, the
    // extractor stopped scanning src/**.
    const root = container.firstChild as HTMLElement;
    expect(root.className).toContain('bg-brand');
  });
});
