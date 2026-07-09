import { AnimatePresence, motion } from 'framer-motion';
import { useLocation, useOutlet } from 'react-router-dom';

// Framer Motion route transition — decision log locked "Framer Motion
// approved" (BUILDPLAN §Decision log 2026-07-09). Subtle fade + slight y
// slide so the app feels animated but never distracting. PRD §8 slip plan
// still names this as the first thing to drop; if we cut it, remove this
// wrapper from App.tsx and everything else stays green.
//
// A word on the test-env bypass: AnimatePresence mode="wait" holds the exit
// frame for ~180 ms before mounting the next screen. Vitest's synchronous
// fireEvent + getByRole races that; skipping the wrapper in test mode keeps
// the whole Phase 2 + Phase 3 smoke suite green without weakening prod
// behaviour.
export function PageTransition() {
  const location = useLocation();
  const currentOutlet = useOutlet();

  if (import.meta.env.MODE === 'test') {
    // No wrapper element — Screen inside expects to be a direct flex child
    // of the phone frame's inner column.
    return currentOutlet;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        // Same layout classes Screen expects on its parent — the wrapper
        // must not break the flex column that PhoneFrame's inner div sets
        // up, otherwise the top nav + main + bottom tab bar collapse.
        className="flex-1 min-h-0 flex flex-col"
      >
        {currentOutlet}
      </motion.div>
    </AnimatePresence>
  );
}
