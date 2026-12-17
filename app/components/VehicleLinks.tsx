import Link from "next/link";
import { HONDA_MODELS } from "@/lib/honda-pages";
import { MAKE_DIRECTORY } from "@/lib/make-pages";
import { MODEL_PAGES } from "@/lib/model-pages";

// Server-rendered block of contextual links from city and home pages to the
// make hubs and vehicle model pages. Both lists are generated from the same
// data files the pages and the sitemap use, so a new make or model is linked
// here automatically and a link can never point at a page that does not exist.

const linkStyle = {
  display: "inline-block",
  padding: "8px 12px",
  border: "1px solid #e0e0e0",
  borderLeft: "3px solid #e63946",
  borderRadius: "6px",
  color: "#1a1a1a",
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: 600,
} as const;

const models = [
  ...MODEL_PAGES.map((page) => ({ href: `/${page.slug}`, label: page.shortName })),
  ...HONDA_MODELS.map((page) => ({ href: `/${page.slug}`, label: page.shortName })),
];

export default function VehicleLinks({ area = "Crown Point" }: { area?: string }) {
  return (
    <section aria-labelledby="vehicle-links-heading" style={{ margin: "0 0 40px" }}>
      <h2 id="vehicle-links-heading" style={{ fontSize: "28px", marginBottom: "12px" }}>
        Vehicles We Repair for {area} Drivers
      </h2>
      <p style={{ lineHeight: 1.7, color: "#444", margin: "0 0 16px" }}>
        We diagnose and repair foreign and domestic cars, trucks, and SUVs. Pick your make or model for what we commonly test for.
      </p>
      <h3 style={{ fontSize: "16px", margin: "0 0 10px" }}>By make</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "20px" }}>
        {MAKE_DIRECTORY.map((make) => (
          <Link key={make.href} href={make.href} style={linkStyle}>
            {make.label} repair
          </Link>
        ))}
      </div>
      <h3 style={{ fontSize: "16px", margin: "0 0 10px" }}>By model</h3>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {models.map((model) => (
          <Link key={model.href} href={model.href} style={linkStyle}>
            {model.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
