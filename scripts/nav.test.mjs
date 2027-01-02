import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const nav = readFileSync(join(ROOT, "app/components/Nav.tsx"), "utf8");
const hondaHub = readFileSync(join(ROOT, "app/honda-repair-crown-point-in/page.tsx"), "utf8");
const allMakes = readFileSync(join(ROOT, "app/all-makes-repair-crown-point-in/page.tsx"), "utf8");

test("nav labels used cars for sale and links to /inventory", () => {
  assert.match(nav, /Used Cars for Sale/);
  assert.match(nav, /href="\/inventory"/);
  assert.doesNotMatch(nav, />Inventory</);
});

test("services dropdown points to all makes and models, not Honda Repair", () => {
  assert.match(nav, /All Makes & Models/);
  assert.match(nav, /\/all-makes-repair-crown-point-in/);
  assert.doesNotMatch(nav, /Honda Repair/);
  assert.doesNotMatch(nav, /\/honda-repair-crown-point-in/);
});

test("Honda repair hub URL stays live and the all-makes page links to it", () => {
  assert.match(hondaHub, /Honda Repair and Diagnostics in Crown Point, IN/);
  assert.match(allMakes, /href="\/honda-repair-crown-point-in"/);
  assert.match(allMakes, /domestic, Asian, and European/);
  assert.match(allMakes, /cars, trucks, and SUVs/);
});
