import { RATING, REVIEW_COUNT } from "@/lib/rating";
import { PLACE_ID } from "@/lib/place";
import { safeEqual } from "@/lib/safe-equal";

// Never cache: this is an on-demand, weekly drift check.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const PLACES_ENDPOINT = "https://places.googleapis.com/v1/places";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// Ratings carry one decimal; treat a >= 0.05 gap as a real change.
const RATING_DRIFT_THRESHOLD = 0.05;
// New reviews arrive most weeks; only alert once the count is off by this many.
const COUNT_DRIFT_THRESHOLD = 3;
const WEBHOOK_TIMEOUT_MS = 10_000;

type NotifyResult = { sent: true } | { sent: false; reason: string };

// ntfy shows the Title header as the notification title. Header values must be
// ASCII, so keep these plain.
const ALERT_TITLES = {
  drift: "Rating drift detected",
  check_failed: "Rating drift check broken",
} as const;

// POSTs an alert to an ntfy topic (DRIFT_WEBHOOK_URL, e.g.
// https://ntfy.sh/<topic>): plain-text body, title in the "Title" header.
// Never throws: a missing DRIFT_WEBHOOK_URL, a non-2xx response, a network
// error, or a timeout all come back as { sent: false, reason } so the caller
// can fail the cron run instead of reporting success for an alert nobody
// received.
async function notifyOwner(
  type: keyof typeof ALERT_TITLES,
  message: string,
): Promise<NotifyResult> {
  const webhookUrl = process.env.DRIFT_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn("rating-drift: DRIFT_WEBHOOK_URL not set; alert not pushed.", message);
    return { sent: false, reason: "notify_not_configured" };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Title: ALERT_TITLES[type],
      },
      body: message,
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("rating-drift: webhook POST failed", res.status, text);
      return { sent: false, reason: `webhook_failed_${res.status}` };
    }

    return { sent: true };
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    console.error("rating-drift: webhook POST threw", err);
    return { sent: false, reason: timedOut ? "webhook_timeout" : "webhook_error" };
  }
}

// Reports a broken check (misconfiguration or Places API failure) to the
// webhook so it is not silent. The HTTP status of the route is unchanged by
// whether this is delivered — the run already fails on its own status.
function notifyCheckFailed(error: string, message: string, detail?: string) {
  const lines = [message, `Error: ${error}`];
  if (detail) lines.push(`Detail: ${detail}`);
  return notifyOwner("check_failed", lines.join("\n"));
}

export async function GET(req: Request) {
  // No webhook alert for this one: it runs before authentication, so alerting
  // here would let any anonymous request trigger webhook POSTs.
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    console.error("rating-drift: missing CRON_SECRET env var");
    return json({ error: "Server misconfigured: CRON_SECRET missing" }, 500);
  }

  const auth = req.headers.get("authorization") ?? "";
  // Constant-time comparison so response timing cannot be used to guess the secret.
  if (!safeEqual(auth, `Bearer ${cronSecret}`)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const apiKey = process.env.PLACES_API_KEY;
  if (!apiKey) {
    console.error("rating-drift: missing PLACES_API_KEY env var");
    const notify = await notifyCheckFailed(
      "places_api_key_missing",
      "Rating drift check is broken: PLACES_API_KEY is not set, so the live Google rating cannot be read.",
    );
    return json({ error: "Server misconfigured: PLACES_API_KEY missing", notify }, 500);
  }

  const placeId = process.env.PLACES_PLACE_ID || PLACE_ID;
  if (!placeId || placeId === "REPLACE_WITH_PLACE_ID") {
    console.warn("rating-drift: PLACE_ID not configured; skipping check.");
    const notify = await notifyCheckFailed(
      "place_id_not_configured",
      "Rating drift check is skipped: no Google Place ID is configured.",
    );
    return json({ ok: true, skipped: "place_id_not_configured", notify });
  }

  let live: { rating?: number; userRatingCount?: number };
  try {
    const res = await fetch(`${PLACES_ENDPOINT}/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Places API ${res.status}: ${text}`);
    }

    live = await res.json();
  } catch (err) {
    console.error("rating-drift: Places API request failed", err);
    const detail = (err instanceof Error ? err.message : String(err)).slice(0, 500);
    const notify = await notifyCheckFailed(
      "places_api_failed",
      "Rating drift check is broken: the Google Places API request failed.",
      detail,
    );
    return json({ error: "Places API request failed", notify }, 502);
  }

  const liveRating = typeof live?.rating === "number" ? live.rating : null;
  const liveCount = typeof live?.userRatingCount === "number" ? live.userRatingCount : null;

  // A missing live value counts as drift: the check could not confirm the number.
  const ratingDrift =
    liveRating === null || Math.abs(liveRating - RATING) >= RATING_DRIFT_THRESHOLD;
  const countDrift =
    liveCount === null || Math.abs(liveCount - REVIEW_COUNT) >= COUNT_DRIFT_THRESHOLD;
  const drift = ratingDrift || countDrift;

  const site = { rating: RATING, reviewCount: REVIEW_COUNT };
  const liveValues = { rating: liveRating, userRatingCount: liveCount };

  if (!drift) {
    return json({ ok: true, drift: false, live: liveValues, site });
  }

  const message = [
    `Site shows: ${RATING} rating, ${REVIEW_COUNT} reviews`,
    `Google shows: ${liveRating ?? "?"} rating, ${liveCount ?? "?"} reviews`,
    "Update lib/rating.js to match.",
  ].join("\n");
  const notify = await notifyOwner("drift", message);

  // Intentionally NOT writing or caching the live values anywhere — the public
  // number stays the owner-confirmed constant in lib/rating.js until a human
  // updates it. This route is an internal drift alert only.
  const body = { ok: notify.sent, drift: true, message, notify, live: liveValues, site };

  // Drift that nobody was told about is a failed run, not a success: return a
  // non-2xx so the Vercel cron shows it as failed.
  if (!notify.sent) {
    return json(body, notify.reason === "notify_not_configured" ? 500 : 502);
  }

  return json(body);
}
