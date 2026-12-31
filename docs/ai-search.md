# Checking AI search and lead attribution

## Discovery

Run `npm run seo:health` to check live pages. For an isolated build, run `npm run build`, start the site with `npm start -- -H 127.0.0.1` and run `BASE_URL=http://127.0.0.1:3000 npm run seo:health` in another terminal. The local test expects indexing protection and disabled Ads. The live check rejects redirects, noindex and snippet restrictions.

Each public page needs one server-rendered WebPage entity, a canonical URL, one H1 and a title and description within the 60 and 160 character limits. Keep service links visible inside the main content. The audit compares sets of consecutive five-word phrases across the pages. The 40% review threshold is an editorial check for this site, not a Google ranking rule.

For reach, filter production requests to the canonical www host, verified bots, HTTP 200 responses and paths in the sitemap. Group by crawler and count distinct paths. Keep OAI-SearchBot separate from GPTBot and user-initiated requests. Compare equal windows. No recorded request in a short period does not establish a block. Use [Google URL Inspection](https://support.google.com/webmasters/answer/9012289) to confirm indexing separately.

## Measurement in the existing GA4 property

- Look for event names starting with `ai_referral_` in Events. Each recognized landing emits one event named for a known provider, such as `ai_referral_chatgpt` or `ai_referral_perplexity`. Its name is usable without custom dimensions.
- A single recognized `utm_source` takes priority over the exact HTTPS referrer hostname. Paid click identifiers and explicit paid campaign media suppress credit. Direct visits, unrecognized sources and ordinary Google or Bing searches are left unclassified. A campaign tag is a signal, not independently verified provenance.
- In Explore, create a session segment including an `ai_referral_*` event using the **begins with** condition and the prefix `ai_referral_`. Count `generate_lead` and `booking_complete` in those sessions. A phone click signals intent. It does not prove a completed call. `booking_scheduler_load` means the Tekmetric iframe painted. `booking_start` means the visitor first focused that scheduler. A booking start is separate from a confirmed booking.
- The existing lead and booking events also carry `ai_source` and `ai_signal` for up to 30 minutes within the same document, including client-side navigation. These two values live in memory only. A reload or full document navigation clears them. GA4 requires [event-scoped custom dimensions](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters) for parameter breakdowns in reports.
- A customer can optionally answer a single question after the contact form is accepted. `discovery_ai_assistant` is self-reported. Other choices are `discovery_search`, `discovery_referral`, `discovery_returning` and `discovery_other`. These responses can overlap with measured referrals. Do not add the two counts together or treat either as a new conversion.

The new events go only to the existing analytics destination. New event fields exclude raw referrer links, query strings and form contents. No new cookies or storage are needed. Test with a mocked tag and simulated form receipts to avoid sending synthetic leads or conversions to production.
