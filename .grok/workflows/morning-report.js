/**
 * ---
 * name: morning-report
 * description: A short morning brief on what the agents did, what waits for your merge, what the team learned and what to change, plus the HTML dashboard
 * when_to_use: Start of the day, or from a Grok Bot routine
 * phase: Gather -- Report, commits, open draft PRs
 * phase: Write -- Ten lines a human reads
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

const BRIEF = { type: "object", properties: { brief: { type: "string" } }, required: ["brief"] };

export default async function morningReport(args) {
  const since = taskOf(args) || "24 hours ago";
  const g = await run("Gather/report", "scribe",
    `Run and return the output, changing nothing else:\n${GM} report --since ${shq(since)} --out .grok/god-mode/report.md\n${GM} dashboard\n` +
    `gh pr list --draft --limit 10 (skip if gh is not installed)`,
    "scan");
  if (!done(g)) return "Could not build the report.";
  const b = data(
    await run("Write/brief", "triage",
      `Turn this into a brief of at most 10 lines for the human: what shipped, what waits for their merge (with PR links), ` +
      `what broke, what the agents learned, and the one change to make today. No filler.\n\n${g.text}`,
      "scan", { readonly: true, schema: BRIEF }),
    { brief: g.text },
  );
  return `${b.brief}\n\nFull report: .grok/god-mode/report.md · Dashboard: .grok/god-mode/dashboard/index.html`;
}
