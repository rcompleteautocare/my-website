// Used-car listings for /inventory and /inventory/[slug].
// Add or remove a vehicle by editing INVENTORY only.
//
// Photos live in public/inventory/<slug>/ and are named <slug>-01.jpg,
// <slug>-02.jpg, … in display order. photoAlts[i] is the alt text for file i+1.
//
// status:
//   draft      — not published
//   available  — for sale (grid, sitemap, feeds)
//   reserved   — still listed, marked reserved
//   sold       — dropped from the grid, sitemap and feeds immediately; the
//                detail page stays up noindex for SOLD_PAGE_DAYS, then 410
//
// Publishing (available or reserved) requires a 17-character VIN.

export type InventoryStatus = "draft" | "available" | "reserved" | "sold";
export type OdometerStatus = "actual" | "tmu" | "not_actual" | "exempt";
export type TitleStatus = "clean" | "salvage" | "rebuilt" | "unknown";

export type InventoryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type InventoryVehicle = {
  slug: string;
  status: InventoryStatus;
  listedAt: string;
  updatedAt: string;
  soldAt?: string;
  year: number;
  make: string;
  model: string;
  trim: string;
  bodyStyle: string;
  color: string;
  transmission: string;
  drivetrain?: string;
  fuel: string;
  price: number;
  stock: string;
  vin?: string;
  titleStatus?: TitleStatus;
  odometerStatus: OdometerStatus;
  mileageNote: string;
  trueMileageApprox?: number;
  actualMileage?: number;
  description: string;
  photoAlts: string[];
  reconditioning?: string[];
};

export const SHOP_PHONE_DISPLAY = "(219) 262-2711";
export const SHOP_PHONE_TEL = "tel:2192622711";
export const SHOP_PHONE_SMS = "sms:2192622711";
export const SHOP_ADDRESS = "1305 E Summit St, Crown Point, IN 46307";

export const PRICE_DISCLOSURE =
  "Advertised price is the vehicle price plus tax, title, and plates.";
export const AS_IS_DISCLOSURE = "Sold as-is. No warranty.";
export const PAYMENT_DISCLOSURE =
  "Cash or the buyer's own outside bank or credit-union financing only.";

// Sold detail pages stay reachable (noindex) this many days after soldAt, then 410.
export const SOLD_PAGE_DAYS = 45;

const CIVIC_DESCRIPTION = `TMU / NOT ACTUAL MILEAGE. The instrument cluster was replaced during a transmission repair at approx. 120,745 mi, so it reads lower than the true mileage (approx. 120,768). Repair documentation available.

Cash or buyer's outside bank/credit union financing only. Shown by appointment. Call (219) 262-2711 to schedule a test drive.`;

export const INVENTORY: InventoryVehicle[] = [
  {
    slug: "2017-honda-civic-lx",
    status: "available",
    listedAt: "2026-12-29",
    updatedAt: "2027-01-02",
    year: 2017,
    make: "Honda",
    model: "Civic",
    trim: "LX",
    bodyStyle: "Sedan",
    color: "Black",
    transmission: "Automatic",
    drivetrain: "FWD",
    fuel: "Gasoline",
    price: 11998,
    stock: "R001 / RC1001",
    vin: "19XFC2F59HE026275",
    titleStatus: "clean",
    odometerStatus: "tmu",
    mileageNote: "TMU / Not Actual Mileage — true mileage approx. 120,768",
    trueMileageApprox: 120768,
    description: CIVIC_DESCRIPTION,
    photoAlts: [
      "Front three-quarter passenger-side view of a black 2017 Honda Civic LX sedan at R Complete Auto Care in Crown Point, IN",
      "Passenger-side profile of the black 2017 Honda Civic LX sedan",
      "Front three-quarter driver-side view of the black 2017 Honda Civic LX in the shop",
      "Rear three-quarter passenger-side view of the black 2017 Honda Civic LX",
      "Rear view of the black 2017 Honda Civic LX sedan",
      "Front cabin of the 2017 Honda Civic LX with black cloth seats",
      "Dashboard, steering wheel, and center stack of the 2017 Honda Civic LX",
      "Rear seat of the 2017 Honda Civic LX",
      "Open trunk of the 2017 Honda Civic LX",
      "Wheel and 215/55R16 tire on the 2017 Honda Civic LX",
      "Engine bay of the 2017 Honda Civic LX with the hood open",
    ],
    reconditioning: [
      "Inspected by our in-house repair shop",
      "Transmission service and reconditioning completed in-house",
      "16-inch steel wheels with covers, 215/55R16 tires",
    ],
  },
];

export function vehicleTitle(vehicle: InventoryVehicle): string {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`;
}

export function vehiclePath(vehicle: InventoryVehicle): string {
  return `/inventory/${vehicle.slug}`;
}

export function formatPrice(price: number): string {
  return price.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
}

export function getVehicle(slug: string): InventoryVehicle | undefined {
  return INVENTORY.find((vehicle) => vehicle.slug === slug);
}

export function isPublishedStatus(status: InventoryStatus): boolean {
  return status === "available" || status === "reserved";
}

export function listedVehicles(): InventoryVehicle[] {
  return INVENTORY.filter((vehicle) => isPublishedStatus(vehicle.status));
}

export function availableVehicles(): InventoryVehicle[] {
  return INVENTORY.filter((vehicle) => vehicle.status === "available");
}

export function soldVehicles(): InventoryVehicle[] {
  return INVENTORY.filter((vehicle) => vehicle.status === "sold");
}

export function isTmuOdometer(vehicle: InventoryVehicle): boolean {
  return vehicle.odometerStatus === "tmu" || vehicle.odometerStatus === "not_actual";
}

// Owner requested on January 1, 2027: show Clean for the Civic's title,
// and keep its TMU disclosure only in descriptive text.
export function showsMileageOnlyInDescription(vehicle: InventoryVehicle): boolean {
  return vehicle.slug === "2017-honda-civic-lx" && isTmuOdometer(vehicle);
}

export function vehicleDescription(vehicle: InventoryVehicle): string {
  if (
    showsMileageOnlyInDescription(vehicle) &&
    !/TMU|not actual mileage/i.test(vehicle.description)
  ) {
    return vehicle.mileageNote + "\n\n" + vehicle.description;
  }
  return vehicle.description;
}

export function vehicleCardMileage(vehicle: InventoryVehicle): string {
  if (!showsMileageOnlyInDescription(vehicle)) return vehicle.mileageNote;
  if (!vehicle.titleStatus) return "";
  return vehicle.titleStatus.charAt(0).toUpperCase() + vehicle.titleStatus.slice(1) + " title";
}

// Snippet used in titles, meta descriptions, feeds, and AI indexes.
// TMU stays in the on-page description only (owner decision, Jan 2027).
export function vehicleSeoDetail(vehicle: InventoryVehicle): string {
  return vehicleCardMileage(vehicle);
}

export function vinDisplay(vehicle: InventoryVehicle): string {
  if (vehicle.vin) return vehicle.vin;
  return "VIN available on request";
}

export function hasFullVin(vehicle: InventoryVehicle): boolean {
  return typeof vehicle.vin === "string" && /^[A-HJ-NPR-Z0-9]{17}$/i.test(vehicle.vin);
}

export function soldPageExpired(vehicle: InventoryVehicle, now = new Date()): boolean {
  if (vehicle.status !== "sold" || !vehicle.soldAt) return false;
  const soldAt = new Date(`${vehicle.soldAt}T00:00:00Z`);
  if (Number.isNaN(soldAt.getTime())) return false;
  const elapsedMs = now.getTime() - soldAt.getTime();
  return elapsedMs >= SOLD_PAGE_DAYS * 24 * 60 * 60 * 1000;
}

export function publicVehicle(slug: string, now = new Date()): InventoryVehicle | undefined {
  const vehicle = getVehicle(slug);
  if (!vehicle || vehicle.status === "draft") return undefined;
  if (soldPageExpired(vehicle, now)) return undefined;
  return vehicle;
}

export function staticVehicleSlugs(now = new Date()): { slug: string }[] {
  return INVENTORY.filter((vehicle) => {
    if (vehicle.status === "draft") return false;
    if (soldPageExpired(vehicle, now)) return false;
    return true;
  }).map((vehicle) => ({ slug: vehicle.slug }));
}

export function inventoryIndexDate(): string {
  const dates = INVENTORY.map((vehicle) => vehicle.updatedAt).sort();
  return dates[dates.length - 1] ?? "2026-12-30";
}

export function assertInventoryIntegrity(vehicles: InventoryVehicle[] = INVENTORY): void {
  const slugs = vehicles.map((vehicle) => vehicle.slug);
  const unique = new Set(slugs);
  if (unique.size !== slugs.length) {
    throw new Error("Inventory slugs must be unique");
  }
  for (const vehicle of vehicles) {
    if (!isPublishedStatus(vehicle.status)) continue;
    if (hasFullVin(vehicle)) continue;
    throw new Error(`Published vehicle ${vehicle.slug} is missing a full VIN`);
  }
}
