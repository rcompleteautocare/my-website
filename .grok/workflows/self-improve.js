/**
 * ---
 * name: self-improve
 * description: Look back at recent runs and make the setup better. Promotes repeated lessons into rules, moves steps to cheaper or stronger models based on results, turns off reviewers that never find anything, and proposes new skills for work you keep repeating
 * when_to_use: Once a week, or after a run that went badly
 * phase: Gather -- Run log, tuning suggestions, lessons and memory stats
 * phase: Think -- A strong model decides what to change and why
 * phase: Apply -- Safe changes inside .grok/ are applied, the rest are proposed
 * ---
 */

// god-mode:config:begin
const GOD_MODE = {"models": {"plan": "grok-4.7", "check": "grok-4.6", "build": "composer-2.5", "scan": "composer-2.5"}, "skipCheckSizes": [], "specialistsOff": [], "maxFixRounds": 2};
// god-mode:config:end

// Shared by every god-mode workflow. Prompts start with a fixed role line and put
// the changing task text last, so repeated runs reuse the cached prefix.
const GM = "python3 .grok/god-mode/godmode.py";
const used = { plan: 0, check: 0, build: 0, scan: 0 };
function run(label, role, task, tier, extra = {}) {
  const opts = { label, ...extra };
  const model = GOD_MODE.models[tier];
  if (model) opts.model = model;
  used[tier] += 1;
  const prompt = `Act as the ${role} agent defined in .grok/agents/${role}.md. Follow .grok/rules/learned.md.\n\n${task}`;
  return host.agent(prompt, opts).wait();
}
const done = (o) => o && o.status === "completed";
const data = (o, fallback) => (done(o) && o.structured) || fallback;
const shq = (s) => "'" + String(s).replace(/'/g, "'\\''") + "'";
const taskOf = (args) => (typeof args === "string" ? args : args?.task ?? args?.query ?? args?.objective ?? "").trim();

const GATHER = {
  type: "object",
  properties: {
    ledger: { type: "string" }, tune: { type: "string" }, lessons: { type: "string" }, memory: { type: "string" },
  },
  required: ["ledger", "tune", "lessons", "memory"],
};
const IDEAS = {
  type: "object",
  properties: {
    apply_tune: { type: "boolean", description: "True if the tune suggestions are backed by enough runs" },
    rule_edits: { type: "array", items: { type: "string" }, description: "Learned rules to reword, merge or drop, with the lesson file" },
    new_lessons: { type: "array", items: { type: "string" } },
    agent_edits: { type: "array", items: { type: "string" }, description: "Concrete prompt changes to .grok/agents/*.md" },
    skill_ideas: { type: "array", items: { type: "string" } },
    summary: { type: "string" },
  },
  required: ["apply_tune", "rule_edits", "new_lessons", "agent_edits", "skill_ideas", "summary"],
};

export default async function selfImprove(args) {
  const focus = taskOf(args);
  const g = data(
    await run("Gather/stats", "scribe",
      `Collect, without changing anything:\n${GM} ledger stats --days 30\n${GM} tune\n${GM} memory stats\n` +
      `and the contents of .grok/rules/learned.md and the 15 newest files in .grok/memory/lessons/.`,
      "scan", { schema: GATHER }),
    null,
  );
  if (!g) return "Could not read the run log.";

  const ideas = data(
    await run("Think/planner", "planner",
      `You improve this repo's agent setup, not its product code. From the data below, decide what to change.\n` +
      `Prefer deleting and merging rules over adding. Every change must point to evidence in the data.\n` +
      `Ledger:\n${g.ledger}\nTune:\n${g.tune}\nLessons:\n${g.lessons}\nMemory:\n${g.memory}\n` +
      (focus ? `Focus on: ${focus}\n` : ""),
      "plan", { readonly: true, schema: IDEAS }),
    null,
  );
  if (!ideas) return "No changes proposed.";

  await run("Apply/scribe", "scribe",
    `Apply only these, inside .grok/ only, never product code:\n` +
    (ideas.apply_tune ? `- Run: ${GM} tune --apply\n` : "") +
    ideas.new_lessons.map((l) => `- Run: ${GM} learn add ${shq(l)} --source self-improve`).join("\n") + "\n" +
    `- Edit lesson files in .grok/memory/lessons/ for these rule edits, then run ${GM} learn rules:\n  ${ideas.rule_edits.join("\n  ") || "(none)"}\n` +
    `- Then run ${GM} memory index\nDo not edit .grok/agents/ yourself: those changes are listed for the human.`,
    "scan");

  return [
    "## self-improve",
    ideas.summary,
    ideas.apply_tune ? "Applied the model and pipeline tuning." : "Tuning not applied: not enough evidence yet.",
    ideas.new_lessons.length ? `New lessons:\n- ${ideas.new_lessons.join("\n- ")}` : "",
    ideas.rule_edits.length ? `Rule edits:\n- ${ideas.rule_edits.join("\n- ")}` : "",
    ideas.agent_edits.length ? `Proposed agent prompt changes (review and apply by hand):\n- ${ideas.agent_edits.join("\n- ")}` : "",
    ideas.skill_ideas.length ? `Skills worth adding:\n- ${ideas.skill_ideas.join("\n- ")}` : "",
    "Tip: Grok Build's built-in /learn reads your past sessions too. Run it after this for prompt-level fixes.",
  ].filter(Boolean).join("\n\n");
}
