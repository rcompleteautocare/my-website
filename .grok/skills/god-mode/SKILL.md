---
name: god-mode
description: How this repo's agent team works and which workflow to use. Read when starting any non-trivial task, when asked to ship, fix, review or improve, or when unsure which model or agent should do a step.
when-to-use: ship a feature, fix a bug, review a branch, "use god mode", which workflow, which model
metadata:
  author: choopyplug1
  short-description: The map of grok-god-mode
---

# God mode

This repo runs a team of agents with shared memory. Use the workflows instead of doing big
tasks in one long session: they split the work across models so it costs less and gets checked.

| You want to | Run |
| --- | --- |
| Build a feature or change | `/ship-it <what>` |
| Fix a bug, alert or stack trace | `/fix-bug <paste it>` |
| Review a branch before merge | `/review-squad <base branch>` |
| Make the setup smarter and cheaper | `/self-improve` (weekly) |
| Keep memory small and true | `/clean-memory` (weekly) |
| Get the morning brief and dashboard | `/morning-report` |

## Rules for every agent

1. Before a task: `python3 .grok/god-mode/godmode.py memory recall "<task>"`. Past fixes and
   gotchas are constraints, not suggestions.
2. Follow `.grok/rules/learned.md`. Those rules came from real mistakes in this repo.
3. Expensive model for the plan only. Building, scanning and reviewing run on cheap models.
4. Normal git pushes to feature branches and opening pull requests are allowed. Never merge
   or deploy, never push to main or master, and never force-push or delete a remote branch.
5. After a task, save what you learned with the `scribe` commands. One line per lesson.

## Models

`python3 .grok/god-mode/godmode.py models` shows which model runs each step and what it costs.
`models auto` picks them from `grok models`. `tune` suggests changes from real results.
