# Order: morning report

1. Run `python3 .grok/god-mode/godmode.py report --since "24 hours ago"` and
   `python3 .grok/god-mode/godmode.py dashboard`.
2. List open draft PRs from agents: `gh pr list --draft --limit 10`.
3. Write at most 10 lines: what shipped, what waits for a merge (with links), what broke, what
   the agents learned, and the one change to make today.
