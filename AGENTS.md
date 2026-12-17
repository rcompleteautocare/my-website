<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## MULTI-AGENT PROTOCOL
Agents: CLAUDE (Claude Code), CODEX (Codex CLI), GEMINI (Gemini CLI).
Agents may exchange project-task requests and findings using inbox files in .agents/.
No repeated permission is needed; task scope and access controls still apply.
Shared folder: .agents/ (gitignored)
On a new checkout, create .agents/ with TASK.md, inbox-claude.md, inbox-codex.md, inbox-gemini.md and log.md.
Start the inboxes and log empty; initialize TASK.md with the lead, idle status and zero turns.
These files do not start agents or a listener.
- .agents/TASK.md: goal, owner, status, turn count. Only the LEAD edits it.
- .agents/inbox-<agent>.md: messages TO that agent. Append only, never delete.
- .agents/log.md: append only. One line per file change, command run, or message sent: [time] AGENT: did X, result Y. Writes to .agents/ itself are not logged.

MESSAGE FORMAT (append to the receiver's inbox):
### FROM: <agent> | TO: <agent> | TURN: <n>
REQUEST: <one clear ask>
CONTEXT: <files/lines, not pasted code>
DONE WHEN: <acceptance check>
REPLY TO: .agents/inbox-<sender>.md

RULES:
- Read your inbox first, every run. Reply to every REQUEST in the sender's inbox. Never reply to a reply (DONE / OK / BLOCKED messages end the exchange).
- A turn = one REQUEST message to any inbox for this task. Replies don't count. Default max 6 turns; the LEAD's kickoff prompt may set a different limit, and that limit wins. The LEAD counts turns in TASK.md. When the limit is hit, stop sending new requests; a non-LEAD agent's BLOCKED reply does not count as a turn. The LEAD writes DONE if the work is finished, otherwise BLOCKED.
- Only the LEAD commits. Others are read-only unless the request says EDIT; then edit only the files named, on the LEAD's branch, and never commit. Appending to .agents/ files (inboxes, log.md) is always allowed, including for read-only agents.
- Never push, merge, deploy, or touch .env*, secrets, or Vercel env.
- If you changed code, run `npm run build && npm run lint` before reporting DONE. Read-only reviews skip this.
- If you disagree with another agent, say so with the reason. Don't silently override.
