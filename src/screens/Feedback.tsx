import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { StarIcon as StarOutline } from '@heroicons/react/24/outline';
import { StarIcon as StarSolid } from '@heroicons/react/24/solid';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { strings } from '../strings';

// PRD §4 story 11 (rate + provide program feedback via in-app survey).
// Same "form → confirmation, no backend" pattern as Support. The 5-star
// picker is a plain button group — Headless UI doesn't ship a rating widget
// and rolling one in a few dozen lines is cheaper than a plugin.

const STAR_VALUES = [1, 2, 3, 4, 5] as const;
type Rating = (typeof STAR_VALUES)[number];

export function Feedback() {
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Screen title={strings.screens.feedback} showBack>
        <div className="p-4 space-y-4">
          <Card className="bg-brand-tint">
            <h2 className="text-lg font-semibold text-brand">
              {strings.feedback.thankTitle}
            </h2>
            <p className="text-sm text-ink mt-1">
              {strings.feedback.thankBody}
            </p>
          </Card>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setRating(null);
              setComment('');
              setError(null);
            }}
            className="w-full py-3 rounded-md border border-brand text-brand font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {strings.feedback.thankNewFeedback}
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
    if (rating === null) {
      setError(strings.feedback.validationRequired);
      return;
    }
    setSubmitted(true);
  };

  return (
    <Screen title={strings.screens.feedback} showBack>
      <div className="p-4 space-y-4">
        <p className="text-sm text-ink-muted">{strings.feedback.lead}</p>

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <Card>
            <p className="text-sm font-medium text-ink" id="rating-label">
              {strings.feedback.ratingLabel}
            </p>
            <p className="text-xs text-ink-muted mt-1">
              {strings.feedback.ratingHint}
            </p>
            <div
              role="radiogroup"
              aria-labelledby="rating-label"
              className="mt-3 flex items-center gap-1"
            >
              {STAR_VALUES.map((n) => {
                const selected = rating !== null && n <= rating;
                const Icon = selected ? StarSolid : StarOutline;
                return (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={strings.feedback.ratingStarLabel(n)}
                    onClick={() => setRating(n)}
                    className="p-1 rounded focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
                  >
                    <Icon
                      className={`w-8 h-8 ${
                        selected ? 'text-accent' : 'text-line'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </Card>

          <Card>
            <label
              htmlFor="comment"
              className="block text-sm font-medium text-ink"
            >
              {strings.feedback.commentLabel}
            </label>
            <textarea
              id="comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={strings.feedback.commentPlaceholder}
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
            {strings.feedback.submit}
          </button>
        </form>
      </div>
    </Screen>
  );
}
