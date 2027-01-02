import WebPageSchema from "@/app/components/WebPageSchema";
import InventoryDescription from "@/app/components/InventoryDescription";
import InventoryLeadForm from "@/app/components/InventoryLeadForm";
import InventoryShopLinks from "@/app/components/InventoryShopLinks";
import FaqAccordion from "@/app/components/FaqAccordion";
import FaqSchema from "@/app/components/FaqSchema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { socialMetadata } from "@/lib/seo";
import {
  showsMileageOnlyInDescription,
  vehicleDescription,
  AS_IS_DISCLOSURE,
  PAYMENT_DISCLOSURE,
  PRICE_DISCLOSURE,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_SMS,
  SHOP_PHONE_TEL,
  formatPrice,
  publicVehicle,
  staticVehicleSlugs,
  vehiclePath,
  vehicleSeoDetail,
  vehicleTitle,
  vinDisplay,
  type InventoryVehicle,
} from "@/data/inventory";
import { coverPhoto, photosFor } from "@/lib/inventory-photos";
import {
  dealerJsonLd,
  inventoryBreadcrumbJsonLd,
  vehicleJsonLd,
} from "@/lib/inventory-schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return staticVehicleSlugs();
}

function pageTitle(vehicle: InventoryVehicle): string {
  const price = formatPrice(vehicle.price);
  if (vehicle.status === "sold") {
    return `${vehicleTitle(vehicle)} ${price} SOLD | Crown Point, IN`;
  }
  if (vehicle.status === "reserved") {
    return `${vehicleTitle(vehicle)} ${price} Reserved | Crown Point, IN`;
  }
  return `Used ${vehicleTitle(vehicle)} for Sale | Crown Point, IN`;
}

function pageDescription(vehicle: InventoryVehicle): string {
  const name = `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`;
  if (vehicle.status === "sold") {
    return `${name} is sold at R Complete Auto Care in Crown Point, IN. See current inventory or call ${SHOP_PHONE_DISPLAY}.`;
  }
  const detail = vehicleSeoDetail(vehicle);
  const detailBit = detail ? ` ${detail}.` : "";
  return `Used ${vehicleTitle(vehicle)} for sale in Crown Point, IN. ${formatPrice(vehicle.price)} plus tax, title, plates.${detailBit} ${SHOP_PHONE_DISPLAY}.`;
}

function vehicleFaqs(vehicle: InventoryVehicle) {
  const name = `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`;
  const titleLabel = vehicle.titleStatus
    ? `${vehicle.titleStatus.charAt(0).toUpperCase()}${vehicle.titleStatus.slice(1)} title`
    : "Title status is listed on this page";
  const availability =
    vehicle.status === "sold"
      ? `${name} is sold. See current inventory or call ${SHOP_PHONE_DISPLAY}.`
      : vehicle.status === "reserved"
        ? `${name} is reserved. Call ${SHOP_PHONE_DISPLAY} to ask about availability.`
        : `Yes. ${name} is listed for sale at R Complete Auto Care in Crown Point, IN. Call ${SHOP_PHONE_DISPLAY} to schedule a showing.`;
  return [
    { q: `Is the ${vehicleTitle(vehicle)} still available?`, a: availability },
    {
      q: `What is the advertised price of the ${vehicleTitle(vehicle)}?`,
      a: `${formatPrice(vehicle.price)}. ${PRICE_DISCLOSURE}`,
    },
    { q: "Does this car come with a warranty?", a: `No. ${AS_IS_DISCLOSURE}` },
    { q: "What title does this vehicle have?", a: `${titleLabel}.` },
    {
      q: "Where can I see this car?",
      a: `Shown by appointment at ${SHOP_ADDRESS}. Call ${SHOP_PHONE_DISPLAY}.`,
    },
    { q: "What payment do you accept for this car?", a: PAYMENT_DISCLOSURE },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = publicVehicle(slug);
  if (!vehicle) return {};
  const title = pageTitle(vehicle);
  const description = pageDescription(vehicle);
  const path = vehiclePath(vehicle);
  const photo = coverPhoto(vehicle);
  return {
    title,
    description,
    alternates: { canonical: path },
    ...socialMetadata({
      title,
      description,
      path,
      image: photo
        ? { url: photo.src, width: photo.width, height: photo.height, alt: photo.alt }
        : undefined,
    }),
    robots: vehicle.status === "sold" ? { index: false, follow: true } : publicRobots,
  };
}

export default async function InventoryVehiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vehicle = publicVehicle(slug);
  if (!vehicle) notFound();

  const photos = photosFor(vehicle);
  const name = vehicleTitle(vehicle);
  const sold = vehicle.status === "sold";
  const path = vehiclePath(vehicle);
  const faqs = vehicleFaqs(vehicle);
  const titleBit = vehicle.titleStatus
    ? ` ${vehicle.titleStatus.charAt(0).toUpperCase()}${vehicle.titleStatus.slice(1)} title.`
    : "";
  const specs: [string, string][] = [
    ["Year", String(vehicle.year)],
    ["Make", vehicle.make],
    ["Model", vehicle.model],
    ["Trim", vehicle.trim],
    ["Body", vehicle.bodyStyle],
    ["Color", vehicle.color],
    ["Transmission", vehicle.transmission],
    ...(vehicle.drivetrain ? [["Drivetrain", vehicle.drivetrain] as [string, string]] : []),
    ["Fuel", vehicle.fuel],
    ["Stock", vehicle.stock],
    ["VIN", vinDisplay(vehicle)],
    ...(showsMileageOnlyInDescription(vehicle) ? [] : [["Mileage", vehicle.mileageNote] as [string, string]]),
    ...(vehicle.titleStatus ? [["Title", vehicle.titleStatus.charAt(0).toUpperCase() + vehicle.titleStatus.slice(1)] as [string, string]] : []),
  ];

  return (
    <div style={{ color: "#1a1a1a" }}>
      <WebPageSchema path={path} name={pageTitle(vehicle)} dateModified={vehicle.updatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(vehicleJsonLd(vehicle, photos)).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dealerJsonLd()).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(inventoryBreadcrumbJsonLd(vehicle)).replace(/</g, "\\u003c"),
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
          {vehicle.status === "reserved" && (
            <p style={{ color: "#f1626f", fontWeight: 800, margin: "0 0 12px" }}>RESERVED</p>
          )}
          <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
            {sold ? `${name} ${vehicle.bodyStyle}` : `Used ${name} ${vehicle.bodyStyle} for Sale`}
          </h1>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#fff", margin: "0 0 8px" }}>
            {formatPrice(vehicle.price)}
          </p>
          <p style={{ color: "#ccc", margin: "0 0 12px", lineHeight: 1.5 }}>{PRICE_DISCLOSURE}</p>
          <p style={{ color: "#f1626f", fontWeight: 800, margin: "0 0 12px" }}>{AS_IS_DISCLOSURE}</p>
          {!showsMileageOnlyInDescription(vehicle) && (
            <p className="speakable" style={{ fontSize: "18px", fontWeight: 700, color: "#f1626f", margin: "0 0 20px", lineHeight: 1.5 }}>
              {vehicle.mileageNote}
            </p>
          )}
          {showsMileageOnlyInDescription(vehicle) && (
            <p className="speakable" style={{ fontSize: "18px", fontWeight: 700, color: "#f1626f", margin: "0 0 20px", lineHeight: 1.5 }}>
              {name} {vehicle.bodyStyle} listed at {formatPrice(vehicle.price)}.{titleBit} {AS_IS_DISCLOSURE} Shown by appointment at {SHOP_ADDRESS}.
            </p>
          )}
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
              Shown by appointment at {SHOP_ADDRESS}. Call or text to schedule a test drive.
            </p>
          )}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href={SHOP_PHONE_TEL}
              style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
            >
              <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call {SHOP_PHONE_DISPLAY}
            </a>
            {!sold && (
              <>
                <a
                  href={SHOP_PHONE_SMS}
                  style={{ background: "#fff", color: "#1a1a1a", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
                >
                  Text us
                </a>
                <a
                  href="#inquire"
                  style={{ background: "transparent", color: "#fff", border: "1px solid #fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
                >
                  Test drive
                </a>
              </>
            )}
          </div>
          <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
            <MapPin aria-hidden="true" size={14} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> {SHOP_ADDRESS}
          </p>
        </div>
      </section>

      <section style={{ padding: "40px 24px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Photos</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px", alignItems: "start" }}>
          {photos.map((photo, index) => (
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
              <dd style={{ margin: "4px 0 0", fontWeight: label === "Mileage" || label === "VIN" ? 700 : 500 }}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {vehicle.reconditioning && vehicle.reconditioning.length > 0 && (
        <section style={{ padding: "0 24px 40px", maxWidth: "960px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Inspected and reconditioned by our in-house shop</h2>
          <ul style={{ lineHeight: 1.75, paddingLeft: 22, margin: 0 }}>
            {vehicle.reconditioning.map((item) => (
              <li key={item} style={{ marginBottom: 8 }}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      <section style={{ padding: "0 24px 40px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Description</h2>
        <InventoryDescription text={vehicleDescription(vehicle)} />
      </section>

      {!sold && (
        <section id="inquire" style={{ padding: "0 24px 48px", maxWidth: "640px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Ask about this car or schedule a test drive</h2>
          <p style={{ lineHeight: 1.7, marginBottom: "20px" }}>
            {AS_IS_DISCLOSURE} {PRICE_DISCLOSURE} {PAYMENT_DISCLOSURE}
          </p>
          <InventoryLeadForm kind="inquiry" stock={vehicle.stock} vehicleName={`${name} ${vehicle.bodyStyle}`} />
        </section>
      )}

      <InventoryShopLinks />

      <section style={{ background: "#f5f5f5", padding: "48px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Questions about this car</h2>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>
      <FaqSchema faqs={faqs} />

      <section style={{ background: "#f9f9f9", padding: "40px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>
          {sold ? "This car is sold" : "Call to schedule a test drive"}
        </h2>
        <p style={{ maxWidth: "560px", margin: "0 auto 20px", lineHeight: 1.7 }}>
          {sold
            ? `See current inventory or call ${SHOP_PHONE_DISPLAY}.`
            : `${PAYMENT_DISCLOSURE} Shown by appointment at ${SHOP_ADDRESS}.`}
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
