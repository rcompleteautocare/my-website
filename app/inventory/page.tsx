import WebPageSchema from "@/app/components/WebPageSchema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { socialMetadata } from "@/lib/seo";
import {
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  SHOP_PHONE_TEL,
  availableVehicles,
  coverPhoto,
  formatPrice,
  soldVehicles,
  vehiclePath,
  vehicleTitle,
} from "@/data/inventory";

const TITLE = "Used Cars for Sale | Crown Point, IN";
const DESCRIPTION =
  "Used cars for sale at R Complete Auto Care in Crown Point, IN. Each vehicle is inspected by our in-house repair shop. Call (219) 262-2711.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/inventory" },
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, path: "/inventory" }),
  robots: publicRobots,
};

export default function InventoryPage() {
  const available = availableVehicles();
  const sold = soldVehicles();

  return (
    <div style={{ color: "#1a1a1a" }}>
      <WebPageSchema path="/inventory" name={TITLE} dateModified="2026-12-29" />

      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "1px", marginBottom: "12px" }}>
          CROWN POINT, INDIANA
        </p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px" }}>
          Used Cars for Sale in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#ccc", maxWidth: "720px", margin: "0 auto 24px", lineHeight: 1.7 }}>
          R Complete Auto Care occasionally offers used vehicles inspected by our in-house repair shop at {SHOP_ADDRESS}. Call {SHOP_PHONE_DISPLAY} to ask about a car or schedule a showing.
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

      <section style={{ padding: "48px 24px", maxWidth: "1100px", margin: "0 auto" }}>
        {available.length === 0 ? (
          <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>No vehicles available right now</h2>
            <p style={{ lineHeight: 1.8, marginBottom: "16px" }}>
              No vehicles available right now — call {SHOP_PHONE_DISPLAY}. We list cars here when they are ready for sale, and we can tell you if another vehicle is coming in.
            </p>
            <p style={{ lineHeight: 1.8, marginBottom: "24px" }}>
              R Complete Auto Care is a diagnostic-first auto repair shop at {SHOP_ADDRESS}. Hours: Mon–Fri 8am–6pm, Sat 8am–2pm, Sunday closed.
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
              Cash or buyer&apos;s outside bank/credit union financing only. Shown by appointment.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
              {available.map((vehicle) => {
                const photo = coverPhoto(vehicle);
                const name = vehicleTitle(vehicle);
                return (
                  <article
                    key={vehicle.slug}
                    style={{ border: "1px solid #e0e0e0", borderRadius: "12px", overflow: "hidden", background: "#fff", display: "flex", flexDirection: "column" }}
                  >
                    <Link href={vehiclePath(vehicle)} style={{ display: "block", background: "#111" }}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        sizes="(max-width: 700px) 100vw, 360px"
                        quality={75}
                        style={{ width: "100%", height: "240px", objectFit: "cover", display: "block" }}
                      />
                    </Link>
                    <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
                      <h3 style={{ fontSize: "22px", margin: 0 }}>
                        <Link href={vehiclePath(vehicle)} style={{ color: "#1a1a1a", textDecoration: "none" }}>
                          {name} {vehicle.bodyStyle}
                        </Link>
                      </h3>
                      <p style={{ fontSize: "24px", fontWeight: "bold", margin: 0, color: "#c92f3b" }}>{formatPrice(vehicle.price)}</p>
                      <p style={{ margin: 0, fontWeight: 700, color: "#1a1a1a", lineHeight: 1.5 }}>{vehicle.mileageNote}</p>
                      <p style={{ margin: 0, color: "#555", fontSize: "14px" }}>
                        {vehicle.color} · {vehicle.transmission} · {vehicle.fuel}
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

        {sold.length > 0 && (
          <div style={{ marginTop: "48px" }}>
            <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>Recently sold</h2>
            <ul style={{ lineHeight: 1.8, paddingLeft: 22, margin: 0 }}>
              {sold.map((vehicle) => (
                <li key={vehicle.slug}>
                  <Link href={vehiclePath(vehicle)} style={{ color: "#c92f3b", fontWeight: 700 }}>
                    {vehicleTitle(vehicle)}
                  </Link>{" "}
                  — sold
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
