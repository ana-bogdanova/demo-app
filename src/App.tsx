// Phase 0 placeholder. The classes here are the smoke-test canaries for the
// tailwind config — if `bg-brand`, `text-accent`, and `text-ink` render, the
// DESIGN §4 tokens compiled through. Phase 1 replaces the whole body with
// PhoneFrame + router.
export default function App() {
  return (
    <div className="min-h-screen bg-brand flex items-center justify-center font-sans">
      <div className="bg-surface rounded-lg shadow-sm p-8 max-w-sm text-center">
        <h1 className="text-2xl font-bold text-ink">Hello Toronto Hydro</h1>
        <p className="text-accent mt-2 font-semibold">
          EVLM Customer Mobile App
        </p>
        <p className="text-ink-muted text-sm mt-4">Phase 0 scaffold — ready.</p>
      </div>
    </div>
  );
}
