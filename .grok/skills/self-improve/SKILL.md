---
name: self-improve
description: Turn what went wrong into rules, checks and cheaper model choices. Use after a failed run, a bug that reached review, a correction from the human, or once a week.
when-to-use: learn from this, don't do that again, retro, why did this fail, make it smarter
metadata:
  author: choopyplug1
  short-description: The loop that makes the team better every week
---

# Self-improve

The loop, in four places:

1. **After every workflow** the scribe logs the run and saves lessons, fixes and checks.
2. **A lesson seen twice** becomes a rule in `.grok/rules/learned.md` (max 25, strongest first).
3. **A confirmed review finding** becomes a check that future reviews of those files run.
4. **Weekly**, `/self-improve` reads the run log: `godmode.py tune` moves the build step to a
   cheaper model when builds keep passing, to a stronger one when they keep failing, skips the
   plan check where it never finds anything, and turns off reviewers that never confirm a finding.

When the human corrects you, save it at once:

```bash
python3 .grok/god-mode/godmode.py learn add "<the instruction, as a rule>" --evidence "<what happened>"
```

Good lesson: "API handlers return errors through errors.respond(), never raw dicts."
Bad lesson: "Be careful with errors." (not an instruction, not specific to this repo)
