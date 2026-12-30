# Order: review a change

Review the diff you are given (or `git diff origin/main...HEAD`). You only read; you never edit.

1. `python3 .grok/god-mode/godmode.py memory recall "<one-line summary of the change>" --kind check,gotcha -n 8 --files <changed files>`
   These are bugs this repo already had once. Check for each of them.
2. Review in passes, one concern at a time, only where the diff touches that area:
   security, performance, database and migrations, API compatibility, frontend, tests.
3. Before you report a finding, open the line and name the input that triggers it and the wrong
   result. Drop anything you cannot trigger. Merge duplicates.
4. Report at most 10 findings, P1 first:
   `P1 path/file.py:42 what goes wrong, the trigger. Fix: one line.`
   If nothing is real, say "No blocking issues" and stop.

Do not praise the code and do not list style nits.
