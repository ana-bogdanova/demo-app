import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// PRD §4 story 10 (contact customer care) + §5 no-backend explicitly. Form
// submits into a confirmation view showing a fake ticket ref. No persistence,
// no fetch — the RFP asked for the *ability* to reach out and the *log &
// respond* commitment; we deliver both surfaces.

type Category = 'billing' | 'enrolment' | 'equipment' | 'other';
const CATEGORIES: Category[] = ['billing', 'enrolment', 'equipment', 'other'];

type SubmittedTicket = {
  ref: string;
  category: Category;
  subject: string;
  message: string;
};

// Deterministic ref generator — TH- prefix + short hash of the timestamp so
// the panel sees a plausible ticket ID rather than "abc123". Six digits is
// short enough to read out on the walkthrough.
function generateRef(): string {
  const stamp = Date.now().toString().slice(-6);
  return `TH-${stamp}`;
}

export function Support() {
  const [category, setCategory] = useState<Category>('billing');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);

  if (submitted) {
    return (
      <Screen title={strings.screens.support} showBack>
        <div className="p-4 space-y-4">
          <Card className="bg-brand-tint">
            <div className="flex items-start gap-2">
              <CheckCircleIcon
                className="w-6 h-6 text-brand flex-none"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-lg font-semibold text-brand">
                  {strings.support.confirmedTitle}
                </h2>
                <p className="text-sm text-ink mt-1">
                  {strings.support.confirmedBody}
                </p>
                <p className="text-sm text-ink mt-2">
                  {strings.support.confirmedTicketPrefix}:{' '}
                  <span className="font-mono font-medium">
                    {submitted.ref}
                  </span>
                </p>
              </div>
            </div>
          </Card>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setSubject('');
              setMessage('');
              setError(null);
            }}
            className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.support.confirmedNewRequest}
          </button>
          <Link
            to="/menu"
            className="w-full block text-center py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.screens.menu}
          </Link>
        </div>
      </Screen>
    );
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError(strings.support.validationRequired);
      return;
    }
    setSubmitted({
      ref: generateRef(),
      category,
      subject: subject.trim(),
      message: message.trim(),
    });
  };

  return (
    <Screen title={strings.screens.support} showBack>
      <div className="p-4 space-y-4">
        <p className="text-sm text-ink-muted">{strings.support.lead}</p>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <Card>
            <fieldset>
              {/* Real <legend> for the category radios — DESIGN §5 "every
                  input has a real label; never placeholder-as-label". */}
              <legend className="text-sm font-medium text-ink">
                {strings.support.categoryLabel}
              </legend>
              <div className="mt-2 space-y-2">
                {CATEGORIES.map((c) => (
                  <label
                    key={c}
                    className="flex items-center gap-3 text-base text-ink cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={c}
                      checked={category === c}
                      onChange={() => setCategory(c)}
                      className="w-4 h-4 text-brand border-line focus:ring-brand"
                    />
                    {strings.support.categories[c]}
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>

          <Card>
            <label
              className="block text-sm font-medium text-ink"
              htmlFor="subject"
            >
              {strings.support.subjectLabel}
            </label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={strings.support.subjectPlaceholder}
              className="mt-1 w-full rounded-md border border-line-soft px-3 py-2 text-base text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0"
            />
            <label
              className="block text-sm font-medium text-ink mt-4"
              htmlFor="message"
            >
              {strings.support.messageLabel}
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={strings.support.messagePlaceholder}
              className="mt-1 w-full rounded-md border border-line-soft px-3 py-2 text-base text-ink focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-0"
            />
          </Card>

          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-md bg-brand text-white font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.support.submit}
          </button>
        </form>
      </div>
    </Screen>
  );
}
