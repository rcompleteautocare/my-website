import WebPageSchema from "@/app/components/WebPageSchema";
import InventoryLeadForm from "@/app/components/InventoryLeadForm";
import InventoryShopLinks from "@/app/components/InventoryShopLinks";
import FaqAccordion from "@/app/components/FaqAccordion";
import FaqSchema from "@/app/components/FaqSchema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { socialMetadata } from "@/lib/seo";
import {
  vehicleCardMileage,
  AS_IS_DISCLOSURE,
  PAYMENT_DISCLOSURE,
  PRICE_DISCLOSURE,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
  formatPrice,
  inventoryIndexDate,
  listedVehicles,
  soldPageExpired,
  soldVehicles,
  vehiclePath,
  vehicleTitle,
} from "@/data/inventory";
import { coverPhoto } from "@/lib/inventory-photos";
import {
  dealerJsonLd,
  inventoryBreadcrumbJsonLd,
  inventoryItemListJsonLd,
} from "@/lib/inventory-schema";

const TITLE = "Used Cars for Sale | Crown Point, IN";
const DESCRIPTION =
  "Used cars for sale at R Complete Auto Care in Crown Point, IN. Sold as-is. Price plus tax, title, and plates. Call (219) 262-2711.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/inventory" },
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, path: "/inventory" }),
  robots: publicRobots,
};

const FAQS = [
  {
    q: "How do I buy a used car from R Complete Auto Care?",
    a: "Call or send the form to schedule a showing. Cars are shown by appointment at 1305 E Summit St in Crown Point. We do not hold a vehicle without talking with you first.",
  },
  {
    q: "Are the cars sold with a warranty?",
    a: "No. Every used car is sold as-is, with no warranty.",
  },
  {
    q: "Does the advertised price include tax, title, and plates?",
    a: "No. The advertised price is the vehicle price. Tax, title, and plates are added.",
  },
  {
    q: "What payment do you accept?",
    a: "Cash, or financing you arrange with your own bank or credit union. We do not offer dealer financing on used cars. Repair financing on /financing is for repair work only.",
  },
];

export default function InventoryPage() {
  const listed = listedVehicles();
  const recentlySold = soldVehicles().filter((vehicle) => !soldPageExpired(vehicle));
  const dateModified = inventoryIndexDate();

  return (
    <div style={{ color: "#1a1a1a" }}>
      <WebPageSchema path="/inventory" name={TITLE} dateModified={dateModified} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dealerJsonLd()).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(inventoryItemListJsonLd(listed)).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(inventoryBreadcrumbJsonLd()).replace(/</g, "\\u003c") }}
      />

      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "1px", marginBottom: "12px" }}>
          CROWN POINT, INDIANA
        </p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px" }}>
          Used Cars for Sale in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#ccc", maxWidth: "720px", margin: "0 auto 24px", lineHeight: 1.7 }}>
          R Complete Auto Care offers used vehicles inspected by our in-house repair shop at {SHOP_ADDRESS}. {AS_IS_DISCLOSURE} {PRICE_DISCLOSURE} Call {SHOP_PHONE_DISPLAY} to ask about a car or schedule a showing.
        </p>
        <a
          href={SHOP_PHONE_TEL}
          style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
        >
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call {SHOP_PHONE_DISPLAY}
        </a>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
          {SHOP_ADDRESS} · Mon–Fri 8am–6pm · Sat 8am–2pm
        </p>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", padding: "14px 24px", textAlign: "center", fontSize: "14px" }}>
        <MapPin aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Shown by appointment at {SHOP_ADDRESS}
      </section>

      <section id="cars" style={{ padding: "48px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        {listed.length === 0 ? (
          <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>No vehicles available right now</h2>
            <p style={{ lineHeight: 1.8, marginBottom: "16px" }}>
              No vehicles available right now — call {SHOP_PHONE_DISPLAY}. We list cars here when they are ready for sale.
            </p>
            <a
              href={SHOP_PHONE_TEL}
              style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px", display: "inline-block" }}
            >
              Call {SHOP_PHONE_DISPLAY}
            </a>
          </div>
        ) : (
          <>
            <h2 style={{ fontSize: "28px", marginBottom: "8px" }}>Vehicles for sale</h2>
            <p style={{ color: "#555", marginBottom: "24px", lineHeight: 1.7 }}>
              {AS_IS_DISCLOSURE} {PAYMENT_DISCLOSURE} Shown by appointment.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              {listed.map((vehicle) => {
                const photo = coverPhoto(vehicle);
                const name = vehicleTitle(vehicle);
                return (
                  <article
                    key={vehicle.slug}
                    style={{ border: "1px solid #e0e0e0", borderRadius: "12px", overflow: "hidden", background: "#fff", display: "flex", flexDirection: "column" }}
                  >
                    <Link href={vehiclePath(vehicle)} style={{ display: "block", background: "#111" }}>
                      {photo && (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          sizes="(max-width: 700px) 100vw, 360px"
                          quality={75}
                          style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }}
                        />
                      )}
                    </Link>
                    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                      {vehicle.status === "reserved" && (
                        <p style={{ margin: 0, fontWeight: 800, color: "#c92f3b" }}>Reserved</p>
                      )}
                      <h3 style={{ fontSize: "22px", margin: 0 }}>
                        <Link href={vehiclePath(vehicle)} style={{ color: "#1a1a1a", textDecoration: "none" }}>
                          {name} {vehicle.bodyStyle}
                        </Link>
                      </h3>
                      <p style={{ fontSize: "24px", fontWeight: "bold", margin: 0, color: "#c92f3b" }}>{formatPrice(vehicle.price)}</p>
                      <p style={{ margin: 0, fontSize: "13px", color: "#444", lineHeight: 1.5 }}>{PRICE_DISCLOSURE}</p>
                      {vehicleCardMileage(vehicle) && (
                        <p style={{ margin: 0, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.5 }}>{vehicleCardMileage(vehicle)}</p>
                      )}
                      <p style={{ margin: 0, color: "#555", fontSize: "14px" }}>
                        {vehicle.color} · {vehicle.transmission} · {vehicle.fuel}
                        {vehicle.drivetrain ? ` · ${vehicle.drivetrain}` : ""}
                      </p>
                      <Link
                        href={vehiclePath(vehicle)}
                        style={{ marginTop: "auto", color: "#c92f3b", fontWeight: 800, textDecoration: "none" }}
                      >
                        View details →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      {recentlySold.length > 0 && (
        <section style={{ padding: "0 24px 48px", maxWidth: "1100px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>Recently sold</h2>
          <ul style={{ lineHeight: 1.8, paddingLeft: 22, margin: 0 }}>
            {recentlySold.map((vehicle) => (
              <li key={vehicle.slug}>
                <Link href={vehiclePath(vehicle)} style={{ color: "#c92f3b", fontWeight: 700 }}>
                  {vehicleTitle(vehicle)}
                </Link>{" "}
                — sold
              </li>
            ))}
          </ul>
        </section>
      )}

      <section style={{ padding: "0 24px 48px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>How buying a car here works</h2>
        <ol style={{ lineHeight: 1.8, paddingLeft: 22, margin: 0 }}>
          <li>Call, text, or send a form to schedule a showing. Cars are shown by appointment at {SHOP_ADDRESS}.</li>
          <li>Every used car is sold as-is, with no warranty.</li>
          <li>{PRICE_DISCLOSURE}</li>
          <li>{PAYMENT_DISCLOSURE}</li>
        </ol>
      </section>

      <InventoryShopLinks />

      <section id="finder" style={{ padding: "0 24px 48px", maxWidth: "640px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Tell us what you&apos;re looking for</h2>
        <p style={{ lineHeight: 1.7, marginBottom: "20px" }}>
          If you do not see the right car listed, send the year, make, model, or budget you have in mind. We will call you back.
        </p>
        <InventoryLeadForm kind="finder" />
      </section>

      <section style={{ background: "#f5f5f5", padding: "48px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Used car questions</h2>
          <FaqAccordion faqs={FAQS} />
        </div>
      </section>
      <FaqSchema faqs={FAQS} />
    </div>
  );
}
