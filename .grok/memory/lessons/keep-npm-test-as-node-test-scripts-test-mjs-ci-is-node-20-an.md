---
title: Keep npm test as node --test scripts/*.test.mjs; CI is Node 20 and switching the default test command to tsx breaks existing .mjs named ESM imports.
kind: lesson
paths: [.github/workflows/ci.yml, package.json, scripts/*.test.mjs]
created: 2027-01-01
last_used: 2027-01-01
hits: 0
count: 2
source: weekly-2027-01-01
---

PR #65 first made inventory tests depend on TypeScript imports, then changed npm test to node --import tsx --test. Local Node 24 passed; GitHub CI Node 20 failed with SyntaxError on named exports from lib/ai-referral.js, lib/junk-paths.js and lib/login-throttle.js. Fixed by restoring the original test command and rewriting inventory tests to read source files.

Also seen (2027-01-01): Same PR #65 CI run 52650017116: npm test failed on Node 20 after the tsx switch. Commit ba05e81 restored node --test scripts/*.test.mjs.
