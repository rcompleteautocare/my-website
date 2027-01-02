import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const inventory = readFileSync(join(ROOT, "data/inventory.ts"), "utf8");
const schema = readFileSync(join(ROOT, "lib/inventory-schema.ts"), "utf8");
const FORBIDDEN_CLUSTER = [`${83}${230}`, `83,${230}`];
const CIVIC_VIN = "19XFC2F59HE026275";

function walk(dir, files = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === ".next") continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path, files);
    else if (/\.(ts|tsx|js|jsx|mjs|md|txt|json)$/.test(entry.name)) files.push(path);
  }
  return files;
}

function vehicleBlocks(source) {
  return source.split(/slug:\s*"/).slice(1).map((block) => {
    const slug = block.slice(0, block.indexOf('"'));
    const status = (block.match(/status:\s*"([^"]+)"/) || [])[1];
    const vin = (block.match(/\n\s*vin:\s*"([^"]+)"/) || [])[1];
    const drivetrain = (block.match(/drivetrain:\s*"([^"]+)"/) || [])[1];
    const odometerStatus = (block.match(/odometerStatus:\s*"([^"]+)"/) || [])[1];
    return { slug, status, vin, drivetrain, odometerStatus, block };
  });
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
  assert.match(inventory, /odometerStatus: "tmu"/);
  assert.match(inventory, /TMU \/ Not Actual Mileage — true mileage approx\. 120,768/);
  assert.match(inventory, /TMU \/ NOT ACTUAL MILEAGE/);
  assert.match(inventory, /vin: "19XFC2F59HE026275"/);
  assert.match(inventory, /drivetrain: "FWD"/);
  assert.equal(inventory.includes("VIN ends in 026275"), false);
  assert.equal(inventory.includes("vinPendingDisplay"), false);
  assert.match(inventory, /price: 11998/);
});

test("TMU JSON-LD does not publish a bare mileageFromOdometer", () => {
  assert.match(schema, /if \(tmu\)/);
  assert.match(schema, /odometerStatus/);
  const tmuBranch = schema.slice(schema.indexOf("if (tmu)"), schema.indexOf("} else if (vehicle.actualMileage)"));
  assert.equal(tmuBranch.includes("mileageFromOdometer"), false);
  assert.match(schema, /mileageFromOdometer/);
  for (const vehicle of vehicleBlocks(inventory)) {
    if (vehicle.odometerStatus !== "tmu" && vehicle.odometerStatus !== "not_actual") continue;
    assert.match(vehicle.block, /TMU|Not Actual Mileage/i);
  }
});

test("inventory slugs are unique", () => {
  const slugs = vehicleBlocks(inventory).map((vehicle) => vehicle.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("published vehicles have a full VIN", () => {
  const civic = vehicleBlocks(inventory).find((vehicle) => vehicle.slug === "2017-honda-civic-lx");
  assert.equal(civic?.vin, CIVIC_VIN);
  assert.equal(civic?.drivetrain, "FWD");
  for (const vehicle of vehicleBlocks(inventory)) {
    if (vehicle.status !== "available" && vehicle.status !== "reserved") continue;
    assert.match(vehicle.vin ?? "", /^[A-HJ-NPR-Z0-9]{17}$/i);
  }
});

test("sold cars leave the for-sale lists immediately", () => {
  assert.match(inventory, /export function listedVehicles/);
  assert.match(inventory, /isPublishedStatus\(vehicle\.status\)/);
  assert.match(inventory, /SOLD_PAGE_DAYS = 45/);
  const sitemap = readFileSync(join(ROOT, "app/sitemap.ts"), "utf8");
  const feed = readFileSync(join(ROOT, "app/inventory/feed.xml/route.ts"), "utf8");
  const listing = readFileSync(join(ROOT, "app/inventory/page.tsx"), "utf8");
  assert.match(sitemap, /listedVehicles\(\)/);
  assert.match(feed, /listedVehicles\(\)/);
  assert.match(listing, /listedVehicles\(\)/);
  assert.equal(sitemap.includes("soldVehicles()"), false);
});

test("photo lists come from the public/inventory/<slug> folder convention", () => {
  const photosLib = readFileSync(join(ROOT, "lib/inventory-photos.ts"), "utf8");
  assert.match(photosLib, /public", "inventory"/);
  assert.match(photosLib, /PHOTO_NAME/);
  for (const vehicle of vehicleBlocks(inventory)) {
    if (vehicle.status !== "available" && vehicle.status !== "reserved") continue;
    const dir = join(ROOT, "public/inventory", vehicle.slug);
    const files = readdirSync(dir).filter((name) => name.startsWith(`${vehicle.slug}-`));
    assert.ok(files.length > 0, `${vehicle.slug} has no photos`);
  }
});

test("Civic TMU stays out of titles, snippets, feeds, and AI indexes", () => {
  const detailPage = readFileSync(join(ROOT, "app/inventory/[slug]/page.tsx"), "utf8");
  const llms = readFileSync(join(ROOT, "app/llms.txt/route.ts"), "utf8");
  const feed = readFileSync(join(ROOT, "app/inventory/feed.xml/route.ts"), "utf8");
  assert.match(detailPage, /vehicleSeoDetail\(vehicle\)/);
  assert.equal(detailPage.includes("${vehicle.mileageNote}. ${SHOP_PHONE_DISPLAY}"), false);
  assert.match(llms, /vehicleSeoDetail\(vehicle\)/);
  assert.equal(llms.includes("vehicle.mileageNote"), false);
  assert.match(feed, /vehicleSeoDetail\(vehicle\)/);
  assert.equal(feed.includes("vehicle.mileageNote"), false);
  assert.match(schema, /"@type": \["Vehicle", "Car"\]/);
});

test("Civic shows a clean title and keeps TMU disclosure in its description", () => {
  const civic = vehicleBlocks(inventory).find((vehicle) => vehicle.slug === "2017-honda-civic-lx");
  assert.match(civic?.block ?? "", /titleStatus: "clean"/);
  const description = inventory.slice(inventory.indexOf("const CIVIC_DESCRIPTION"), inventory.indexOf("export const INVENTORY"));
  assert.match(description, /TMU \/ NOT ACTUAL MILEAGE/);
  assert.match(description, /120,768/);
  assert.match(schema, /vehicleDescription\(vehicle\)\.replace/);
  assert.match(schema, /if \(!descriptionOnly\)/);
  assert.match(inventory, /return vehicle.slug === "2017-honda-civic-lx" && isTmuOdometer\(vehicle\)/);
  const detailPage = readFileSync(join(ROOT, "app/inventory/[slug]/page.tsx"), "utf8");
  assert.match(detailPage, /<InventoryDescription text=\{vehicleDescription\(vehicle\)\} \/>/);
  const detail = readFileSync(join(ROOT, "app/inventory/[slug]/page.tsx"), "utf8");
  assert.match(detail, /showsMileageOnlyInDescription\(vehicle\)/);
  for (const file of ["app/inventory/page.tsx", "app/components/ForSaleNow.tsx"]) {
    const page = readFileSync(join(ROOT, file), "utf8");
    assert.match(page, /vehicleCardMileage\(vehicle\)/);
  }
});
