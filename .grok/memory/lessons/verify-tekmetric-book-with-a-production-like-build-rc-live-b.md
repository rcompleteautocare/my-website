---
title: Verify Tekmetric /book with a production-like build: RC_LIVE_BUILD is 1 only when VERCEL_ENV=production, and preview or local builds disable the iframe.
kind: lesson
paths: [app/book/**, lib/deployment.ts, next.config.ts]
created: 2027-01-01
last_used: 2027-01-01
hits: 0
count: 2
source: weekly-2027-01-01
---

PR #68 implementation and the independent PR #68 review both had to rebuild with VERCEL_ENV=production because preview CSP sets frame-src none and the page shows Preview only — online booking disabled.

Also seen (2027-01-01): PR #69 mobile booking work hit the same preview-build gate again while checking the scheduler on phones; local screenshots of the live iframe needed a live-flagged build.
