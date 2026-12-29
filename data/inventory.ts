// Used-car listings for /inventory and /inventory/[slug].
// Add or remove a vehicle by editing INVENTORY only. Set status to "sold" to
// keep the detail page live (noindex) while dropping it from the for-sale grid
// and the sitemap.

export type InventoryStatus = "available" | "sold";

export type InventoryPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type InventoryVehicle = {
  slug: string;
  status: InventoryStatus;
  year: number;
  make: string;
  model: string;
  trim: string;
  bodyStyle: string;
  color: string;
  transmission: string;
  fuel: string;
  price: number;
  stock: string;
  vinDisplay: string;
  mileageNote: string;
  trueMileageApprox: number;
  description: string;
  photos: InventoryPhoto[];
};

export const SHOP_PHONE_DISPLAY = "(219) 262-2711";
export const SHOP_PHONE_TEL = "tel:2192622711";
export const SHOP_ADDRESS = "1305 E Summit St, Crown Point, IN 46307";

const CIVIC_DESCRIPTION = `TMU / NOT ACTUAL MILEAGE. The instrument cluster was replaced during a transmission repair at approx. 120,745 mi, so it reads lower than the true mileage (approx. 120,768). Repair documentation available.

- Inspected by our in-house repair shop
- Transmission service and reconditioning completed in-house
- 16-inch steel wheels with covers, 215/55R16 tires

Cash or buyer's outside bank/credit union financing only. Shown by appointment. Call (219) 262-2711 to schedule a test drive.`;

export const INVENTORY: InventoryVehicle[] = [
  {
    slug: "2017-honda-civic-lx",
    status: "available",
    year: 2017,
    make: "Honda",
    model: "Civic",
    trim: "LX",
    bodyStyle: "Sedan",
    color: "Black",
    transmission: "Automatic",
    fuel: "Gasoline",
    price: 11998,
    stock: "R001 / RC1001",
    vinDisplay: 'ends in 026275 (full VIN available on request)',
    mileageNote: "TMU / Not Actual Mileage — true mileage approx. 120,768",
    trueMileageApprox: 120768,
    description: CIVIC_DESCRIPTION,
    photos: [
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-01.jpg",
        alt: "Front three-quarter passenger-side view of a black 2017 Honda Civic LX sedan at R Complete Auto Care in Crown Point, IN",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-02.jpg",
        alt: "Passenger-side profile of the black 2017 Honda Civic LX sedan",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-03.jpg",
        alt: "Front three-quarter driver-side view of the black 2017 Honda Civic LX in the shop",
        width: 1600,
        height: 1200,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-04.jpg",
        alt: "Rear three-quarter passenger-side view of the black 2017 Honda Civic LX",
        width: 1600,
        height: 1200,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-05.jpg",
        alt: "Rear view of the black 2017 Honda Civic LX sedan",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-06.jpg",
        alt: "Front cabin of the 2017 Honda Civic LX with black cloth seats",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-07.jpg",
        alt: "Dashboard, steering wheel, and center stack of the 2017 Honda Civic LX",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-08.jpg",
        alt: "Rear seat of the 2017 Honda Civic LX",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-09.jpg",
        alt: "Open trunk of the 2017 Honda Civic LX",
        width: 1600,
        height: 1200,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-10.jpg",
        alt: "Wheel and 215/55R16 tire on the 2017 Honda Civic LX",
        width: 1200,
        height: 1600,
      },
      {
        src: "/inventory/2017-honda-civic-lx/2017-honda-civic-lx-11.jpg",
        alt: "Engine bay of the 2017 Honda Civic LX with the hood open",
        width: 1600,
        height: 1200,
      },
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

export function availableVehicles(): InventoryVehicle[] {
  return INVENTORY.filter((vehicle) => vehicle.status === "available");
}

export function soldVehicles(): InventoryVehicle[] {
  return INVENTORY.filter((vehicle) => vehicle.status === "sold");
}

export function coverPhoto(vehicle: InventoryVehicle): InventoryPhoto {
  return vehicle.photos[0];
}
