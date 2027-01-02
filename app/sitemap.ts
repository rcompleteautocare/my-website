import { MetadataRoute } from "next";
import { HONDA_PAGES } from "@/lib/honda-pages";
import { MAKE_PAGES } from "@/lib/make-pages";
import { MAKE_SERVICE_PAGES } from "@/lib/make-service-pages";
import { MODEL_PAGES } from "@/lib/model-pages";
import { repairGuides } from "@/lib/repair-guides";
import { warrantyProviders } from "@/lib/warranty-providers";
import { inventoryIndexDate, listedVehicles } from "@/data/inventory";

// lastModified is the date of the page's last real content change, taken from
// git (`git log -1 --format=%cs -- <page file>`; for generated pages, the date
// that page's own entry in the lib data file last changed). Update it by hand
// when a page's content changes, and do not bump dates for pages that did not
// change. Edits to shared boilerplate (call-to-action, address line, layout) do
// not count as a content change.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.rcompleteautocare.com";

  // Generated pages share one data file, so they carry the generated-page
  // date unless the individual page changed later. List those here.
  const GENERATED_DEFAULT = "2026-10-21";
  const GENERATED_OVERRIDES: Record<string, string> = {
    "kia-repair-crown-point-in": "2026-12-19",
    "hyundai-repair-crown-point-in": "2026-12-19",
    "honda-civic-repair-crown-point-in": "2026-12-30",
    "honda-accord-repair-crown-point-in": "2026-12-16",
    "honda-cr-v-repair-crown-point-in": "2026-12-16",
    "honda-pilot-repair-crown-point-in": "2026-12-16",
    "honda-odyssey-repair-crown-point-in": "2026-12-16",
    "honda-ridgeline-repair-crown-point-in": "2026-12-16",
    "honda-hr-v-repair-crown-point-in": "2026-12-19",
    "honda-passport-repair-crown-point-in": "2026-12-16",
    "honda-timing-belt-service-crown-point-in": "2026-12-16",
    "honda-transmission-repair-crown-point-in": "2026-12-16",
    "honda-engine-repair-crown-point-in": "2026-12-19",
    "honda-check-engine-light-diagnostics-crown-point-in": "2026-12-19",
    "honda-ac-repair-crown-point-in": "2026-12-19",
    "honda-brake-repair-crown-point-in": "2026-12-19",
    "chevrolet-silverado-repair-crown-point-in": "2026-12-16",
    "ford-f-150-repair-crown-point-in": "2026-12-16",
    "ford-escape-repair-crown-point-in": "2026-12-15",
    "jeep-grand-cherokee-repair-crown-point-in": "2026-12-15",
    "chevrolet-equinox-repair-crown-point-in": "2026-12-17",
    "volkswagen-repair-crown-point-in": "2026-12-17",
    "mazda-repair-crown-point-in": "2026-12-17",
    "buick-repair-crown-point-in": "2026-12-17",
    "ford-explorer-repair-crown-point-in": "2026-12-17",
    "toyota-rav4-repair-crown-point-in": "2026-12-17",
    "chevrolet-transmission-repair-crown-point-in": "2026-12-17",
    "chevrolet-engine-repair-crown-point-in": "2026-12-17",
  };
  const generatedDate = (slug: string) => GENERATED_OVERRIDES[slug] ?? GENERATED_DEFAULT;

  // Repair guides and warranty provider pages are generated from lib data
  // files. Pages whose own entry changed after the shared date are listed here.
  const DATA_PAGE_OVERRIDES: Record<string, string> = {
    "/repair-guides/ford-escape-coolant-intrusion": "2026-12-11",
    "/warranty-resources/silverrock": "2026-12-11",
    "/warranty-resources/carshield": "2026-12-11",
  };

  const core: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: "2026-12-31", changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/book`, lastModified: "2026-12-31", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/inspection-checklist`, lastModified: "2026-12-30", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/financing`, lastModified: "2026-12-30", changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/fleet-services`, lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/inventory`, lastModified: inventoryIndexDate(), changeFrequency: "weekly", priority: 0.6 },
    ...listedVehicles().map((vehicle) => ({
      url: `${baseUrl}/inventory/${vehicle.slug}`,
      lastModified: vehicle.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    { url: `${baseUrl}/services`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/all-makes-repair-crown-point-in`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/diagnostics`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/check-engine-light`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/electrical-diagnostics`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/no-start-diagnostics`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/engine-repair`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/transmission-repair`, lastModified: "2026-12-30", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/brake-repair`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/suspension-steering`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/oil-change-maintenance`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/ac-heating-repair`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/extended-warranty-repair`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/auto-repair-crown-point-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-st-john-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-schererville-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-merrillville-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-cedar-lake-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-lowell-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-hobart-in`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-dyer-in`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-munster-in`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/auto-repair-valparaiso-in`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/car-overheating-crown-point-in`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/car-wont-start-crown-point-in`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/check-engine-light-flashing-crown-point`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/transmission-slipping-crown-point-in`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/extended-warranty-auto-repair-crown-point-in`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/mechanic-near-me-crown-point`, lastModified: "2026-12-16", changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/honda-repair-crown-point-in`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    ...HONDA_PAGES.map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: generatedDate(page.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...MAKE_PAGES.map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: generatedDate(page.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...MAKE_SERVICE_PAGES.map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: generatedDate(page.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...MODEL_PAGES.map((page) => ({
      url: `${baseUrl}/${page.slug}`,
      lastModified: generatedDate(page.slug),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
  const resources: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/repair-guides`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    ...Object.keys(repairGuides).map((slug) => ({ url: `${baseUrl}/repair-guides/${slug}`, lastModified: DATA_PAGE_OVERRIDES[`/repair-guides/${slug}`] ?? "2026-11-19", changeFrequency: "monthly" as const, priority: 0.75 })),
    { url: `${baseUrl}/warranty-resources`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    ...Object.keys(warrantyProviders).map((slug) => ({ url: `${baseUrl}/warranty-resources/${slug}`, lastModified: DATA_PAGE_OVERRIDES[`/warranty-resources/${slug}`] ?? "2026-11-19", changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
  return [...core, ...resources];
}
