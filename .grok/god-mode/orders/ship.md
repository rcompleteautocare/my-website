# Order: ship a change

1. `python3 .grok/god-mode/godmode.py memory recall "<task>" -n 8` and read `.grok/rules/learned.md`.
2. Write a short plan: files, tests, the test command, risks, size S/M/L.
3. Attack your own plan: read the files it names and check every assumption. Fix the plan.
4. Build it. Write the tests. Run them. Never skip or loosen a test.
5. Review the diff using `.grok/god-mode/orders/review.md`, then fix what is real.
6. Save: lessons with `godmode.py learn add`, notable decisions with `memory add decision`, and
   `godmode.py ledger add --json '{"workflow":"ship-it","result":"pass|partial|fail","build_ok":true|false}'`.
7. Open a draft PR. Never merge.
