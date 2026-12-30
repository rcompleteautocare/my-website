/**
 * ---
 * name: fix-bug
 * description: Turn a bug report, alert or stack trace into a tested fix. Triage on a cheap model checks memory for a known fix first, then a failing test, the fix, an independent check, and the fix saved as a recipe for next time
 * when_to_use: A Sentry alert, a failing job, a customer bug email, a stack trace, or "this is broken"
 * phase: Triage -- Known fix? Real bug? Which files?
 * phase: Reproduce -- A test that fails before the fix
 * phase: Fix -- The smallest change that makes it pass
 * phase: Verify -- A different model checks the fix
 * phase: Learn -- The fix becomes a recipe in memory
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

const TRIAGE = {
  type: "object",
  properties: {
    real_bug: { type: "boolean" },
    why_not: { type: "string" },
    severity: { type: "string", enum: ["P1", "P2", "P3"] },
    summary: { type: "string" },
    suspect_files: { type: "array", items: { type: "string" } },
    known_fix: { type: "string", description: "Path and text of a matching fix note from memory, or empty" },
    repro: { type: "string" },
  },
  required: ["real_bug", "severity", "summary", "suspect_files", "known_fix", "repro"],
};
const REPRO = {
  type: "object",
  properties: { test_file: { type: "string" }, test_command: { type: "string" }, fails_before: { type: "boolean" }, output: { type: "string" } },
  required: ["test_file", "test_command", "fails_before"],
};
const BUILD = {
  type: "object",
  properties: {
    changed_files: { type: "array", items: { type: "string" } },
    tests_passed: { type: "boolean" },
    cause: { type: "string" },
    test_output: { type: "string" },
  },
  required: ["changed_files", "tests_passed", "cause"],
};
const CHECK = {
  type: "object",
  properties: { ok: { type: "boolean" }, problems: { type: "array", items: { type: "string" } } },
  required: ["ok", "problems"],
};

export default async function fixBug(args) {
  const bug = taskOf(args);
  if (!bug) return "Paste the bug, alert or stack trace: /fix-bug TypeError in checkout total when coupon is empty";

  const t = data(
    await run("Triage/triage", "triage", `Bug report:\n${bug}`, "scan", { schema: TRIAGE }),
    null,
  );
  if (!t) return "Triage failed. Nothing was changed.";
  if (!t.real_bug) {
    const entry = { workflow: "fix-bug", task: bug.slice(0, 160), result: "skipped", severity: t.severity, agents: 2, agents_by_tier: { scan: 2 } };
    await run("Learn/scribe", "scribe", `Run exactly: ${GM} ledger add --json ${shq(JSON.stringify(entry))}\nNothing else.`, "scan");
    return `Not a bug in this repo: ${t.why_not || t.summary}`;
  }

  const r = data(
    await run("Reproduce/test", "builder",
      `Write one test that reproduces this bug and fails right now. Run it and report.\n` +
      `Suspect files: ${t.suspect_files.join(", ")}\nHow to reproduce: ${t.repro}\nBug: ${t.summary}`,
      "build", { schema: REPRO }),
    { test_file: "", test_command: "", fails_before: false },
  );

  const fixTask = (extra) =>
    `Fix the bug with the smallest change, then run ${r.test_command || "the tests for the suspect files"} and the nearby tests.\n` +
    (t.known_fix ? `This repo fixed something similar before. Reuse it if it fits:\n${t.known_fix}\n` : "") +
    (r.test_file ? `Reproducing test: ${r.test_file}\n` : "") +
    extra + `Suspect files: ${t.suspect_files.join(", ")}\nBug: ${t.summary}`;

  let fix = data(await run("Fix/builder", "builder", fixTask(""), "build", { schema: BUILD }), null);
  if (!fix) return "The fix failed. The reproducing test (if any) is in place: " + (r.test_file || "none");
  const firstTry = fix.tests_passed;

  let rounds = 0;
  let problems = [];
  while (rounds < GOD_MODE.maxFixRounds) {
    const c = data(
      await run(`Verify/check-${rounds + 1}`, "verifier",
        `Check this fix. Is the root cause fixed, or only the symptom? Could it break a caller?\n` +
        `Cause given: ${fix.cause}\nChanged: ${fix.changed_files.join(", ")}\nTests passed: ${fix.tests_passed}\nBug: ${t.summary}`,
        "check", { readonly: true, schema: CHECK }),
      { ok: fix.tests_passed, problems: [] },
    );
    problems = c.problems || [];
    if (c.ok && fix.tests_passed) break;
    rounds += 1;
    const again = data(await run(`Fix/round-${rounds}`, "builder", fixTask(`A reviewer rejected the first fix:\n- ${problems.join("\n- ")}\n`), "build", { schema: BUILD }), null);
    if (!again) break;
    fix = { ...again, changed_files: [...new Set([...fix.changed_files, ...again.changed_files])] };
  }

  const result = fix.tests_passed && !problems.length ? "pass" : fix.tests_passed ? "partial" : "fail";
  const entry = {
    workflow: "fix-bug", task: t.summary.slice(0, 160), severity: t.severity, result, build_ok: firstTry,
    reused_fix: Boolean(t.known_fix), fix_rounds: rounds,
    agents: Object.values(used).reduce((a, b) => a + b, 1), agents_by_tier: { ...used, scan: used.scan + 1 },
  };
  await run("Learn/scribe", "scribe",
    `Run first, exactly: ${GM} ledger add --json ${shq(JSON.stringify(entry))}\n` +
    `Save the fix as a recipe: memory add fix "<symptom> -> <cause>" --body "<the fix, file:line, the test>" --paths "<folders>".\n` +
    `If the bug came from a pattern an agent could have avoided, add one lesson. If a reviewer could have caught it, add a check.\n` +
    `Write a PR description to .grok/god-mode/pr.md and a handoff note.\n` +
    `Symptom: ${t.summary}\nCause: ${fix.cause}\nChanged: ${fix.changed_files.join(", ")}\nTest: ${r.test_file}`,
    "scan");

  return [
    `## fix-bug: ${result} (${t.severity})`,
    `Bug: ${t.summary}`,
    `Cause: ${fix.cause}`,
    t.known_fix ? `Reused a fix this repo already knew.` : `New fix, saved as a recipe for next time.`,
    `Test: ${r.test_file || "none written"}, ${fix.tests_passed ? "passing" : "failing"}`,
    `Changed: ${fix.changed_files.join(", ")}`,
    problems.length ? `Open questions from the verifier:\n- ${problems.join("\n- ")}` : `Verifier: ok.`,
    `PR description: .grok/god-mode/pr.md. Nothing was committed or pushed.`,
  ].join("\n");
}
