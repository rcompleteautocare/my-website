import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const inventory = readFileSync(new URL("../data/inventory.ts", import.meta.url), "utf8");
const listingPages = [
  "app/inventory/page.tsx",
  "app/inventory/[slug]/page.tsx",
  "app/components/InventoryDescription.tsx",
].map((path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));

test("Civic listing never publishes the replaced-cluster odometer reading", () => {
  const sources = [inventory, ...listingPages].join("\n");
  assert.equal(sources.includes("83230"), false);
  assert.equal(sources.includes("83,230"), false);
});

test("Civic listing discloses TMU mileage and the true mileage", () => {
  assert.match(inventory, /TMU \/ Not Actual Mileage — true mileage approx\. 120,768/);
  assert.match(inventory, /TMU \/ NOT ACTUAL MILEAGE/);
  assert.match(inventory, /ends in 026275/);
  assert.match(inventory, /price: 11998/);
});
