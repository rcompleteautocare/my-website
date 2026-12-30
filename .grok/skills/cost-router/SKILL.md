---
name: cost-router
description: Pick the cheapest model that can do a step well. Use when starting subagents, choosing a model for a task, or when usage is running out.
when-to-use: which model, save credits, usage limit, too expensive, model routing
metadata:
  author: choopyplug1
  short-description: The right model for each step
---

# Cost router

Each step has a tier. `python3 .grok/god-mode/godmode.py models` shows the model on each tier.

| Tier | Used for | Why |
| --- | --- | --- |
| plan | the plan, hard design calls | mistakes here are the most expensive to undo |
| check | attacking the plan, verifying findings | a different model family misses different things |
| build | writing code from a checked plan | a specific plan makes a cheap model reliable |
| scan | recall, triage, reviewers, scribe | reading and listing, many in parallel |

USD per 1M tokens (input / output), from docs.grok.com Models & pricing, December 2026:

| Model | Price | Paid from |
| --- | --- | --- |
| Composer 2.5 | $0.5 / $2.5 | weekly pool |
| Grok 4.5, 4.6, 4.7 | $2 / $6 | weekly pool |
| Claude Opus 5.5 | $4 / $20 | prepaid credit (Premium and up) |
| Gemini 4 Neon | $3 / $15 | prepaid credit (Premium and up) |
| GPT-6.3 Astra | $8 / $40 | prepaid credit (Premium and up) |

Rules:
- Never use Fast variants for background work: same model, several times the price.
- Read-only agents for anything that does not need to write. They cannot drift into edits.
- Run independent reviewers in parallel, not one long agent that reads everything.
- Keep the start of every prompt the same and put the changing part last: cache reads cost a
  fraction of fresh input on every model above.
- Use `--agent-budget N` on a workflow when you want a hard cap on how many agents it starts.
