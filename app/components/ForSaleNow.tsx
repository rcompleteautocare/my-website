import Image from "next/image";
import Link from "next/link";
import {
  vehicleCardMileage,
  PRICE_DISCLOSURE,
  formatPrice,
  listedVehicles,
  vehiclePath,
  vehicleTitle,
} from "@/data/inventory";
import { coverPhoto } from "@/lib/inventory-photos";

export default function ForSaleNow() {
  const vehicles = listedVehicles();
  if (vehicles.length === 0) return null;

  return (
    <section aria-labelledby="for-sale-now-heading" style={{ background: "#f9f9f9", padding: "48px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ color: "#c92f3b", fontWeight: 800, fontSize: "13px", letterSpacing: "1px", margin: "0 0 8px" }}>
          USED CARS
        </p>
        <h2 id="for-sale-now-heading" style={{ fontSize: "28px", margin: "0 0 8px" }}>
          For sale now
        </h2>
        <p style={{ color: "#555", margin: "0 0 24px", lineHeight: 1.7 }}>
          Inspected by our in-house shop. {PRICE_DISCLOSURE}{" "}
          <Link href="/inventory" style={{ color: "#c92f3b", fontWeight: 700 }}>
            See all used cars
          </Link>
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" }}>
          {vehicles.map((vehicle) => {
            const photo = coverPhoto(vehicle);
            return (
              <Link
                key={vehicle.slug}
                href={vehiclePath(vehicle)}
                style={{ display: "block", background: "#fff", border: "1px solid #e0e0e0", borderRadius: "12px", overflow: "hidden", textDecoration: "none", color: "#1a1a1a" }}
              >
                {photo && (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 700px) 100vw, 340px"
                    quality={75}
                    style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                  />
                )}
                <div style={{ padding: "16px" }}>
                  <strong style={{ display: "block", fontSize: "18px", marginBottom: "6px" }}>
                    {vehicleTitle(vehicle)} {vehicle.bodyStyle}
                  </strong>
                  <span style={{ display: "block", color: "#c92f3b", fontWeight: 800, marginBottom: "6px" }}>
                    {formatPrice(vehicle.price)}
                  </span>
                  {vehicleCardMileage(vehicle) && (
                    <span style={{ display: "block", fontSize: "14px", fontWeight: 700 }}>{vehicleCardMileage(vehicle)}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
