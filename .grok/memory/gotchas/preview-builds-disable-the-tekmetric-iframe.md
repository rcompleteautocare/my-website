---
title: Preview builds disable the Tekmetric iframe
kind: gotcha
paths: [app/book/**, lib/deployment.ts, next.config.ts]
created: 2026-12-31
last_used: 2026-12-31
hits: 0
count: 1
---

RC_LIVE_BUILD is only 1 when VERCEL_ENV=production. Local /book screenshots of the scheduler need a live-flagged build; CI uses the preview build.
