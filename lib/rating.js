// Single source of truth for our publicly displayed Google rating.
// Owner-confirmed values — update these when Google changes.
// The weekly drift check (app/api/rating-drift) POSTs an alert to the webhook
// in DRIFT_WEBHOOK_URL if the live Google numbers diverge from what's set here
// (rating off by >= 0.05, or review count off by 3 or more). It never writes
// the live values back — a human updates this file.
export const RATING = 4.8
export const REVIEW_COUNT = 134
