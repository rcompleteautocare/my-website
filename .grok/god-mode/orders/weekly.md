# Order: weekly self-improvement

1. `python3 .grok/god-mode/godmode.py memory gc` then `memory index`.
2. `python3 .grok/god-mode/godmode.py tune`. If a suggestion is backed by at least 8 runs, run `tune --apply`.
3. Read `.grok/rules/learned.md`. Merge rules that say the same thing, delete ones the code no
   longer needs (edit the files in `.grok/memory/lessons/`), then `godmode.py learn rules`.
4. Commit only `.grok/` changes on a branch `god-mode/weekly-<date>` and open a draft PR titled
   "god mode: weekly memory and tuning". Never touch product code in this order.
