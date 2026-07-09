import { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { strings } from '../strings';

// Two-step confirmation dialog per BUILDPLAN "Withdraw-consent dialog requires
// explicit second confirmation". Rationale: withdrawing consent unenrols the
// customer from the whole program (see appState.withdrawConsent) — that's a
// bigger deal than opting out of one event, so we make the user tick a box
// before the confirm button lights up. Prevents accidental defense-day taps.
type WithdrawConsentDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function WithdrawConsentDialog({
  open,
  onClose,
  onConfirm,
}: WithdrawConsentDialogProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  return (
    <Transition
      show={open}
      as={Fragment}
      afterLeave={() => setAcknowledged(false)}
    >
      <Dialog onClose={onClose} className="relative z-50">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-150"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-end sm:items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 translate-y-2"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-2"
          >
            <Dialog.Panel className="w-full max-w-sm bg-surface rounded-lg shadow-lg p-5 space-y-4">
              <div className="flex items-start gap-2">
                <ExclamationTriangleIcon
                  className="w-6 h-6 text-danger flex-none"
                  aria-hidden="true"
                />
                <Dialog.Title className="text-base font-semibold text-ink">
                  {strings.settings.dialog.title}
                </Dialog.Title>
              </div>
              <Dialog.Description className="text-sm text-ink-muted">
                {strings.settings.dialog.body}
              </Dialog.Description>

              <label className="flex items-start gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  // Native checkbox — Headless UI Switch would look nicer but
                  // "I understand" boxes read as checkboxes to users and to
                  // screen readers alike; don't reinvent them.
                  className="mt-0.5 h-4 w-4 rounded border-line-soft text-brand focus:ring-brand"
                />
                <span>
                  I understand this ends my program enrolment.
                </span>
              </label>

              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="button"
                  onClick={onConfirm}
                  disabled={!acknowledged}
                  className="w-full py-3 rounded-md bg-danger text-white font-medium focus:outline-none focus:ring-2 focus:ring-danger focus:ring-offset-2 disabled:bg-line disabled:cursor-not-allowed"
                >
                  {strings.settings.dialog.confirm}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
                >
                  {strings.settings.dialog.cancel}
                </button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
