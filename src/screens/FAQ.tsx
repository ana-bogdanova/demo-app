import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { strings } from '../strings';

// PRD §4 story 9. Headless UI Disclosure per DESIGN §3 mapping — gets us
// keyboard support, correct aria-expanded on the button, and no external
// state management. Content pulls from strings.faq.items (Ana-reviewed copy
// per PRD §4 copy plan).
export function FAQ() {
  return (
    <Screen title={strings.screens.faq} showBack>
      <div className="p-4 space-y-3">
        <p className="text-sm text-ink-muted">{strings.faq.lead}</p>

        <ul className="bg-surface rounded-lg shadow-sm divide-y divide-line-soft overflow-hidden">
          {strings.faq.items.map((item) => (
            <li key={item.q}>
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex items-center justify-between w-full px-4 py-3 text-left min-h-[56px] hover:bg-surface-alt focus:outline-none focus:ring-2 focus:ring-brand focus:ring-inset">
                      <span className="text-base font-medium text-ink pr-2">
                        {item.q}
                      </span>
                      <ChevronDownIcon
                        className={`w-5 h-5 flex-none text-line transition-transform duration-150 ${
                          open ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-4 pb-4 -mt-1 text-sm text-ink-muted">
                      {item.a}
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
