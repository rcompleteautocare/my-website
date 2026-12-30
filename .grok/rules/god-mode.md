# grok-god-mode

- Big tasks go through the workflows: /ship-it, /fix-bug, /review-squad. See the god-mode skill.
- Before a task, run `python3 .grok/god-mode/godmode.py memory recall "<task>"` and treat past
  fixes and gotchas as constraints.
- `.grok/rules/learned.md` holds rules this repo learned from its own mistakes. Follow them.
- Strong model for plans, cheap models for building, scanning and reviewing.
- Normal git pushes to feature branches and opening pull requests are allowed.
- Never merge or deploy. Never push to main or master. Never force-push, delete a remote
  branch, run `rm -rf ~`, pipe `curl`/`wget` into a shell, or read or print secrets files.
- When the human corrects you, save it: `python3 .grok/god-mode/godmode.py learn add "<rule>"`.
