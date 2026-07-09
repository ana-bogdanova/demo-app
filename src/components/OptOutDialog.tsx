import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { strings } from '../strings';

// Headless UI Dialog per DESIGN §3 mapping (opt-out confirmation). Headless UI
// handles focus trap, Esc-to-close, and aria-modal for free — that's the whole
// reason we're using it (DESIGN §5 keyboard-navigable a11y floor).
type OptOutDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export function OptOutDialog({ open, onClose, onConfirm }: OptOutDialogProps) {
  return (
    <Transition show={open} as={Fragment}>
      <Dialog onClose={onClose} className="relative z-50">
        {/* Full-viewport backdrop; z-50 keeps us over TopNavBar and banner. */}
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
              <Dialog.Title className="text-base font-semibold text-ink">
                {strings.optOut.dialogTitle}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-ink-muted">
                {strings.optOut.dialogBody}
              </Dialog.Description>
              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={onConfirm}
                  // Danger variant — opting out is destructive w.r.t. the
                  // event's incentive, so the confirm button reads red.
                  className="w-full py-3 rounded-md bg-danger text-white font-medium focus:outline-none focus:ring-2 focus:ring-danger focus:ring-offset-2"
                >
                  {strings.optOut.confirm}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
                >
                  {strings.optOut.cancel}
                </button>
              </div>
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
