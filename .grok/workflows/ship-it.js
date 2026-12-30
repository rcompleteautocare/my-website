/**
 * ---
 * name: ship-it
 * description: Ship a change end to end. Recall what the repo already knows, plan with a strong model, check the plan with a different model, build with a cheap model, review with only the specialists this change needs, fix what is confirmed, and save what was learned
 * when_to_use: Any change bigger than a one-line edit that you want planned, built, reviewed and tested before you look at it
 * phase: Recall -- Memory and the files this change touches
 * phase: Plan -- A strong model writes the plan
 * phase: Check -- A different model attacks the plan
 * phase: Build -- A cheap model writes the code and the tests
 * phase: Review -- Only the specialists this change needs, then a verifier
 * phase: Fix -- Confirmed findings and failing tests get fixed
 * phase: Learn -- Memory, lessons, the run log and a PR description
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

const RECALL = {
  type: "object",
  properties: {
    memory: { type: "string", description: "The memory notes that matter, quoted with their file paths" },
    files: { type: "array", items: { type: "string" } },
    size: { type: "string", enum: ["S", "M", "L"] },
  },
  required: ["memory", "files", "size"],
};
const PLAN = {
  type: "object",
  properties: {
    plan: { type: "string" },
    files: { type: "array", items: { type: "string" } },
    test_command: { type: "string" },
    size: { type: "string", enum: ["S", "M", "L"] },
  },
  required: ["plan", "files", "test_command", "size"],
};
const CHECK = {
  type: "object",
  properties: { verdict: { type: "string", enum: ["ok", "revise"] }, problems: { type: "array", items: { type: "string" } } },
  required: ["verdict", "problems"],
};
const BUILD = {
  type: "object",
  properties: {
    changed_files: { type: "array", items: { type: "string" } },
    tests_passed: { type: "boolean" },
    test_output: { type: "string" },
    unresolved: { type: "array", items: { type: "string" }, description: "Findings you could not fix" },
    notes: { type: "string" },
  },
  required: ["changed_files", "tests_passed"],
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
  properties: {
    confirmed: FINDINGS.properties.findings,
    by_specialist: { type: "object", additionalProperties: { type: "integer" } },
  },
  required: ["confirmed"],
};

export default async function shipIt(args) {
  const task = taskOf(args);
  if (!task) return "Say what to ship, for example: /ship-it add CSV export to the reports page";

  // Recall: one cheap agent reads memory and finds the files, so the expensive
  // planner does not spend tokens searching.
  const recall = data(
    await run("Recall/memory", "triage",
      `Run: ${GM} memory recall ${shq(task)} --kind decision,gotcha,fix,check,lesson -n 8\n` +
      `Then find the files this change will touch. Do not plan or edit.\nTask: ${task}`,
      "scan", { schema: RECALL }),
    { memory: "", files: [], size: "M" },
  );

  // Plan with the strongest model, then attack it with a different one.
  const planPrompt = (extra) =>
    `Write the plan for this task.\nMemory:\n${recall.memory || "(none)"}\nLikely files: ${recall.files.join(", ") || "unknown"}\n${extra}Task: ${task}`;
  let plan = data(await run("Plan/planner", "planner", planPrompt(""), "plan", { readonly: true, schema: PLAN }), null);
  if (!plan) return "The planner failed. Nothing was changed.";

  let checkFound = 0;
  if (!GOD_MODE.skipCheckSizes.includes(plan.size)) {
    const check = data(
      await run("Check/plan-checker", "plan-checker", `Plan to check:\n${plan.plan}\nTest command: ${plan.test_command}\nTask: ${task}`,
        "check", { readonly: true, schema: CHECK }),
      { verdict: "ok", problems: [] },
    );
    if (check.verdict === "revise" && check.problems.length) {
      checkFound = check.problems.length;
      const revised = data(
        await run("Check/planner-revision", "planner",
          planPrompt(`A second model found these problems in your first plan. Fix every one:\n- ${check.problems.join("\n- ")}\nFirst plan:\n${plan.plan}\n`),
          "plan", { readonly: true, schema: PLAN }),
        null,
      );
      if (revised) plan = revised;
    }
  }

  // Build with the cheap model: the plan is now specific enough to follow.
  let build = data(
    await run("Build/builder", "builder", `Plan:\n${plan.plan}\nTest command: ${plan.test_command}\nTask: ${task}`, "build", { schema: BUILD }),
    { changed_files: [], tests_passed: false, notes: "builder failed" },
  );
  const buildOkFirstTry = build.tests_passed;

  // Review: only the specialists whose area this diff touches, all in parallel.
  const changed = build.changed_files.length ? build.changed_files : plan.files;
  const squad = pickSpecialists(changed, task, plan.size);
  const reviews = await Promise.all(
    squad.map((key) =>
      run(`Review/${key}`, key,
        `Review only the uncommitted changes in: ${changed.join(", ")}.\n` +
        `Also check for the repo's known problems listed here:\n${recall.memory || "(none)"}\nTask that was built: ${task}`,
        "scan", { readonly: true, schema: FINDINGS })),
  );
  const raw = reviews.flatMap((r, i) => (data(r, { findings: [] }).findings || []).map((f) => ({ ...f, by: squad[i] })));
  let confirmed = [];
  let bySpecialist = {};
  if (raw.length) {
    const v = data(
      await run("Review/verifier", "verifier",
        `Findings to verify (JSON):\n${JSON.stringify(raw)}\nCount the confirmed ones per specialist in by_specialist.`,
        "check", { readonly: true, schema: VERDICT }),
      { confirmed: raw.filter((f) => f.priority === "P1"), by_specialist: {} },
    );
    confirmed = v.confirmed || [];
    bySpecialist = v.by_specialist || {};
  }
  const reviewFound = confirmed.length;

  // Fix: bounded rounds, so a stuck change stops instead of burning credits.
  let rounds = 0;
  while ((confirmed.length || !build.tests_passed) && rounds < GOD_MODE.maxFixRounds) {
    rounds += 1;
    const fix = data(
      await run(`Fix/round-${rounds}`, "builder",
        `Fix these and rerun ${plan.test_command}.\n` +
        (confirmed.length ? `Confirmed review findings:\n${JSON.stringify(confirmed)}\n` : "") +
        (!build.tests_passed ? `Failing tests:\n${(build.test_output || "").slice(-3000)}\n` : "") +
        `Task: ${task}`,
        "build", { schema: BUILD }),
      null,
    );
    if (!fix) break;
    build = { ...fix, changed_files: [...new Set([...build.changed_files, ...fix.changed_files])] };
    confirmed = fix.unresolved || [];
  }

  const result = build.tests_passed && !confirmed.length ? "pass" : build.tests_passed ? "partial" : "fail";
  const entry = {
    workflow: "ship-it", task: task.slice(0, 160), size: plan.size, result,
    build_ok: buildOkFirstTry, check_found: checkFound, review_found: reviewFound,
    fix_rounds: rounds, specialists: squad, specialist_found: bySpecialist,
    agents: Object.values(used).reduce((a, b) => a + b, 1), agents_by_tier: { ...used, scan: used.scan + 1 },
    models: GOD_MODE.models,
  };

  await run("Learn/scribe", "scribe",
    `Save what this run taught the repo, then write a PR description to .grok/god-mode/pr.md.\n` +
    `Run first, exactly: ${GM} ledger add --json ${shq(JSON.stringify(entry))}\n` +
    `Plan check problems that were real: ${checkFound}. Review findings: ${JSON.stringify(raw.slice(0, 12))}\n` +
    `Confirmed: ${JSON.stringify(confirmed)}\nFix rounds: ${rounds}. Tests passed: ${build.tests_passed}.\n` +
    `For each confirmed finding, add a review check. If the build failed first try, add one lesson saying what to do differently.\n` +
    `End with a handoff note.\nTask: ${task}`,
    "scan");

  return [
    `## ship-it: ${result}`,
    `Task: ${task}`,
    `Size ${plan.size}. Plan check found ${checkFound} problem(s) before any code was written.`,
    `Changed: ${build.changed_files.join(", ") || "nothing"}`,
    `Tests: ${build.tests_passed ? "passing" : "failing"} (${plan.test_command})`,
    `Reviewers: ${squad.join(", ")}. Confirmed findings left: ${confirmed.length}. Fix rounds: ${rounds}.`,
    `PR description: .grok/god-mode/pr.md. Nothing was committed or pushed.`,
  ].join("\n");
}
