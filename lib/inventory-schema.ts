import {
  AS_IS_DISCLOSURE,
  PRICE_DISCLOSURE,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  formatPrice,
  isTmuOdometer,
  showsMileageOnlyInDescription,
  vehicleDescription,
  vehiclePath,
  vehicleTitle,
  vinDisplay,
  type InventoryPhoto,
  type InventoryVehicle,
} from "@/data/inventory";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

export const DEALER_ID = `${SITE_URL}/#dealer`;

export function dealerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoDealer", "LocalBusiness"],
    "@id": DEALER_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/inventory`,
    telephone: SHOP_PHONE_DISPLAY,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1305 E Summit St",
      addressLocality: "Crown Point",
      addressRegion: "IN",
      postalCode: "46307",
      addressCountry: "US",
    },
    areaServed: "Crown Point, IN",
    image: `${SITE_URL}/images/building-exterior-1200x800.webp`,
    geo: { "@type": "GeoCoordinates", latitude: 41.4270614, longitude: -87.3410824 },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    description: `${SITE_NAME} sells used cars from its shop at ${SHOP_ADDRESS}. ${AS_IS_DISCLOSURE} ${PRICE_DISCLOSURE}`,
  };
}

export function vehicleJsonLd(vehicle: InventoryVehicle, photos: InventoryPhoto[]) {
  const url = `${SITE_URL}${vehiclePath(vehicle)}`;
  const tmu = isTmuOdometer(vehicle);
  const descriptionOnly = showsMileageOnlyInDescription(vehicle);
  const name = tmu && !descriptionOnly
    ? `${vehicleTitle(vehicle)} ${vehicle.bodyStyle} — ${vehicle.mileageNote}`
    : `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`;
  const description = [
    ...(descriptionOnly ? [] : [vehicle.mileageNote]),
    vehicleDescription(vehicle).replace(/\n+/g, " ").trim(),
    AS_IS_DISCLOSURE,
    PRICE_DISCLOSURE,
  ].join(" ");

  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["Vehicle", "Car"],
    "@id": `${url}#vehicle`,
    name,
    url,
    image: photos.map((photo) => `${SITE_URL}${photo.src}`),
    brand: { "@type": "Brand", name: vehicle.make },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    vehicleConfiguration: vehicle.trim,
    bodyType: vehicle.bodyStyle,
    color: vehicle.color,
    vehicleTransmission: vehicle.transmission,
    fuelType: vehicle.fuel,
    description,
    sku: vehicle.stock,
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: "USD",
      availability:
        vehicle.status === "sold"
          ? "https://schema.org/SoldOut"
          : vehicle.status === "reserved"
            ? "https://schema.org/LimitedAvailability"
            : "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      url,
      seller: { "@id": DEALER_ID },
      description: `${formatPrice(vehicle.price)}. ${PRICE_DISCLOSURE} ${AS_IS_DISCLOSURE}`,
    },
  };

  if (vehicle.titleStatus) {
    data.additionalProperty = [
      { "@type": "PropertyValue", name: "titleStatus", value: vehicle.titleStatus },
    ];
  }

  if (vehicle.drivetrain) data.driveWheelConfiguration = vehicle.drivetrain;
  if (vehicle.vin) data.vehicleIdentificationNumber = vehicle.vin;
  else data.vehicleIdentificationNumber = vinDisplay(vehicle);

  if (tmu) {
    // Civic: the owner requested that TMU appear only in descriptive text.
    if (!descriptionOnly) {
      data.additionalProperty = [
        ...(Array.isArray(data.additionalProperty) ? data.additionalProperty : []),
        { "@type": "PropertyValue", name: "odometerStatus", value: vehicle.mileageNote },
        ...(vehicle.trueMileageApprox
          ? [{
              "@type": "PropertyValue",
              name: "approximateTrueMileage",
              value: vehicle.trueMileageApprox,
              unitCode: "SMI",
            }]
          : []),
      ];
    }
  } else if (vehicle.actualMileage) {
    data.mileageFromOdometer = {
      "@type": "QuantitativeValue",
      value: vehicle.actualMileage,
      unitCode: "SMI",
    };
  }

  return data;
}

export function inventoryItemListJsonLd(vehicles: InventoryVehicle[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Used cars for sale at R Complete Auto Care",
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((vehicle, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}${vehiclePath(vehicle)}`,
      name: `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`,
    })),
  };
}

export function inventoryBreadcrumbJsonLd(vehicle?: InventoryVehicle) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: { "@id": `${SITE_URL}/`, name: "Home" },
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Used Cars",
      item: { "@id": `${SITE_URL}/inventory`, name: "Used Cars" },
    },
  ];
  if (vehicle) {
    items.push({
      "@type": "ListItem",
      position: 3,
      name: vehicleTitle(vehicle),
      item: { "@id": `${SITE_URL}${vehiclePath(vehicle)}`, name: vehicleTitle(vehicle) },
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}
