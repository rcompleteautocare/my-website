import Link from "next/link";
import ShopPhotos from "./ShopPhotos";
import { guidesForService, type GuideLink } from "@/lib/repair-guides";
import { warrantyProviders, providerGuideName } from "@/lib/warranty-providers";

const hondaDiagnostics = {
  href: "/honda-check-engine-light-diagnostics-crown-point-in",
  title: "Honda Check Engine Light Diagnostics",
};

const makeGuides: Partial<Record<string, GuideLink>> = {
  diagnostics: hondaDiagnostics,
  "check-engine-light": hondaDiagnostics,
  "ac-heating-repair": { href: "/honda-ac-repair-crown-point-in", title: "Honda A/C Repair" },
  "brake-repair": { href: "/honda-brake-repair-crown-point-in", title: "Honda Brake Repair" },
};

const cardStyle = {
  display: "block",
  border: "1px solid #e0e0e0",
  borderLeft: "4px solid #e63946",
  borderRadius: "6px",
  padding: "14px 16px",
  color: "#1a1a1a",
  fontWeight: "bold",
  fontSize: "15px",
  textDecoration: "none",
} as const;

// Rendered on every service page above the FAQ: shop photos, plus links to the
// deeper pages that relate to this service (vehicle repair guides, and the
// warranty provider guides on the extended-warranty page). Link lists render
// nothing when there is no related page.
export default function ServicePageExtras({ slug }: { slug: string }) {
  const guides = guidesForService(`/services/${slug}`);
  const makeGuide = makeGuides[slug];
  const providers =
    slug === "extended-warranty-repair"
      ? Object.entries(warrantyProviders).map(([providerSlug, provider]) => ({
          href: `/warranty-resources/${providerSlug}`,
          title: providerGuideName(provider.name),
        }))
      : [];
  const links = [...(makeGuide ? [makeGuide] : []), ...guides, ...providers];

  return (
    <>
      {links.length > 0 && (
        <section aria-labelledby="related-guides-heading" style={{ padding: "48px 24px 0", maxWidth: "800px", margin: "0 auto" }}>
          <h2 id="related-guides-heading" style={{ fontSize: "24px", color: "#1a1a1a", margin: "0 0 16px" }}>
            {providers.length > 0 ? "Warranty Provider Guides" : "Related Repair Guides"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
            {links.map((link) => (
              <Link key={link.href} href={link.href} style={cardStyle}>
                {link.title} →
              </Link>
            ))}
          </div>
        </section>
      )}
      <ShopPhotos />
    </>
  );
}
