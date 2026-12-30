#!/usr/bin/env python3
"""grok-god-mode: shared memory, self-improvement, model routing and guard rails
for Grok Build and Grok Bot.

One file, standard library only, Python 3.9+. Everything it writes lives in the
project's .grok/ folder, so every agent, every teammate and your Grok Bot read
the same memory.

    python3 godmode.py init ~/code/app      install into a project
    python3 godmode.py doctor               check the install
    python3 godmode.py models auto          pick a model for each step
    python3 godmode.py memory recall "..."  what the project already knows
    python3 godmode.py tune                 what to change after recent runs
    python3 godmode.py report               the morning report
"""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import math
import os
import re
import shutil
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path

VERSION = "1.0.0"
SRC = Path(__file__).resolve().parent

KINDS = ("decision", "gotcha", "fix", "check", "lesson")
PLURAL = {"decision": "decisions", "gotcha": "gotchas", "fix": "fixes", "check": "checks", "lesson": "lessons"}
TIERS = ("plan", "check", "build", "scan")
PROMOTE_AT = 2          # a lesson seen this many times becomes a rule
MAX_LEARNED_RULES = 25  # rules stay short: short rules are followed
INDEX_LINES = 60        # the auto-loaded memory index stays small
SIMILAR = 0.6           # word overlap at which two notes count as one

# Which model tier each agent file runs on. `models sync` writes the model id
# into the agent's front matter; an empty tier means "inherit the session model".
AGENT_TIERS = {
    "planner": "plan",
    "plan-checker": "check",
    "verifier": "check",
    "builder": "build",
    "triage": "scan",
    "scribe": "scan",
    "security": "scan",
    "performance": "scan",
    "frontend": "scan",
    "database": "scan",
    "api": "scan",
    "tests": "scan",
}

# Built-in Grok Build subagent types and the tier they should use.
BUILTIN_SUBAGENTS = {"plan": "plan", "explore": "scan", "general-purpose": "build"}

# Preference order per profile. "pool" uses only models in the weekly pool of
# every paid plan. "mixed" adds third-party models (Premium and above, billed
# from prepaid credit). First match wins. Fast variants are skipped on purpose.
PREFS = {
    "mixed": {
        "plan": [r"^claude-opus-5[.-]5", r"^claude-opus-5", r"opus", r"^grok-4[.-]7$", r"^grok-4[.-]7"],
        "check": [r"^gemini-4-neon", r"^gemini-4", r"^gpt-6[.-]2-sol", r"^gpt-6.*sol", r"^grok-4[.-]6", r"^grok"],
        "build": [r"^composer-2[.-]5$", r"^composer", r"^grok-4[.-]7$", r"^grok"],
        "scan": [r"^composer-2[.-]5$", r"^composer", r"^grok-4[.-]5", r"^grok"],
    },
    "pool": {
        "plan": [r"^grok-4[.-]7$", r"^grok-4[.-]7", r"^grok"],
        "check": [r"^grok-4[.-]6", r"^grok-4[.-]5", r"^grok"],
        "build": [r"^composer-2[.-]5$", r"^composer", r"^grok-4[.-]7$", r"^grok"],
        "scan": [r"^composer-2[.-]5$", r"^composer", r"^grok-4[.-]5", r"^grok"],
    },
}
THIRD_PARTY = re.compile(r"^(claude|gemini|gpt|muse|kimi|glm|deepseek)")

# From cheapest to strongest. `tune` moves the build step along this ladder.
LADDER = [r"^composer-2[.-]5$", r"^grok-4[.-]5", r"^grok-4[.-]7$", r"^claude-sonnet-5", r"^claude-opus-5[.-]5"]

# USD per 1M tokens (input, output), from docs.grok.com "Models & pricing".
PRICES = [
    (r"^composer-2[.-]5", 0.5, 2.5, "pool"),
    (r"^grok-4[.-][567]", 2.0, 6.0, "pool"),
    (r"^claude-haiku-5", 0.1, 0.5, "credit"),
    (r"^claude-sonnet-5", 2.0, 10.0, "credit"),
    (r"^claude-opus-5", 4.0, 20.0, "credit"),
    (r"^claude-fable-5", 8.0, 40.0, "credit"),
    (r"^gemini-3[.-]8-flash", 0.75, 3.75, "credit"),
    (r"^gemini-4-neon", 3.0, 15.0, "credit"),
    (r"^gemini-4-hydrogen", 1.5, 7.5, "credit"),
    (r"^gpt-6-luna", 0.1, 0.5, "credit"),
    (r"^gpt-6[.-]?[0-9]*-sol", 2.0, 10.0, "credit"),
    (r"^gpt-6[.-]?[0-9]*-astra", 8.0, 40.0, "credit"),
]

DEFAULT_CONFIG = {
    "skip_check_sizes": [],   # e.g. ["S"]: small tasks skip the second-model plan check
    "specialists_off": [],    # reviewers that stopped finding anything
    "max_fix_rounds": 2,
}

STOP = set(
    "a an and are as at be but by can do does for from has have how i if in into is it its "
    "not of on or so that the then this to was we what when where which while with you your "
    "should must will would after before again".split()
)


# ----------------------------------------------------------------- paths

def find_root(start: Path | None = None) -> Path:
    env = os.environ.get("GOD_MODE_ROOT") or os.environ.get("GROK_WORKSPACE_ROOT")
    if env:
        return Path(env).resolve()
    here = (start or Path.cwd()).resolve()
    for p in [here, *here.parents]:
        if p == Path.home().resolve() or (p / ".grok" / "god-mode" / ".global-install").exists():
            break
        if (p / ".grok" / "god-mode").is_dir():
            return p
    for p in [here, *here.parents]:
        if (p / ".git").exists():
            return p
    return here


class Paths:
    def __init__(self, root: Path):
        self.root = root
        self.grok = root / ".grok"
        self.gm = self.grok / "god-mode"
        self.mem = self.grok / "memory"
        self.rules = self.grok / "rules"
        self.workflows = self.grok / "workflows"
        self.agents = self.grok / "agents"
        self.models = self.gm / "models.json"
        self.config = self.gm / "config.json"
        self.ledger = self.gm / "ledger.jsonl"
        self.handoff = self.mem / "handoff.md"
        self.archive = self.mem / "archive"

    def kind_dir(self, kind: str) -> Path:
        return self.mem / PLURAL[kind]


def P() -> Paths:
    return Paths(find_root())


def today() -> str:
    return dt.date.today().isoformat()


def now() -> str:
    return dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat()


def read_json(path: Path, default):
    try:
        return json.loads(path.read_text())
    except (OSError, ValueError):
        return default


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2) + "\n")


# ----------------------------------------------------------------- text helpers

def words(text: str) -> list[str]:
    out = []
    for w in re.findall(r"[a-z0-9_]+", text.lower()):
        if w in STOP or len(w) < 2:
            continue
        for suf in ("ing", "ed", "es", "s"):
            if len(w) > 4 and w.endswith(suf):
                w = w[: -len(suf)]
                break
        out.append(w)
    return out


def similarity(a: str, b: str) -> float:
    sa, sb = set(words(a)), set(words(b))
    if not sa or not sb:
        return 0.0
    return len(sa & sb) / len(sa | sb)


def slugify(text: str, limit: int = 60) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return (s[:limit].rstrip("-")) or "note"


# ----------------------------------------------------------------- memory notes

class Note:
    def __init__(self, path: Path, meta: dict, body: str):
        self.path, self.meta, self.body = path, meta, body

    @property
    def title(self) -> str:
        return self.meta.get("title", self.path.stem)

    @property
    def kind(self) -> str:
        return self.meta.get("kind", "")

    def num(self, key: str) -> int:
        try:
            return int(self.meta.get(key, 0))
        except (TypeError, ValueError):
            return 0

    def save(self) -> None:
        lines = ["---"]
        for k in ("title", "kind", "tags", "paths", "created", "last_used", "hits", "count", "source"):
            v = self.meta.get(k)
            if v in (None, "", []):
                continue
            if isinstance(v, list):
                v = "[" + ", ".join(v) + "]"
            lines.append(f"{k}: {v}")
        lines += ["---", "", self.body.strip(), ""]
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text("\n".join(lines))

    @classmethod
    def load(cls, path: Path) -> "Note":
        text = path.read_text()
        meta: dict = {}
        body = text
        m = re.match(r"^---\n(.*?)\n---\n?(.*)$", text, re.S)
        if m:
            body = m.group(2)
            for line in m.group(1).splitlines():
                if ":" not in line:
                    continue
                k, v = line.split(":", 1)
                v = v.strip()
                if v.startswith("[") and v.endswith("]"):
                    v = [x.strip() for x in v[1:-1].split(",") if x.strip()]
                meta[k.strip()] = v
        return cls(path, meta, body.strip())


def all_notes(p: Paths, kinds=KINDS) -> list[Note]:
    notes = []
    for kind in kinds:
        d = p.kind_dir(kind)
        if d.is_dir():
            notes += [Note.load(f) for f in sorted(d.glob("*.md"))]
    return notes


def add_note(p: Paths, kind: str, title: str, body: str = "", tags=None, paths=None, source: str = "") -> tuple[Note, bool]:
    """Add a note, or merge it into a similar one. Returns (note, merged)."""
    if kind not in KINDS:
        raise SystemExit(f"kind must be one of: {', '.join(KINDS)}")
    title = " ".join(title.split())
    for n in all_notes(p, (kind,)):
        if similarity(n.title, title) >= SIMILAR:
            n.meta["count"] = str(max(n.num("count"), 1) + 1)
            n.meta["last_used"] = today()
            if body and body.strip() not in n.body:
                n.body = (n.body + f"\n\nAlso seen ({today()}): " + body.strip()).strip()
            if tags:
                n.meta["tags"] = sorted(set(n.meta.get("tags") or []) | set(tags))
            if paths:
                n.meta["paths"] = sorted(set(n.meta.get("paths") or []) | set(paths))
            n.save()
            return n, True
    d = p.kind_dir(kind)
    path = d / f"{slugify(title)}.md"
    i = 2
    while path.exists():
        path = d / f"{slugify(title)}-{i}.md"
        i += 1
    n = Note(path, {
        "title": title, "kind": kind, "tags": sorted(set(tags or [])), "paths": sorted(set(paths or [])),
        "created": today(), "last_used": today(), "hits": "0", "count": "1", "source": source,
    }, body or title)
    n.save()
    return n, False


def glob_match(pattern: str, path: str) -> bool:
    rx = re.escape(pattern).replace(r"\*\*", ".*").replace(r"\*", "[^/]*").replace(r"\?", ".")
    return re.fullmatch(rx, path) is not None or path.startswith(pattern.rstrip("*/") + "/")


def recall(p: Paths, query: str, kinds=KINDS, n: int = 5, files=None, touch: bool = True) -> list[tuple[float, Note]]:
    notes = all_notes(p, kinds)
    if not notes:
        return []
    q = words(query)
    docs = {id(x): Counter(words(x.title) * 3 + words(" ".join(x.meta.get("tags") or [])) * 2 + words(x.body)) for x in notes}
    df = Counter()
    for c in docs.values():
        df.update(set(c))
    N = len(notes)
    scored = []
    for x in notes:
        c = docs[id(x)]
        s = 0.0
        for w in q:
            if c[w]:
                idf = math.log(1 + (N - df[w] + 0.5) / (df[w] + 0.5))
                s += idf * c[w] / (c[w] + 1.2)
        for f in files or []:
            if any(glob_match(g, f) for g in x.meta.get("paths") or []):
                s += 2.0
        if s > 0:
            s += 0.15 * math.log1p(x.num("count")) + 0.1 * math.log1p(x.num("hits"))
            scored.append((s, x))
    scored.sort(key=lambda t: -t[0])
    top = scored[:n]
    if touch:
        for _, x in top:
            x.meta["hits"] = str(x.num("hits") + 1)
            x.meta["last_used"] = today()
            x.save()
    return top


def rank(n: Note) -> tuple:
    return (n.num("count"), n.num("hits"), n.meta.get("last_used", ""))


def handoffs(p: Paths) -> list[str]:
    if not p.handoff.exists():
        return []
    parts = re.split(r"(?m)^## ", p.handoff.read_text())
    return ["## " + x.strip() for x in parts if x.strip()]


def save_handoff(p: Paths, text: str, keep: int = 3) -> None:
    entry = f"## {now()[:16].replace('T', ' ')} UTC\n{text}"
    p.handoff.parent.mkdir(parents=True, exist_ok=True)
    p.handoff.write_text("\n\n".join([entry, *handoffs(p)][:keep]) + "\n")


def write_index(p: Paths) -> Path:
    """The short index Grok loads into every session from .grok/rules/."""
    notes = all_notes(p)
    lines = [
        "# Project memory (auto-generated by grok-god-mode, do not edit)",
        "",
        "Before a task, run `python3 .grok/god-mode/godmode.py memory recall \"<task>\"` and read",
        "the notes it returns. Open a file below only when its line matters to the task.",
        "",
    ]
    hs = handoffs(p)
    if hs:
        first = hs[0].splitlines()
        lines += [f"## Last handoff ({first[0][3:]})", *first[1:6], ""]
    budget = INDEX_LINES - len(lines)
    by_kind = defaultdict(list)
    for x in notes:
        by_kind[x.kind].append(x)
    for kind in ("decision", "gotcha", "fix", "check"):
        items = sorted(by_kind.get(kind, []), key=rank, reverse=True)
        if not items or budget <= 2:
            continue
        lines.append(f"## {PLURAL[kind].capitalize()} ({len(items)})")
        budget -= 1
        for x in items[: max(1, min(len(items), budget // 3))]:
            rel = x.path.relative_to(p.root)
            lines.append(f"- {x.title} → `{rel}`")
            budget -= 1
        lines.append("")
    p.rules.mkdir(parents=True, exist_ok=True)
    out = p.rules / "memory-index.md"
    out.write_text("\n".join(lines).rstrip() + "\n")
    return out


def write_learned(p: Paths) -> tuple[Path, int]:
    """Lessons seen at least PROMOTE_AT times become rules Grok always loads."""
    lessons = [x for x in all_notes(p, ("lesson",)) if x.num("count") >= PROMOTE_AT]
    lessons.sort(key=rank, reverse=True)
    lessons = lessons[:MAX_LEARNED_RULES]
    lines = [
        "# Learned rules (auto-generated by grok-god-mode, do not edit)",
        "",
        "Each rule below came from a real mistake in this project that happened more than once.",
        "Follow them. Change one by editing its lesson file in .grok/memory/lessons/.",
        "",
    ]
    for x in lessons:
        lines.append(f"- {x.title} (seen {x.num('count')}x)")
    if not lessons:
        lines.append("- (none yet: a lesson becomes a rule after it shows up twice)")
    p.rules.mkdir(parents=True, exist_ok=True)
    out = p.rules / "learned.md"
    out.write_text("\n".join(lines) + "\n")
    return out, len(lessons)


def gc(p: Paths, days: int = 90, max_per_kind: int = 200, dry: bool = False) -> dict:
    report = {"merged": [], "archived": []}
    cutoff = (dt.date.today() - dt.timedelta(days=days)).isoformat()
    for kind in KINDS:
        notes = sorted(all_notes(p, (kind,)), key=rank, reverse=True)
        keep: list[Note] = []
        for x in notes:
            twin = next((k for k in keep if similarity(k.title, x.title) >= SIMILAR), None)
            if twin:
                report["merged"].append(f"{x.path.relative_to(p.root)} -> {twin.path.relative_to(p.root)}")
                if not dry:
                    twin.meta["count"] = str(twin.num("count") + max(x.num("count"), 1))
                    twin.meta["hits"] = str(twin.num("hits") + x.num("hits"))
                    if x.body not in twin.body:
                        twin.body += f"\n\nMerged: {x.body}"
                    twin.save()
                    x.path.unlink()
                continue
            keep.append(x)
        for i, x in enumerate(keep):
            stale = kind != "decision" and x.num("hits") == 0 and x.meta.get("last_used", today()) < cutoff
            if stale or i >= max_per_kind:
                report["archived"].append(str(x.path.relative_to(p.root)))
                if not dry:
                    archive_note(p, x.path)
    if not dry:
        write_index(p)
        write_learned(p)
    return report


def archive_note(p: Paths, path: Path) -> Path:
    dest = p.archive / path.parent.name / path.name
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.move(str(path), str(dest))
    return dest


# ----------------------------------------------------------------- models

def detect_ids(text: str) -> list[str]:
    ids = []
    for line in text.splitlines():
        for tok in re.findall(r"[A-Za-z0-9][A-Za-z0-9._\-\[\]=,]*", line):
            t = tok.strip(",")
            if re.fullmatch(r"[a-z][a-z0-9]*(?:[.-][a-z0-9]+)+", t):
                ids.append(t)
                break
    seen, out = set(), []
    for i in ids:
        if i not in seen:
            seen.add(i)
            out.append(i)
    return out


def choose(ids: list[str], profile: str) -> dict:
    usable = [i for i in ids if "fast" not in i]
    tiers = {}
    for tier in TIERS:
        pick = None
        for rx in PREFS[profile][tier]:
            pick = next((i for i in usable if re.search(rx, i) and not (tier in ("build", "scan") and "500k" in i)), None)
            if pick:
                break
        tiers[tier] = pick
    return tiers


def price(model: str | None):
    for rx, pin, pout, src in PRICES:
        if model and re.search(rx, model):
            return pin, pout, src
    return None


def load_models(p: Paths) -> dict:
    return read_json(p.models, {"profile": None, "tiers": {t: None for t in TIERS}, "available": []})


def load_config(p: Paths) -> dict:
    cfg = dict(DEFAULT_CONFIG)
    cfg.update(read_json(p.config, {}))
    return cfg


def sync(p: Paths) -> list[str]:
    """Write model ids and config into workflows and agent files."""
    m, cfg = load_models(p), load_config(p)
    block = {
        "models": {t: m["tiers"].get(t) for t in TIERS},
        "skipCheckSizes": cfg["skip_check_sizes"],
        "specialistsOff": cfg["specialists_off"],
        "maxFixRounds": cfg["max_fix_rounds"],
    }
    new = "const GOD_MODE = " + json.dumps(block) + ";"
    changed = []
    for f in sorted(p.workflows.glob("*.js")) if p.workflows.is_dir() else []:
        text = f.read_text()
        out = re.sub(r"(// god-mode:config:begin\n).*?(\n// god-mode:config:end)", lambda mm: mm.group(1) + new + mm.group(2), text, flags=re.S)
        if out != text:
            f.write_text(out)
            changed.append(str(f.relative_to(p.root)))
    for f in sorted(p.agents.glob("*.md")) if p.agents.is_dir() else []:
        tier = AGENT_TIERS.get(f.stem)
        if not tier:
            continue
        model = m["tiers"].get(tier) or "inherit"
        text = f.read_text()
        out = re.sub(r"(?m)^model: .*$", f"model: {model}", text, count=1)
        if out != text:
            f.write_text(out)
            changed.append(str(f.relative_to(p.root)))
    return changed


def user_config_snippet(m: dict) -> str:
    lines = ["[subagents.models]"]
    for sub, tier in BUILTIN_SUBAGENTS.items():
        if m["tiers"].get(tier):
            lines.append(f'"{sub}" = "{m["tiers"][tier]}"')
    return "\n".join(lines) + "\n"


# ----------------------------------------------------------------- ledger and tuning

def ledger_rows(p: Paths, days: int = 30, kind: str | None = "workflow") -> list[dict]:
    if not p.ledger.exists():
        return []
    cutoff = (dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=days)).isoformat()
    rows = []
    for line in p.ledger.read_text().splitlines():
        try:
            r = json.loads(line)
        except ValueError:
            continue
        if r.get("ts", "") >= cutoff and (kind is None or r.get("type") == kind):
            rows.append(r)
    return rows


def ladder_step(model: str | None, available: list[str], up: bool) -> str | None:
    rungs = []
    for rx in LADDER:
        hit = next((a for a in available if re.search(rx, a) and "fast" not in a), None)
        if hit and hit not in rungs:
            rungs.append(hit)
    if not model or model not in rungs:
        return None
    i = rungs.index(model) + (1 if up else -1)
    return rungs[i] if 0 <= i < len(rungs) else None


def tune(p: Paths, min_runs: int = 8) -> list[dict]:
    rows = ledger_rows(p, days=30)
    m, cfg = load_models(p), load_config(p)
    out: list[dict] = []
    built = [r for r in rows if "build_ok" in r]
    if len(built) >= min_runs:
        recent = built[-min_runs * 2:]
        fail = sum(1 for r in recent if not r["build_ok"]) / len(recent)
        cur = m["tiers"].get("build")
        if fail > 0.3:
            nxt = ladder_step(cur, m.get("available", []), up=True)
            out.append({"what": "build model", "why": f"{fail:.0%} of the last {len(recent)} builds failed review or tests",
                        "change": {"tier": "build", "to": nxt} if nxt else None,
                        "say": f"Move the build step up to {nxt}" if nxt else "Builds fail often; give the planner more detail"})
        elif fail < 0.1:
            nxt = ladder_step(cur, m.get("available", []), up=False)
            if nxt:
                out.append({"what": "build model", "why": f"only {fail:.0%} of the last {len(recent)} builds failed",
                            "change": {"tier": "build", "to": nxt}, "say": f"Try the cheaper {nxt} for the build step"})
    small = [r for r in rows if r.get("size") == "S" and "check_found" in r]
    if len(small) >= min_runs and "S" not in cfg["skip_check_sizes"] and all(int(r["check_found"]) == 0 for r in small[-min_runs:]):
        out.append({"what": "plan check", "why": f"the second-model check found nothing in the last {min_runs} small tasks",
                    "change": {"config": "skip_check_sizes", "add": "S"}, "say": "Skip the plan check for small tasks"})
    caught = [r for r in rows if int(r.get("check_found", 0) or 0) > 0]
    if rows and len(caught) / max(len(rows), 1) >= 0.3:
        out.append({"what": "plan check", "why": f"the check changed the plan in {len(caught)} of {len(rows)} runs",
                    "change": None, "say": "Keep the plan check: it pays for itself"})
    ran = defaultdict(int)
    found = defaultdict(int)
    for r in rows:
        for s in r.get("specialists", []) or []:
            ran[s] += 1
        for s, k in (r.get("specialist_found") or {}).items():
            found[s] += int(k)
    for s, n in sorted(ran.items()):
        if n >= min_runs and found[s] == 0 and s not in cfg["specialists_off"] and s not in ("tests", "security"):
            out.append({"what": f"{s} reviewer", "why": f"ran {n} times and confirmed nothing",
                        "change": {"config": "specialists_off", "add": s}, "say": f"Stop running the {s} reviewer by default"})
    return out


def apply_tune(p: Paths, items: list[dict]) -> list[str]:
    m, cfg = load_models(p), load_config(p)
    done = []
    for it in items:
        ch = it.get("change")
        if not ch:
            continue
        if "tier" in ch and ch.get("to"):
            m["tiers"][ch["tier"]] = ch["to"]
            done.append(it["say"])
        elif "config" in ch:
            lst = cfg.setdefault(ch["config"], [])
            if ch["add"] not in lst:
                lst.append(ch["add"])
                done.append(it["say"])
    m["updated"] = now()
    write_json(p.models, m)
    write_json(p.config, cfg)
    sync(p)
    return done


# ----------------------------------------------------------------- guard hook

DENY_BASH = [
    (r"\bgit\s+push\b[^|;&]*\s(--force(?!-with-lease)|-f)\b", "force push is blocked by grok-god-mode"),
    (r"\bgit\s+push\b[^|;&]*\s(\S+:)?(main|master)\b", "pushing to main or master is blocked: open a PR"),
    (r"\bgit\s+push\b[^|;&]*\s(--delete|-d)\b", "deleting a remote branch is blocked"),
    (r"\bgit\s+push\b[^|;&]*\s:[\w./-]+", "deleting a remote branch is blocked"),
    (r"\brm\s+-[a-zA-Z]*[rf][a-zA-Z]*\s+(/|~|\$HOME|\.\.|\.git)(\s|/?$|/\*)", "recursive delete of a root, home, parent or .git folder"),
    (r"\b(curl|wget)\b[^|]*\|\s*(sudo\s+)?(ba|z)?sh\b", "piping a download into a shell"),
    (r"\bgit\s+clean\s+-[a-zA-Z]*x", "git clean -x deletes ignored files such as .env"),
    (r"(\bcat|\bless|\bhead|\btail|\bmore)\s+[^|;&]*(\.env\b|\.pem\b|id_rsa|\.aws/credentials)", "reading a secrets file"),
]
SECRET_PATH = re.compile(r"(^|/)(\.env(\.[\w.-]+)?|[^/]+\.pem|id_rsa[^/]*|credentials)$")


def guard(event: dict) -> tuple[bool, str]:
    tool = str(event.get("toolName") or event.get("tool_name") or "")
    inp = event.get("toolInput") or event.get("tool_input") or {}
    if not isinstance(inp, dict):
        inp = {"command": str(inp)}
    if tool.lower() in ("bash", "shell", "run_terminal_cmd", "terminal"):
        cmd = str(inp.get("command") or inp.get("cmd") or "")
        for rx, why in DENY_BASH:
            if re.search(rx, cmd):
                if "example" in cmd and ".env" in cmd and "cat" in why:
                    continue
                return False, why
    else:
        path = str(inp.get("file_path") or inp.get("path") or inp.get("target_file") or "")
        if path and SECRET_PATH.search(path) and not path.endswith((".example", ".sample", ".template")):
            return False, f"{Path(path).name} looks like a secrets file"
    return True, ""


# ----------------------------------------------------------------- report and dashboard

def git(p: Paths, *args: str) -> str:
    try:
        return subprocess.run(["git", "-C", str(p.root), *args], capture_output=True, text=True, timeout=20).stdout
    except (OSError, subprocess.SubprocessError):
        return ""


def stats(p: Paths, days: int = 7) -> dict:
    rows = ledger_rows(p, days=days)
    by_wf = Counter(r.get("workflow", "?") for r in rows)
    ok = [r for r in rows if r.get("result") == "pass"]
    notes = all_notes(p)
    kinds = Counter(x.kind for x in notes)
    learned = [x for x in all_notes(p, ("lesson",)) if x.num("count") >= PROMOTE_AT]
    agents = sum(int(r.get("agents", 0) or 0) for r in rows)
    tiers = Counter()
    for r in rows:
        for t, k in (r.get("agents_by_tier") or {}).items():
            tiers[t] += int(k)
    return {
        "runs": len(rows), "by_workflow": dict(by_wf), "passed": len(ok),
        "pass_rate": (len(ok) / len(rows)) if rows else None,
        "check_catches": sum(1 for r in rows if int(r.get("check_found", 0) or 0) > 0),
        "review_findings": sum(int(r.get("review_found", 0) or 0) for r in rows),
        "agents": agents, "agents_by_tier": dict(tiers),
        "memory": dict(kinds), "rules_learned": len(learned), "rows": rows,
    }


def report(p: Paths, since: str = "24 hours ago") -> str:
    s = stats(p, days=1 if "24" in since or "1 day" in since else 7)
    commits = [c for c in git(p, "log", f"--since={since}", "--pretty=format:%h %s", "--no-merges").splitlines() if c][:12]
    m = load_models(p)
    lines = [f"# God mode report, {today()}", ""]
    if s["runs"]:
        pr = f"{s['pass_rate']:.0%}" if s["pass_rate"] is not None else "n/a"
        lines.append(f"- Workflows run: {s['runs']} ({', '.join(f'{k} {v}' for k, v in s['by_workflow'].items())}), passed {pr}")
        lines.append(f"- Plan check changed the plan: {s['check_catches']} times. Review findings confirmed: {s['review_findings']}")
        if s["agents_by_tier"]:
            lines.append("- Agents by model tier: " + ", ".join(f"{t} {k}" for t, k in s["agents_by_tier"].items()))
    else:
        lines.append("- No workflow runs in this window.")
    lines.append(f"- Commits: {len(commits)}")
    lines += [f"  - {c}" for c in commits]
    lines.append(f"- Memory: " + (", ".join(f"{v} {k}s" for k, v in sorted(s["memory"].items())) or "empty") + f"; learned rules: {s['rules_learned']}")
    lines.append("- Models: " + ", ".join(f"{t} {m['tiers'].get(t) or 'session model'}" for t in TIERS))
    sug = tune(p)
    if sug:
        lines += ["", "## Suggested changes (run `godmode.py tune --apply`)"] + [f"- {x['say']}: {x['why']}" for x in sug]
    if p.handoff.exists():
        lines += ["", "## Last handoff", p.handoff.read_text().strip()]
    return "\n".join(lines) + "\n"


def dashboard(p: Paths, out_dir: Path) -> Path:
    s = stats(p, days=14)
    m = load_models(p)
    days = [(dt.date.today() - dt.timedelta(days=i)).isoformat() for i in range(13, -1, -1)]
    per_day = Counter(r.get("ts", "")[:10] for r in s["rows"])
    peak = max([per_day[d] for d in days] + [1])
    bars = []
    for i, d in enumerate(days):
        h = 120 * per_day[d] / peak
        bars.append(f'<rect x="{i * 40 + 6}" y="{130 - h:.1f}" width="28" height="{h:.1f}" rx="5" fill="url(#bar)"/>'
                    f'<text x="{i * 40 + 20}" y="148" text-anchor="middle">{d[8:]}</text>')
    cards = [
        ("Runs, 14 days", s["runs"]),
        ("Passed", f"{s['pass_rate']:.0%}" if s["pass_rate"] is not None else "n/a"),
        ("Plans fixed by the check", s["check_catches"]),
        ("Review findings", s["review_findings"]),
        ("Memory notes", sum(s["memory"].values())),
        ("Learned rules", s["rules_learned"]),
    ]
    tier_rows = []
    for t in TIERS:
        mid = m["tiers"].get(t)
        pr = price(mid)
        cost = f"${pr[0]:g} / ${pr[1]:g}" if pr else "n/a"
        src = {"pool": "weekly pool", "credit": "prepaid credit"}.get(pr[2], "") if pr else ""
        tier_rows.append(f"<tr><td>{t}</td><td>{html.escape(mid or 'session model')}</td><td>{cost}</td><td>{src}</td><td>{s['agents_by_tier'].get(t, 0)}</td></tr>")
    runs = []
    for r in reversed(s["rows"][-12:]):
        runs.append(f"<tr><td>{html.escape(r.get('ts', '')[:16].replace('T', ' '))}</td><td>{html.escape(r.get('workflow', ''))}</td>"
                    f"<td>{html.escape((r.get('task') or '')[:70])}</td><td class='{r.get('result', '')}'>{html.escape(r.get('result', ''))}</td></tr>")
    learned = sorted([x for x in all_notes(p, ("lesson",)) if x.num("count") >= PROMOTE_AT], key=rank, reverse=True)[:8]
    doc = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>God mode dashboard</title><style>
body{{margin:0;background:#0b0b0d;color:#f5f5f7;font:15px/1.5 -apple-system,BlinkMacSystemFont,"Inter","Segoe UI",sans-serif}}
main{{max-width:1080px;margin:0 auto;padding:48px 28px}}h1{{font-size:34px;letter-spacing:-.02em;margin:0}}
.sub{{color:#8e8e93;margin:4px 0 32px}}.cards{{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}}
.card{{background:#161618;border:1px solid #232326;border-radius:16px;padding:18px}}.card b{{display:block;font-size:30px;letter-spacing:-.02em}}
.card span{{color:#8e8e93;font-size:13px}}section{{margin-top:28px;background:#161618;border:1px solid #232326;border-radius:16px;padding:22px}}
h2{{font-size:15px;margin:0 0 14px;color:#c7c7cc;font-weight:600}}table{{width:100%;border-collapse:collapse}}td,th{{padding:9px 6px;border-top:1px solid #232326;text-align:left}}th{{color:#8e8e93;font-weight:500;font-size:13px;border-top:0}}
svg text{{fill:#8e8e93;font-size:11px}}.pass{{color:#34c759}}.fail{{color:#ff453a}}.partial{{color:#ffd60a}}li{{margin:4px 0}}
@media(max-width:800px){{.cards{{grid-template-columns:repeat(2,1fr)}}}}</style></head><body><main>
<h1>God mode</h1><div class="sub">{html.escape(p.root.name)} · updated {now()[:16].replace('T', ' ')} UTC</div>
<div class="cards">{''.join(f'<div class="card"><b>{v}</b><span>{k}</span></div>' for k, v in cards)}</div>
<section><h2>Workflow runs per day</h2><svg viewBox="0 0 560 156" width="100%"><defs><linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#c8901f"/></linearGradient></defs>{''.join(bars)}</svg></section>
<section><h2>Model per step</h2><table><tr><th>step</th><th>model</th><th>USD per 1M in / out</th><th>paid from</th><th>agents run</th></tr>{''.join(tier_rows)}</table></section>
<section><h2>Latest runs</h2><table>{''.join(runs) or '<tr><td>No runs yet</td></tr>'}</table></section>
<section><h2>Rules the team learned</h2><ul>{''.join(f'<li>{html.escape(x.title)} <span class="sub">seen {x.num("count")}x</span></li>' for x in learned) or '<li>None yet</li>'}</ul></section>
</main></body></html>"""
    out_dir.mkdir(parents=True, exist_ok=True)
    out = out_dir / "index.html"
    out.write_text(doc)
    return out


# ----------------------------------------------------------------- init

INSTALL_MAP = [
    ("agents", ".grok/agents", "*.md"),
    ("workflows", ".grok/workflows", "*.js"),
    ("skills", ".grok/skills", "*/SKILL.md"),
    ("rules", ".grok/rules", "*.md"),
    ("orders", ".grok/god-mode/orders", "*.md"),
]

PERMISSIONS = """
# grok-god-mode: safe commands run without a prompt, dangerous ones never run.
[permission]
rules = [
  { action = "allow", tool = "bash", pattern = "python3 .grok/god-mode/godmode.py *" },
  { action = "allow", tool = "bash", pattern = "git status*" },
  { action = "allow", tool = "bash", pattern = "git diff*" },
  { action = "allow", tool = "bash", pattern = "git log*" },
  { action = "allow", tool = "bash", pattern = "git rev-parse*" },
  { action = "deny",  tool = "bash", pattern = "git push --force*" },
  { action = "deny",  tool = "bash", pattern = "rm -rf /*" },
]
"""

GITIGNORE = "\n# grok-god-mode: local run log and generated dashboard\n.grok/god-mode/ledger.jsonl\n.grok/god-mode/dashboard/\n.grok/god-mode/pr.md\n"


def copy_tree(src_dir: Path, dst_dir: Path, pattern: str, force: bool, log: list) -> None:
    for f in sorted(src_dir.glob(pattern)):
        rel = f.relative_to(src_dir)
        dst = dst_dir / rel
        if dst.exists() and not force:
            log.append(("skip", dst))
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(f, dst)
        log.append(("add", dst))


def init(target: Path, force: bool = False, ci: bool = False, profile: str = "auto", models: bool = True, out=print) -> Paths:
    target = target.resolve()
    if not target.is_dir():
        raise SystemExit(f"not a folder: {target}")
    p = Paths(target)
    log: list = []
    for src, dst, pat in INSTALL_MAP:
        copy_tree(SRC / src, target / dst, pat, force, log)
    p.gm.mkdir(parents=True, exist_ok=True)
    for f in ("godmode.py",):
        shutil.copy2(SRC / f, p.gm / f)
        log.append(("add", p.gm / f))
    hooks = json.loads((SRC / "hooks" / "hooks.json").read_text())
    hp = p.grok / "hooks" / "god-mode.json"  # project hooks: /hooks-trust once
    if not hp.exists() or force:
        write_json(hp, hooks)
        log.append(("add", hp))
    for kind in KINDS:
        p.kind_dir(kind).mkdir(parents=True, exist_ok=True)
        keep = p.kind_dir(kind) / ".gitkeep"
        keep.touch()
    seed = SRC / "memory"
    for f in sorted(seed.glob("*/*.md")):
        dst = p.mem / f.relative_to(seed)
        if not dst.exists():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(f, dst)
            log.append(("add", dst))
    cfg_toml = p.grok / "config.toml"
    if cfg_toml.exists() and "[permission]" in cfg_toml.read_text():
        out(f"! {cfg_toml.relative_to(target)} already has [permission]. Add these rules by hand:\n{PERMISSIONS}")
    else:
        with cfg_toml.open("a") as fh:
            fh.write(PERMISSIONS)
        log.append(("add", cfg_toml))
    gi = target / ".gitignore"
    if ".grok/god-mode/ledger.jsonl" not in (gi.read_text() if gi.exists() else ""):
        with gi.open("a") as fh:
            fh.write(GITIGNORE)
    if not p.config.exists():
        write_json(p.config, DEFAULT_CONFIG)
    if ci:
        dst = target / ".github" / "workflows" / "god-mode-review.yml"
        if not dst.exists() or force:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(SRC / "ci" / "god-mode-review.yml", dst)
            log.append(("add", dst))
    if models:
        text = run_grok_models()
        if text:
            set_models(p, text, profile, out=lambda *_: None)
        elif not p.models.exists():
            write_json(p.models, {"profile": None, "tiers": {t: None for t in TIERS}, "available": [], "updated": now()})
    elif not p.models.exists():
        write_json(p.models, {"profile": None, "tiers": {t: None for t in TIERS}, "available": [], "updated": now()})
    sync(p)
    write_index(p)
    write_learned(p)
    added = [x for a, x in log if a == "add"]
    skipped = [x for a, x in log if a == "skip"]
    out(f"god mode installed in {target}")
    out(f"  {len(added)} files added, {len(skipped)} kept as they were" + (" (use --force to replace)" if skipped else ""))
    m = load_models(p)
    out("  models: " + ", ".join(f"{t} {m['tiers'].get(t) or 'session model'}" for t in TIERS))
    out("\nNext, inside Grok Build in this folder:")
    out("  /hooks-trust            once, so the guard and the run log can work")
    out("  /ship-it <what to build>")
    out("  /remote                 optional: approve agents from your phone")
    return p


def run_grok_models() -> str:
    exe = shutil.which("grok")
    if not exe:
        return ""
    try:
        r = subprocess.run([exe, "models"], capture_output=True, text=True, timeout=30)
        return r.stdout
    except (OSError, subprocess.SubprocessError):
        return ""


def set_models(p: Paths, text: str, profile: str = "auto", out=print) -> dict:
    ids = detect_ids(text)
    if profile == "auto":
        profile = "mixed" if any(THIRD_PARTY.search(i) for i in ids) else "pool"
    tiers = choose(ids, profile)
    m = {"profile": profile, "tiers": tiers, "available": ids, "updated": now()}
    write_json(p.models, m)
    sync(p)
    out(f"profile: {profile}")
    for t in TIERS:
        pr = price(tiers[t])
        out(f"  {t:<6} {tiers[t] or 'session model'}" + (f"   ${pr[0]:g} in / ${pr[1]:g} out per 1M" if pr else ""))
    return m


# ----------------------------------------------------------------- CLI

def cmd_init(a):
    init(Path(a.target), force=a.force, ci=a.ci, profile=a.profile, models=not a.no_models)


def cmd_doctor(a):
    p = P()
    checks = []
    exe = shutil.which("grok")
    ver = ""
    if exe:
        try:
            ver = subprocess.run([exe, "--version"], capture_output=True, text=True, timeout=15).stdout.strip()
        except (OSError, subprocess.SubprocessError):
            ver = "?"
    checks.append(("grok CLI", bool(exe), ver or "not found: curl -fsSL https://x.ai/cli/unified/install.sh | bash"))
    checks.append(("python", sys.version_info >= (3, 9), sys.version.split()[0]))
    for label, path in [("workflows", p.workflows), ("agents", p.agents), ("hooks", p.grok / "hooks" / "god-mode.json"),
                        ("memory", p.mem), ("models.json", p.models)]:
        checks.append((label, path.exists(), str(path.relative_to(p.root)) if path.exists() else "missing: run init"))
    m = load_models(p)
    checks.append(("model per step", any(m["tiers"].values()), ", ".join(f"{t}={m['tiers'].get(t) or '-'}" for t in TIERS)))
    trusted = Path.home() / ".grok" / "trusted_folders.toml"
    tr = trusted.exists() and str(p.root) in trusted.read_text()
    checks.append(("hooks trusted", tr, "yes" if tr else "run /hooks-trust in Grok Build"))
    idx = p.rules / "memory-index.md"
    size = len(idx.read_text()) // 4 if idx.exists() else 0
    checks.append(("memory index", idx.exists() and size < 2500, f"about {size} tokens per session"))
    for label, okay, note in checks:
        print(f"{'ok ' if okay else '-- '} {label:<15} {note}")


def cmd_models(a):
    p = P()
    if a.action == "auto":
        text = Path(a.from_file).read_text() if a.from_file else run_grok_models()
        if not text:
            raise SystemExit("`grok models` gave nothing. Install Grok Build or pass --from-file")
        set_models(p, text, a.profile)
    elif a.action == "set":
        m = load_models(p)
        for kv in a.pairs:
            t, _, v = kv.partition("=")
            if t not in TIERS:
                raise SystemExit(f"tier must be one of {TIERS}")
            m["tiers"][t] = v or None
        m["updated"] = now()
        write_json(p.models, m)
        sync(p)
        print("saved and synced")
    elif a.action == "sync":
        for f in sync(p):
            print("updated", f)
    elif a.action == "snippet":
        print("# add to ~/.grok/config.toml so Grok's own subagents follow the same routing")
        print(user_config_snippet(load_models(p)))
    else:
        m = load_models(p)
        print(f"profile: {m.get('profile')}")
        for t in TIERS:
            pr = price(m["tiers"].get(t))
            print(f"  {t:<6} {m['tiers'].get(t) or 'session model'}" + (f"   ${pr[0]:g} / ${pr[1]:g} per 1M, {pr[2]}" if pr else ""))


def read_body(v: str | None) -> str:
    if v == "-":
        return sys.stdin.read()
    return v or ""


def cmd_memory(a):
    p = P()
    if a.action == "add":
        n, merged = add_note(p, a.kind, a.title, read_body(a.body), split(a.tags), split(a.paths), a.source or "")
        write_index(p)
        if a.kind == "lesson":
            write_learned(p)
        print(("merged into " if merged else "added ") + str(n.path.relative_to(p.root)) + f" (seen {n.num('count')}x)")
    elif a.action == "recall":
        kinds = tuple(split(a.kind)) or KINDS
        res = recall(p, a.query, kinds, a.n, split(a.files), touch=not a.peek)
        if a.json:
            print(json.dumps([{"title": x.title, "kind": x.kind, "file": str(x.path.relative_to(p.root)), "score": round(s, 2), "body": x.body[:600]} for s, x in res], indent=2))
            return
        if not res:
            print("nothing in memory for this yet")
        for s, x in res:
            print(f"[{x.kind}] {x.title}  ({x.path.relative_to(p.root)})")
            for ln in x.body.splitlines()[:4]:
                print(f"    {ln}")
    elif a.action == "index":
        print(write_index(p).relative_to(p.root))
    elif a.action == "gc":
        r = gc(p, a.days, a.max, a.dry_run)
        if a.json:
            print(json.dumps(r, indent=2))
        else:
            print(f"merged {len(r['merged'])}, archived {len(r['archived'])}" + (" (dry run)" if a.dry_run else ""))
            for line in r["merged"] + r["archived"]:
                print("  " + line)
    elif a.action == "archive":
        for f in a.files_pos:
            src = (p.root / f).resolve()
            if p.mem.resolve() in src.parents and src.exists():
                print("archived", archive_note(p, src).relative_to(p.root))
        write_index(p)
    elif a.action == "handoff":
        text = read_body(a.body or "-").strip()
        save_handoff(p, text)
        write_index(p)
        print("handoff saved")
    elif a.action == "stats":
        notes = all_notes(p)
        c = Counter(x.kind for x in notes)
        print(", ".join(f"{k}: {c.get(k, 0)}" for k in KINDS))
        idx = p.rules / "memory-index.md"
        print(f"index: about {len(idx.read_text()) // 4 if idx.exists() else 0} tokens loaded per session")


def split(v) -> list[str]:
    if not v:
        return []
    if isinstance(v, list):
        return [x for item in v for x in split(item)]
    return [x.strip() for x in str(v).split(",") if x.strip()]


def cmd_learn(a):
    p = P()
    if a.action == "add":
        kind = "check" if a.check else "lesson"
        n, merged = add_note(p, kind, a.text, a.evidence or "", split(a.tags), split(a.paths), a.source or "")
        _, total = write_learned(p)
        write_index(p)
        state = "rule" if kind == "lesson" and n.num("count") >= PROMOTE_AT else kind
        print(f"{'merged' if merged else 'added'}: {n.title} (seen {n.num('count')}x, now a {state}; {total} learned rules)")
    else:
        out, total = write_learned(p)
        print(f"{out.relative_to(p.root)}: {total} rules")


def cmd_ledger(a):
    p = P()
    if a.action == "add":
        row = json.loads(a.json) if a.json else {}
        row.setdefault("type", "workflow")
        row["ts"] = now()
        p.ledger.parent.mkdir(parents=True, exist_ok=True)
        with p.ledger.open("a") as fh:
            fh.write(json.dumps(row) + "\n")
        print("logged")
    else:
        s = stats(p, a.days)
        s.pop("rows")
        print(json.dumps(s, indent=2))


def cmd_tune(a):
    p = P()
    items = tune(p, a.min_runs)
    if not items:
        print(f"nothing to change yet (needs at least {a.min_runs} runs of a kind in the last 30 days)")
        return
    for it in items:
        print(f"- {it['say']}: {it['why']}")
    if a.apply:
        for d in apply_tune(p, items):
            print("applied:", d)
    (p.gm / "tune.md").write_text("\n".join(f"- {i['say']}: {i['why']}" for i in items) + "\n")


def cmd_report(a):
    text = report(P(), a.since)
    if a.out:
        Path(a.out).write_text(text)
    print(text)


def cmd_dashboard(a):
    p = P()
    out = dashboard(p, Path(a.out) if a.out else p.gm / "dashboard")
    print(out)


def cmd_hook(a):
    raw = sys.stdin.read()
    try:
        event = json.loads(raw) if raw.strip() else {}
    except ValueError:
        event = {}
    if a.name == "guard":
        if os.environ.get("GOD_MODE_GUARD") == "off":
            return
        ok, why = guard(event)
        if not ok:
            print(json.dumps({"decision": "deny", "reason": why}))
            sys.exit(2)
    elif a.name == "ledger":
        p = P()
        row = {"type": "event", "ts": now(), "event": event.get("hookEventName") or os.environ.get("GROK_HOOK_EVENT", ""),
               "session": event.get("sessionId") or os.environ.get("GROK_SESSION_ID", ""), "tool": event.get("toolName", "")}
        try:
            p.ledger.parent.mkdir(parents=True, exist_ok=True)
            with p.ledger.open("a") as fh:
                fh.write(json.dumps(row) + "\n")
        except OSError:
            pass


def cmd_ci_extract(a):
    raw = Path(a.file).read_text() if a.file != "-" else sys.stdin.read()
    text = raw
    try:
        data = json.loads(raw)
        for key in ("result", "text", "content", "message", "output", "response"):
            v = data.get(key) if isinstance(data, dict) else None
            if isinstance(v, str) and v.strip():
                text = v
                break
            if isinstance(v, list):
                text = "".join(x.get("text", "") if isinstance(x, dict) else str(x) for x in v) or text
                break
    except ValueError:
        pass
    print(text.strip())


def main(argv=None):
    ap = argparse.ArgumentParser(prog="godmode.py", description="grok-god-mode " + VERSION)
    sub = ap.add_subparsers(dest="cmd", required=True)

    s = sub.add_parser("init", help="install into a project")
    s.add_argument("target", nargs="?", default=".")
    s.add_argument("--force", action="store_true", help="replace files that already exist")
    s.add_argument("--ci", action="store_true", help="also add the GitHub Actions review")
    s.add_argument("--profile", default="auto", choices=["auto", "pool", "mixed"])
    s.add_argument("--no-models", action="store_true")
    s.set_defaults(fn=cmd_init)

    s = sub.add_parser("doctor", help="check the install")
    s.set_defaults(fn=cmd_doctor)

    s = sub.add_parser("models", help="which model runs each step")
    s.add_argument("action", nargs="?", default="show", choices=["show", "auto", "set", "sync", "snippet"])
    s.add_argument("pairs", nargs="*", help="for set: plan=ID check=ID build=ID scan=ID")
    s.add_argument("--profile", default="auto", choices=["auto", "pool", "mixed"])
    s.add_argument("--from-file")
    s.set_defaults(fn=cmd_models)

    s = sub.add_parser("memory", help="shared project memory")
    s.add_argument("action", choices=["add", "recall", "index", "gc", "archive", "handoff", "stats"])
    s.add_argument("kind_or_query", nargs="?", default="")
    s.add_argument("title", nargs="?", default="")
    s.add_argument("files_pos", nargs="*", default=[])
    s.add_argument("--body")
    s.add_argument("--tags")
    s.add_argument("--paths")
    s.add_argument("--source")
    s.add_argument("--kind")
    s.add_argument("--files", nargs="*")
    s.add_argument("-n", type=int, default=5)
    s.add_argument("--peek", action="store_true", help="recall without counting a hit")
    s.add_argument("--json", action="store_true")
    s.add_argument("--days", type=int, default=90)
    s.add_argument("--max", type=int, default=200)
    s.add_argument("--dry-run", action="store_true")
    s.set_defaults(fn=cmd_memory)

    s = sub.add_parser("learn", help="turn mistakes into rules and checks")
    s.add_argument("action", choices=["add", "rules"])
    s.add_argument("text", nargs="?", default="")
    s.add_argument("--check", action="store_true", help="save as a review check instead of a rule")
    s.add_argument("--evidence")
    s.add_argument("--tags")
    s.add_argument("--paths")
    s.add_argument("--source")
    s.set_defaults(fn=cmd_learn)

    s = sub.add_parser("ledger", help="the run log")
    s.add_argument("action", choices=["add", "stats"])
    s.add_argument("--json")
    s.add_argument("--days", type=int, default=7)
    s.set_defaults(fn=cmd_ledger)

    s = sub.add_parser("tune", help="suggest model and pipeline changes from recent runs")
    s.add_argument("--apply", action="store_true")
    s.add_argument("--min-runs", type=int, default=8)
    s.set_defaults(fn=cmd_tune)

    s = sub.add_parser("report", help="the morning report")
    s.add_argument("--since", default="24 hours ago")
    s.add_argument("--out")
    s.set_defaults(fn=cmd_report)

    s = sub.add_parser("dashboard", help="write the HTML dashboard")
    s.add_argument("--out")
    s.set_defaults(fn=cmd_dashboard)

    s = sub.add_parser("hook", help="entry point for Grok Build hooks")
    s.add_argument("name", choices=["guard", "ledger"])
    s.set_defaults(fn=cmd_hook)

    s = sub.add_parser("ci-extract", help="pull the answer text out of grok --output-format json")
    s.add_argument("file", nargs="?", default="-")
    s.set_defaults(fn=cmd_ci_extract)

    a = ap.parse_args(argv)
    if a.cmd == "memory":
        # positional layout: add KIND TITLE | recall QUERY | archive FILE...
        if a.action == "add":
            a.kind, a.title = a.kind_or_query, a.title
            if not a.title:
                raise SystemExit('usage: memory add KIND "TITLE" [--body TEXT|-]')
        elif a.action == "recall":
            a.query = " ".join(x for x in [a.kind_or_query, a.title] if x)
        elif a.action == "archive":
            a.files_pos = [x for x in [a.kind_or_query, a.title, *a.files_pos] if x]
        elif a.action == "handoff" and a.kind_or_query and not a.body:
            a.body = a.kind_or_query
    a.fn(a)


if __name__ == "__main__":
    main()
