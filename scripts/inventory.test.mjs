import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import {
  INVENTORY,
  VIN_PENDING_SLUGS,
  assertInventoryIntegrity,
  availableVehicles,
  hasFullVin,
  isPublishedStatus,
  isTmuOdometer,
  listedVehicles,
  soldPageExpired,
  vinDisplay,
} from "../data/inventory.ts";
import { photosFor } from "../lib/inventory-photos.ts";
import { vehicleJsonLd } from "../lib/inventory-schema.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const FORBIDDEN_CLUSTER = [`${83}${230}`, `83,${230}`];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === ".next") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, files);
    else if (/\.(ts|tsx|js|jsx|mjs|md|txt|json)$/.test(entry.name)) files.push(path);
  }
  return files;
}

test("Civic listing never publishes the replaced-cluster odometer reading", () => {
  const hits = [];
  for (const file of walk(ROOT)) {
    const text = readFileSync(file, "utf8");
    if (FORBIDDEN_CLUSTER.some((value) => text.includes(value))) hits.push(file);
  }
  assert.deepEqual(hits, []);
});

test("Civic listing discloses TMU mileage and the true mileage", () => {
  const civic = INVENTORY.find((vehicle) => vehicle.slug === "2017-honda-civic-lx");
  assert.ok(civic);
  assert.equal(civic.odometerStatus, "tmu");
  assert.match(civic.mileageNote, /TMU \/ Not Actual Mileage — true mileage approx\. 120,768/);
  assert.match(civic.description, /TMU \/ NOT ACTUAL MILEAGE/);
  assert.equal(vinDisplay(civic), civic.vin ?? "VIN ends in 026275");
  assert.equal(civic.price, 11998);
});

test("TMU JSON-LD does not publish a bare mileageFromOdometer", () => {
  for (const vehicle of INVENTORY) {
    if (!isTmuOdometer(vehicle)) continue;
    const json = vehicleJsonLd(vehicle, photosFor(vehicle));
    const serialized = JSON.stringify(json);
    assert.equal("mileageFromOdometer" in json, false);
    assert.match(String(json.name), /TMU|Not Actual Mileage/i);
    assert.match(String(json.description), /TMU|Not Actual Mileage/i);
    assert.equal(FORBIDDEN_CLUSTER.some((value) => serialized.includes(value)), false);
  }
});

test("inventory slugs are unique", () => {
  const slugs = INVENTORY.map((vehicle) => vehicle.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("published vehicles have a full VIN unless the Civic VIN is still pending", () => {
  assertInventoryIntegrity();
  for (const vehicle of INVENTORY.filter((item) => isPublishedStatus(item.status))) {
    if (hasFullVin(vehicle)) continue;
    assert.equal(VIN_PENDING_SLUGS.has(vehicle.slug), true);
    assert.ok(vehicle.vinPendingDisplay);
  }
});

test("sold cars leave the for-sale lists immediately", () => {
  const sold = {
    ...INVENTORY[0],
    slug: "sold-example",
    status: "sold",
    soldAt: "2026-12-01",
  };
  assert.equal(listedVehicles().some((vehicle) => vehicle.status === "sold"), false);
  assert.equal(availableVehicles().some((vehicle) => vehicle.status === "sold"), false);
  assert.equal(soldPageExpired(sold, new Date("2026-12-20T00:00:00Z")), false);
  assert.equal(soldPageExpired(sold, new Date("2027-01-20T00:00:00Z")), true);
});

test("photo lists come from the public/inventory/<slug> folder convention", () => {
  for (const vehicle of listedVehicles()) {
    const photos = photosFor(vehicle);
    assert.ok(photos.length > 0, `${vehicle.slug} has no photos`);
    for (const photo of photos) {
      assert.match(photo.src, new RegExp(`^/inventory/${vehicle.slug}/${vehicle.slug}-\\d+\\.`));
    }
  }
});
