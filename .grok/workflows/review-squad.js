/**
 * ---
 * name: review-squad
 * description: Review a branch or the uncommitted changes with a squad of specialist reviewers chosen by what the diff touches, plus checks this repo learned from past bugs. A different model verifies every finding before you see it
 * when_to_use: Before you open or merge a PR, or to review someone else's branch
 * phase: Scope -- The diff, and the checks memory has for these files
 * phase: Review -- Specialists in parallel, read-only
 * phase: Verify -- A different model keeps only real findings
 * phase: Learn -- Findings that repeat become permanent checks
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

const SPECIALISTS = [
  { key: "security", rx: /(auth|login|session|token|password|secret|crypt|payment|billing|checkout|permission|role|acl|oauth|jwt|cookie|csrf|upload|webhook)/i },
  { key: "performance", rx: /(query|queries|cache|worker|queue|job|batch|index|loop|render|stream|search|report|export|import|sync)/i },
  { key: "frontend", rx: /(\.(tsx|jsx|vue|svelte|css|scss|less|html)$|\/(components?|pages?|views?|ui|app\/routes)\/)/i },
  { key: "database", rx: /(migrat|schema|\.sql$|prisma|alembic|models?\/|\/db\/|orm|seed)/i },
  { key: "api", rx: /(routes?|api\/|controllers?|handlers?|openapi|swagger|graphql|\.proto$|sdk|public)/i },
];

function pickSpecialists(files, text, size) {
  const hay = files.join("\n") + "\n" + text;
  const picked = SPECIALISTS.filter((s) => s.rx.test(hay)).map((s) => s.key);
  if (size === "L" && !picked.includes("security")) picked.push("security");
  picked.push("tests");
  return [...new Set(picked)].filter((k) => !GOD_MODE.specialistsOff.includes(k));
}

const SCOPE = {
  type: "object",
  properties: {
    files: { type: "array", items: { type: "string" } },
    summary: { type: "string" },
    checks: { type: "string", description: "Checks and gotchas from memory that apply, quoted" },
    size: { type: "string", enum: ["S", "M", "L"] },
  },
  required: ["files", "summary", "checks", "size"],
};
const FINDINGS = {
  type: "object",
  properties: {
    findings: {
      type: "array",
      items: {
        type: "object",
        properties: { where: { type: "string" }, problem: { type: "string" }, fix: { type: "string" }, priority: { type: "string", enum: ["P1", "P2"] } },
        required: ["where", "problem", "fix", "priority"],
      },
    },
  },
  required: ["findings"],
};
const VERDICT = {
  type: "object",
  properties: { confirmed: FINDINGS.properties.findings, by_specialist: { type: "object", additionalProperties: { type: "integer" } } },
  required: ["confirmed"],
};

export default async function reviewSquad(args) {
  const base = (typeof args === "object" && args?.base) || taskOf(args) || "";
  const range = base ? `${base}...HEAD` : "the uncommitted changes (git diff HEAD)";

  const scope = data(
    await run("Scope/diff", "triage",
      `List the changed files for ${range} with git diff --name-only${base ? ` ${base}...HEAD` : " HEAD"}, ` +
      `summarize the change in two lines, then run:\n${GM} memory recall "<the summary>" --kind check,gotcha -n 8 --files <the changed files>`,
      "scan", { schema: SCOPE }),
    null,
  );
  if (!scope || !scope.files.length) return "No changes found to review.";

  const squad = pickSpecialists(scope.files, scope.summary, scope.size);
  const reviews = await Promise.all(
    squad.map((key) =>
      run(`Review/${key}`, key,
        `Review the diff for ${range}, files: ${scope.files.join(", ")}.\n` +
        `This repo's learned checks for these files:\n${scope.checks || "(none)"}\nChange: ${scope.summary}`,
        "scan", { readonly: true, schema: FINDINGS })),
  );
  const raw = reviews.flatMap((r, i) => (data(r, { findings: [] }).findings || []).map((f) => ({ ...f, by: squad[i] })));

  let confirmed = [];
  let bySpecialist = {};
  if (raw.length) {
    const v = data(
      await run("Verify/verifier", "verifier", `Findings to verify (JSON):\n${JSON.stringify(raw)}\nCount confirmed per specialist in by_specialist.`,
        "check", { readonly: true, schema: VERDICT }),
      { confirmed: [], by_specialist: {} },
    );
    confirmed = v.confirmed || [];
    bySpecialist = v.by_specialist || {};
  }

  const entry = {
    workflow: "review-squad", task: scope.summary.slice(0, 160), size: scope.size, result: confirmed.some((f) => f.priority === "P1") ? "fail" : "pass",
    review_found: confirmed.length, raw_findings: raw.length, specialists: squad, specialist_found: bySpecialist,
    agents: Object.values(used).reduce((a, b) => a + b, 1), agents_by_tier: { ...used, scan: used.scan + 1 },
  };
  await run("Learn/scribe", "scribe",
    `Run first, exactly: ${GM} ledger add --json ${shq(JSON.stringify(entry))}\n` +
    `For each confirmed finding, run learn add --check with what a reviewer should look for next time in this repo.\n` +
    `Confirmed findings: ${JSON.stringify(confirmed)}`,
    "scan");

  const lines = [`## review-squad: ${confirmed.length} confirmed finding(s)`, `Change: ${scope.summary}`,
    `Reviewers: ${squad.join(", ")}. Raw findings: ${raw.length}, kept after verification: ${confirmed.length}.`, ""];
  for (const f of confirmed) lines.push(`- **${f.priority}** \`${f.where}\` ${f.problem}\n  Fix: ${f.fix}`);
  if (!confirmed.length) lines.push("Nothing real found. Ship it.");
  return lines.join("\n");
}
