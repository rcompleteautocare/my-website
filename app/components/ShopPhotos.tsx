import Image from "next/image";

// Two real photos of the shop, shown on service, city and symptom pages so
// those pages are not text-only. Same files and alt text as the homepage.
// `bare` drops the section padding for pages that already sit in a padded
// column (the class-based symptom pages).
export default function ShopPhotos({ bare = false }: { bare?: boolean }) {
  return (
    <section
      aria-labelledby="shop-photos-heading"
      style={bare ? { margin: "48px 0 0" } : { padding: "48px 24px", maxWidth: "800px", margin: "0 auto" }}
    >
      <h2 id="shop-photos-heading" style={{ fontSize: "24px", color: "#1a1a1a", margin: "0 0 16px" }}>
        Our Crown Point Shop
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        <Image
          src="/images/repair-bay-1200x800.webp"
          alt="Service bays with vehicle lifts at R Complete Auto Care in Crown Point, IN"
          width={1200}
          height={800}
          sizes="(max-width: 600px) 100vw, 400px"
          quality={70}
          loading="lazy"
          style={{ width: "100%", height: "auto", borderRadius: "8px", display: "block" }}
        />
        <Image
          src="/images/building-exterior-1200x800.webp"
          alt="Exterior of R Complete Auto Care auto repair shop in Crown Point, Indiana"
          width={1200}
          height={800}
          sizes="(max-width: 600px) 100vw, 400px"
          quality={70}
          loading="lazy"
          style={{ width: "100%", height: "auto", borderRadius: "8px", display: "block" }}
        />
      </div>
      <p style={{ color: "#666", fontSize: "13px", margin: "12px 0 0" }}>
        1305 E Summit St, Crown Point, IN 46307
      </p>
    </section>
  );
}
