import WebPageSchema from "@/app/components/WebPageSchema";
import InventoryDescription from "@/app/components/InventoryDescription";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { SITE_URL, socialMetadata } from "@/lib/seo";
import {
  INVENTORY,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
  formatPrice,
  getVehicle,
  vehiclePath,
  vehicleTitle,
  type InventoryVehicle,
} from "@/data/inventory";

export const dynamicParams = false;

export function generateStaticParams() {
  return INVENTORY.map((vehicle) => ({ slug: vehicle.slug }));
}

function pageTitle(vehicle: InventoryVehicle): string {
  const price = formatPrice(vehicle.price);
  if (vehicle.status === "sold") {
    return `${vehicleTitle(vehicle)} ${price} SOLD | Crown Point, IN`;
  }
  return `${vehicleTitle(vehicle)} ${price} | Crown Point, IN`;
}

function pageDescription(vehicle: InventoryVehicle): string {
  const name = `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`;
  if (vehicle.status === "sold") {
    return `${name} is sold at R Complete Auto Care in Crown Point, IN. See current inventory or call ${SHOP_PHONE_DISPLAY}.`;
  }
  return `${name} for sale in Crown Point, IN. ${formatPrice(vehicle.price)}. ${vehicle.mileageNote}. Call ${SHOP_PHONE_DISPLAY}.`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return {};
  const title = pageTitle(vehicle);
  const description = pageDescription(vehicle);
  const path = vehiclePath(vehicle);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata({ title, description, path }),
    robots: vehicle.status === "sold" ? { index: false, follow: true } : publicRobots,
  };
}

function vehicleJsonLd(vehicle: InventoryVehicle) {
  const url = `${SITE_URL}${vehiclePath(vehicle)}`;
  return {
    "@context": "https://schema.org",
    "@type": ["Car", "Vehicle"],
    "@id": `${url}#vehicle`,
    name: `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`,
    url,
    image: vehicle.photos.map((photo) => `${SITE_URL}${photo.src}`),
    brand: { "@type": "Brand", name: vehicle.make },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.year),
    vehicleConfiguration: vehicle.trim,
    bodyType: vehicle.bodyStyle,
    color: vehicle.color,
    vehicleTransmission: vehicle.transmission,
    fuelType: vehicle.fuel,
    mileageFromOdometer: {
      "@type": "QuantitativeValue",
      value: vehicle.trueMileageApprox,
      unitCode: "SMI",
    },
    description: vehicle.description,
    sku: vehicle.stock,
    offers: {
      "@type": "Offer",
      price: vehicle.price,
      priceCurrency: "USD",
      availability:
        vehicle.status === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/UsedCondition",
      url,
      seller: { "@id": `${SITE_URL}/#business` },
    },
  };
}

export default async function InventoryVehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const name = vehicleTitle(vehicle);
  const sold = vehicle.status === "sold";
  const path = vehiclePath(vehicle);
  const specs: [string, string][] = [
    ["Year", String(vehicle.year)],
    ["Make", vehicle.make],
    ["Model", vehicle.model],
    ["Trim", vehicle.trim],
    ["Body", vehicle.bodyStyle],
    ["Color", vehicle.color],
    ["Transmission", vehicle.transmission],
    ["Fuel", vehicle.fuel],
    ["Stock", vehicle.stock],
    ["VIN", vehicle.vinDisplay],
    ["Mileage", vehicle.mileageNote],
  ];

  return (
    <div style={{ color: "#1a1a1a" }}>
      <WebPageSchema path={path} name={pageTitle(vehicle)} dateModified="2026-12-29" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vehicleJsonLd(vehicle)).replace(/</g, "\\u003c"),
        }}
      />

      <section style={{ background: "#1a1a1a", color: "#fff", padding: "48px 24px" }}>
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>
          <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "1px", marginBottom: "12px" }}>
            <Link href="/inventory" style={{ color: "#f1626f", textDecoration: "none" }}>
              USED CARS
            </Link>
            {" · "}CROWN POINT, INDIANA
          </p>
          {sold && (
            <p
              style={{
                display: "inline-block",
                background: "#c92f3b",
                color: "#fff",
                fontWeight: 800,
                letterSpacing: "1px",
                padding: "6px 12px",
                borderRadius: "4px",
                margin: "0 0 12px",
              }}
            >
              SOLD
            </p>
          )}
          <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
            {name} {vehicle.bodyStyle}
          </h1>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#fff", margin: "0 0 12px" }}>
            {formatPrice(vehicle.price)}
          </p>
          <p className="speakable" style={{ fontSize: "18px", fontWeight: 700, color: "#f1626f", margin: "0 0 20px", lineHeight: 1.5 }}>
            {vehicle.mileageNote}
          </p>
          {sold ? (
            <p style={{ color: "#ccc", maxWidth: "640px", lineHeight: 1.7, marginBottom: "20px" }}>
              This vehicle is sold. See{" "}
              <Link href="/inventory" style={{ color: "#fff", fontWeight: 700 }}>
                current inventory
              </Link>{" "}
              or call {SHOP_PHONE_DISPLAY}.
            </p>
          ) : (
            <p style={{ color: "#ccc", maxWidth: "640px", lineHeight: 1.7, marginBottom: "20px" }}>
              Shown by appointment at {SHOP_ADDRESS}. Call to schedule a test drive.
            </p>
          )}
          <a
            href={SHOP_PHONE_TEL}
            style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
          >
            <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call {SHOP_PHONE_DISPLAY}
          </a>
          <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
            <MapPin aria-hidden="true" size={14} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> {SHOP_ADDRESS}
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 24px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Photos</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", alignItems: "start" }}>
          {vehicle.photos.map((photo, index) => (
            <figure key={photo.src} style={{ margin: 0, background: "#f0f0f0", borderRadius: "8px", overflow: "hidden" }}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 700px) 100vw, 460px"
                quality={index === 0 ? 75 : 70}
                preload={index === 0}
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </figure>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 24px 40px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Vehicle details</h2>
        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "12px 24px",
            margin: 0,
          }}
        >
          {specs.map(([label, value]) => (
            <div key={label} style={{ borderBottom: "1px solid #eee", paddingBottom: "8px" }}>
              <dt style={{ fontSize: "12px", color: "#666", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                {label}
              </dt>
              <dd style={{ margin: "4px 0 0", fontWeight: label === "Mileage" ? 700 : 500 }}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section style={{ padding: "0 24px 40px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Description</h2>
        <InventoryDescription text={vehicle.description} />
      </section>

      <section style={{ background: "#f9f9f9", padding: "40px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>
          {sold ? "This car is sold" : "Call to schedule a test drive"}
        </h2>
        <p style={{ maxWidth: "560px", margin: "0 auto 20px", lineHeight: 1.7 }}>
          {sold
            ? `See current inventory or call ${SHOP_PHONE_DISPLAY}.`
            : `Cash or buyer's outside bank/credit union financing only. Shown by appointment at ${SHOP_ADDRESS}.`}
        </p>
        <a
          href={SHOP_PHONE_TEL}
          style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
        >
          Call {SHOP_PHONE_DISPLAY}
        </a>
        <p style={{ marginTop: "16px" }}>
          <Link href="/inventory" style={{ color: "#c92f3b", fontWeight: 700 }}>
            Back to inventory
          </Link>
        </p>
      </section>
    </div>
  );
}
