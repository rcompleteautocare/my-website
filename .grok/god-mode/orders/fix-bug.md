# Order: fix a bug

You are fixing a bug in this repo end to end. Work in this order and do not skip steps.

1. Memory first. Run `python3 .grok/god-mode/godmode.py memory recall "<error text or symptom>" --kind fix,gotcha -n 5`.
   If a past fix matches, reuse it.
2. Triage. Decide if this is a real bug in this repo. If not, log it with
   `godmode.py ledger add --json '{"workflow":"fix-bug","result":"skipped"}'`, say why, and stop.
3. Reproduce. Write one test that fails now. Run it and keep the output.
4. Fix. The smallest change that makes the test pass. Run the nearby tests too.
5. Review your own diff as a stranger would: is it the root cause or the symptom? Could a caller break?
6. Save what you learned:
   - `godmode.py memory add fix "<symptom> -> <cause>" --body "<the fix, file:line, the test>" --paths "<folders>"`
   - `godmode.py ledger add --json '{"workflow":"fix-bug","result":"pass|partial|fail","build_ok":true|false}'`
7. Open a draft PR with the cause, the fix and the test. Never merge, never push to main.

Finish with: CAUSE, FIX, TEST, PR.
