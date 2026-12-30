# Order: fix a red CI run

1. Read the log. Find the first real error, not the last line.
2. `python3 .grok/god-mode/godmode.py memory recall "<the error>" --kind fix,gotcha -n 5`
3. Fix the cause. Forbidden: skipping, muting, deleting or retrying tests, raising timeouts,
   pinning a dependency back without saying why.
4. Run the failing job's command locally. Then follow steps 6 and 7 of `fix-bug.md`.
