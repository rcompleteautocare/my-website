#!/usr/bin/env node
// Sync MCP servers from Claude Code's .mcp.json into Codex's project config
// (.codex/config.toml). Run from the repo root: node scripts/sync-mcp.mjs
//
// Codex does not expand ${VAR} inside config.toml strings. It has dedicated
// keys instead, so references are mapped onto those:
//   "env":     { "TOKEN": "${TOKEN}" }               -> env_vars = ["TOKEN"]
//   "headers": { "Authorization": "Bearer ${TOKEN}" } -> bearer_token_env_var = "TOKEN"
//   "headers": { "X-Api-Key": "${KEY}" }             -> [..env_http_headers] "X-Api-Key" = "KEY"
// A server that uses ${VAR} anywhere else (url, command, args, a default such
// as ${VAR:-x}) cannot be expressed in Codex, so it is skipped with a warning
// instead of being written with a literal "$VAR" in it.
//
// Only the block between the two marker comments is rewritten. Everything
// else in .codex/config.toml is left as it is.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const INPUT_PATH = resolve(".mcp.json");
const OUTPUT_PATH = resolve(".codex/config.toml");

const BEGIN = "# >>> MCP servers synced from .mcp.json by scripts/sync-mcp.mjs. Do not edit this block. >>>";
const END = "# <<< end of synced MCP servers <<<";
// First line of the file the earlier version of this script wrote whole.
const OLD_HEADER = "# Auto-generated from .mcp.json by scripts/sync-mcp.mjs";

const HAS_REF = /\$\{/;
const WHOLE_REF = /^\$\{([A-Za-z_][A-Za-z0-9_]*)\}$/;
const BEARER_REF = /^Bearer \$\{([A-Za-z_][A-Za-z0-9_]*)\}$/;

const notes = [];

function fail(message) {
  console.error(`sync-mcp: ${message}`);
  process.exit(1);
}

// JSON string escapes are all valid TOML basic-string escapes.
const str = (value) => JSON.stringify(String(value));
const key = (name) => (/^[A-Za-z0-9_-]+$/.test(name) ? name : str(name));
const list = (values) => `[${values.map(str).join(", ")}]`;

function table(path, entries) {
  if (entries.length === 0) return [];
  return ["", `[${path}]`, ...entries.map(([k, v]) => `${key(k)} = ${str(v)}`)];
}

/** Returns the TOML for one server, or null when Codex cannot express it. */
function formatServer(name, config) {
  const path = `mcp_servers.${key(name)}`;
  const lines = [`[${path}]`];
  const problems = [];
  const tables = [];

  if (typeof config?.url === "string") {
    if (config.type === "ws") problems.push("WebSocket servers are not supported by Codex");
    if (HAS_REF.test(config.url)) problems.push("url contains ${VAR}");
    lines.push(`url = ${str(config.url)}`);

    const fixed = [];
    const fromEnv = [];
    for (const [header, raw] of Object.entries(config.headers ?? {})) {
      const value = String(raw);
      const bearer = BEARER_REF.exec(value);
      const whole = WHOLE_REF.exec(value);
      if (header.toLowerCase() === "authorization" && bearer) {
        lines.push(`bearer_token_env_var = ${str(bearer[1])}`);
      } else if (whole) {
        fromEnv.push([header, whole[1]]);
      } else if (HAS_REF.test(value)) {
        problems.push(`header ${header} mixes text with \${VAR}`);
      } else {
        fixed.push([header, value]);
      }
    }
    tables.push(...table(`${path}.http_headers`, fixed), ...table(`${path}.env_http_headers`, fromEnv));

    if (config.type === "sse" && problems.length === 0) {
      notes.push(`${name}: uses SSE. Codex documents streamable HTTP only, so it may not connect.`);
    }
  } else if (typeof config?.command === "string") {
    if (HAS_REF.test(config.command)) problems.push("command contains ${VAR}");
    lines.push(`command = ${str(config.command)}`);

    const args = Array.isArray(config.args) ? config.args.map(String) : [];
    if (args.some((arg) => HAS_REF.test(arg))) problems.push("args contain ${VAR}");
    if (args.length > 0) lines.push(`args = ${list(args)}`);

    const fixed = [];
    const forwarded = [];
    for (const [envName, raw] of Object.entries(config.env ?? {})) {
      const value = String(raw);
      const whole = WHOLE_REF.exec(value);
      if (whole && whole[1] === envName) {
        forwarded.push(envName);
      } else if (HAS_REF.test(value)) {
        problems.push(`env ${envName} is not a plain "\${${envName}}" reference`);
      } else {
        fixed.push([envName, value]);
      }
    }
    if (forwarded.length > 0) lines.push(`env_vars = ${list(forwarded)}`);
    tables.push(...table(`${path}.env`, fixed));
  } else {
    problems.push("no command or url");
  }

  if (problems.length > 0) {
    notes.push(`${name}: skipped (${problems.join("; ")}).`);
    return null;
  }
  return [...lines, ...tables].join("\n");
}

function readServers() {
  if (!existsSync(INPUT_PATH)) {
    fail(`no .mcp.json at ${INPUT_PATH}. Run this from the repo root.`);
  }
  let parsed;
  try {
    parsed = JSON.parse(readFileSync(INPUT_PATH, "utf8"));
  } catch (error) {
    fail(`.mcp.json is not valid JSON: ${error.message}`);
  }
  const servers = parsed?.mcpServers ?? {};
  if (typeof servers !== "object" || Array.isArray(servers)) {
    fail('"mcpServers" in .mcp.json must be an object.');
  }
  return servers;
}

/** Splits the current config into the text outside the synced block. */
function readOutside() {
  if (!existsSync(OUTPUT_PATH)) return { current: null, before: "", after: "\n" };
  const current = readFileSync(OUTPUT_PATH, "utf8");
  const start = current.indexOf(BEGIN);
  const end = current.indexOf(END);
  if (start !== -1 && end > start) {
    return { current, before: current.slice(0, start), after: current.slice(end + END.length) };
  }
  if (current.startsWith(OLD_HEADER)) return { current, before: "", after: "\n" };
  const rest = current.trimEnd();
  return { current, before: rest ? `${rest}\n\n` : "", after: "\n" };
}

function main() {
  const servers = readServers();
  const names = Object.keys(servers);
  const written = [];
  const sections = [];
  for (const name of names) {
    const section = formatServer(name, servers[name]);
    if (section !== null) {
      written.push(name);
      sections.push(section);
    }
  }

  const { current, before, after } = readOutside();

  // A server defined both by hand and in the synced block is a duplicate
  // table, which makes the whole config file invalid.
  const outside = before + after;
  for (const name of written) {
    const header = `[mcp_servers.${key(name)}`;
    const clash = outside.split("\n").some((line) => {
      const trimmed = line.trim();
      return trimmed.startsWith(`${header}]`) || trimmed.startsWith(`${header}.`);
    });
    if (clash) {
      fail(`.codex/config.toml already defines ${header}] outside the synced block. Remove it there or rename the server in .mcp.json.`);
    }
  }

  const body = sections.length > 0 ? sections.join("\n\n") : "# (no servers)";
  const next = `${before}${BEGIN}\n${body}\n${END}${after}`;

  if (next === current) {
    console.log(`Already up to date: ${written.length} of ${names.length} MCP server(s) in ${OUTPUT_PATH}`);
  } else {
    mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
    writeFileSync(OUTPUT_PATH, next, "utf8");
    console.log(`Synced ${written.length} of ${names.length} MCP server(s) to ${OUTPUT_PATH}`);
  }
  for (const note of notes) console.warn(`  note: ${note}`);
}

main();
