---
title: Read-only workflow agents cannot run commands, git included
kind: gotcha
tags: [god-mode, workflows]
created: 2026-12-15
last_used: 2026-12-15
hits: 0
count: 1
source: grok-god-mode
---

An agent started with readonly: true reads and searches files but runs no command.
Give the first agent of a workflow write access when it needs git diff or godmode.py,
and keep reviewers read-only.
