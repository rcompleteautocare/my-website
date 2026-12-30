/**
 * ---
 * name: clean-memory
 * description: Keep the shared memory small and true. Merges duplicate notes, archives notes nobody used for 90 days, and has cheap agents check that remembered files, functions and commands still exist
 * when_to_use: Once a week, or when the memory index grows past a page
 * phase: Scan -- What the cleanup would merge and archive
 * phase: Audit -- Cheap agents check remaining notes against the code
 * phase: Apply -- Merge, archive, rebuild the index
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

const LIST = {
  type: "object",
  properties: { plan: { type: "string" }, notes: { type: "array", items: { type: "string" } } },
  required: ["plan", "notes"],
};
const STALE = {
  type: "object",
  properties: { stale: { type: "array", items: { type: "string" } }, reasons: { type: "array", items: { type: "string" } } },
  required: ["stale"],
};

export default async function cleanMemory() {
  const s = data(
    await run("Scan/gc", "scribe",
      `Run ${GM} memory gc --dry-run and list every file under .grok/memory/{decisions,gotchas,fixes,checks}/ that it would keep.`,
      "scan", { schema: LIST }),
    null,
  );
  if (!s) return "Could not read memory.";

  const chunks = [];
  for (let i = 0; i < s.notes.length; i += 15) chunks.push(s.notes.slice(i, i + 15));
  const audits = await Promise.all(
    chunks.slice(0, 8).map((c, i) =>
      run(`Audit/batch-${i + 1}`, "verifier",
        `For each memory note below, open it and check the code still matches: the files, functions, commands and ` +
        `config it names must still exist and behave as described. List only notes that are now false.\n${c.join("\n")}`,
        "scan", { readonly: true, schema: STALE })),
  );
  const stale = audits.flatMap((a) => data(a, { stale: [] }).stale || []);

  await run("Apply/scribe", "scribe",
    `Run, in order:\n${GM} memory gc\n` + (stale.length ? `${GM} memory archive ${stale.map(shq).join(" ")}\n` : "") + `${GM} memory index\n${GM} memory stats`,
    "scan");

  return `## clean-memory\n${s.plan}\nArchived as no longer true: ${stale.length ? stale.join(", ") : "none"}.\nThe index loaded into every session was rebuilt.`;
}
