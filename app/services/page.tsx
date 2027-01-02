import WebPageSchema from "@/app/components/WebPageSchema";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { LOGO_IMAGE } from "@/lib/seo";
import Link from "next/link";
import { MAKE_DIRECTORY } from "@/lib/make-pages";
import { SERVICE_AREAS } from "@/lib/business";

export const metadata = {
  title: "Auto Repair Services Crown Point, IN | R Complete Auto Care",
  description: "Auto repair services at R Complete Auto Care in Crown Point, IN: diagnostics, engine, transmission, brakes, electrical, A/C and more. (219) 262-2711.",
  alternates: { canonical: "https://www.rcompleteautocare.com/services" },
  openGraph: {
    title: "Auto Repair Services — R Complete Auto Care",
    description: "Full list of auto repair services at R Complete Auto Care in Crown Point, IN.",
    url: "https://www.rcompleteautocare.com/services",
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "website",
    images: [LOGO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auto Repair Services — R Complete Auto Care",
    description: "Full list of auto repair services at R Complete Auto Care in Crown Point, IN.",
    images: ["/logo.png"],
  },
  robots: publicRobots,
};

const services = [
  { name: "Auto Diagnostics", href: "/services/diagnostics", desc: "Full-vehicle diagnostic scan and root-cause analysis — the starting point for every repair we do." },
  { name: "Check Engine Light Diagnostics", href: "/services/check-engine-light", desc: "We find the real cause — not just clear the code. OBD-II scan plus live data and system testing." },
  { name: "Electrical Diagnostics", href: "/services/electrical-diagnostics", desc: "Battery, alternator, wiring, sensors and modules. Voltage-drop and load testing, not guesswork." },
  { name: "No-Start Diagnostics", href: "/services/no-start-diagnostics", desc: "No crank, crank-no-start, or intermittent — a different test sequence for each symptom." },
  { name: "Engine Repair", href: "/services/engine-repair", desc: "Oil leaks, misfires, timing, cooling-system failures through full engine replacement." },
  { name: "Transmission Repair", href: "/services/transmission-repair", desc: "Automatic, manual, and CVT — fluid service, solenoid work, rebuilds and replacements." },
  { name: "Brake Repair", href: "/services/brake-repair", desc: "Pads, rotors, calipers, ABS, brake lines. Measurements-based inspections with honest recommendations." },
  { name: "Suspension & Steering", href: "/services/suspension-steering", desc: "Shocks, struts, tie rods, control arms, and alignment-related wear." },
  { name: "Oil Change & Maintenance", href: "/services/oil-change-maintenance", desc: "Conventional and full synthetic oil service with a multi-point inspection on every visit." },
  { name: "A/C & Heating Repair", href: "/services/ac-heating-repair", desc: "Weak cooling, no heat, strange smells — refrigerant service, heater cores, blend doors." },
  { name: "Extended Warranty Repairs", href: "/services/extended-warranty-repair", desc: "CarShield, Endurance, CARS Protection Plus, Zurich and more. We verify coverage and handle the claim." },
];

// Bookable inspections. No dedicated page yet, so cards link to /book.
const INSPECTIONS = [
  { name: "Pre-Purchase Inspection", desc: "A thorough check of a vehicle you're thinking about buying, before you commit. We document its condition, flag hidden problems, and tell you what it would need." },
  { name: "Used Car Inspection", desc: "A full look at a used vehicle you already own or just bought. We check the systems that fail most often and tell you what needs attention now versus later." },
];

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.rcompleteautocare.com/services#page",
  "url": "https://www.rcompleteautocare.com/services",
  "name": "Auto Repair Services in Crown Point, IN",
  "description": "All services offered by R Complete Auto Care in Crown Point, Indiana.",
  "dateModified": "2026-12-16",
  "about": { "@id": "https://www.rcompleteautocare.com/#business" },
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": services.map((s, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": s.name,
      "url": `https://www.rcompleteautocare.com${s.href}`,
    })),
  },
};

const BREADCRUMBS = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rcompleteautocare.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.rcompleteautocare.com/services" },
  ],
};

export default function ServicesIndex() {
  return (
    <div style={{ color: "#1a1a1a" }}>
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
          Crown Point, Indiana
        </p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
          Auto Repair Services in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: "600", fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          In short: R Complete Auto Care is a diagnostic-first auto repair shop at 1305 E Summit St, Crown Point, IN 46307. We offer 11 services, from check engine light diagnostics and brake repair to engine and transmission work and extended warranty claims. Call (219) 262-2711.
        </p>
        <p style={{ fontSize: "18px", color: "#ccc", maxWidth: "600px", margin: "0 auto 32px" }}>
          Every repair starts with a proper diagnostic. We find the real problem, give you a clear estimate, and fix it right the first time.
        </p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
          1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm
        </p>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", padding: "14px 24px", textAlign: "center", fontSize: "14px", fontWeight: "500" }}>
        <MapPin aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Serving {SERVICE_AREAS.join(" · ")}, Indiana
      </section>

      <section style={{ padding: "60px 24px", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {services.map(s => (
            <Link key={s.href} href={s.href} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", borderRadius: "6px", padding: "20px", textDecoration: "none", color: "#1a1a1a", display: "block" }}>
              <div style={{ fontWeight: "bold", fontSize: "17px", marginBottom: "6px" }}>{s.name} →</div>
              <div style={{ fontSize: "14px", color: "#555", lineHeight: 1.6 }}>{s.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 24px 60px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "8px" }}>Inspections</h2>
        <p style={{ fontSize: "15px", color: "#555", lineHeight: 1.6, marginBottom: "20px" }}>
          Schedule either inspection online or call (219) 262-2711.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
          {INSPECTIONS.map(s => (
            <Link key={s.name} href="/book" style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", borderRadius: "6px", padding: "20px", textDecoration: "none", color: "#1a1a1a", display: "block" }}>
              <div style={{ fontWeight: "bold", fontSize: "17px", marginBottom: "6px" }}>{s.name} →</div>
              <div style={{ fontSize: "14px", color: "#555", lineHeight: 1.6 }}>{s.desc}</div>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ padding: "0 24px 40px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "8px" }}>Used cars for sale</h2>
        <p style={{ fontSize: "15px", color: "#555", lineHeight: 1.6, marginBottom: "12px" }}>
          The same shop that inspects and repairs customer vehicles also lists used cars for sale. See current inventory, or book a pre-purchase inspection if you are buying elsewhere.
        </p>
        <Link href="/inventory" style={{ color: "#c92f3b", fontWeight: 700 }}>View used cars for sale →</Link>
      </section>

      <section style={{ padding: "0 24px 60px", maxWidth: "960px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "8px" }}>Vehicle Makes We Service</h2>
        <p style={{ fontSize: "15px", color: "#555", lineHeight: 1.6, marginBottom: "20px" }}>
          Diagnostic-first repair for all makes and models in Crown Point, IN. See{" "}
          <Link href="/all-makes-repair-crown-point-in" style={{ color: "#c92f3b", fontWeight: 700 }}>all makes and models repair</Link>
          {" "}or pick a brand we see most across Northwest Indiana:
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {MAKE_DIRECTORY.map(m => (
            <Link key={m.href} href={m.href} style={{ border: "1px solid #e0e0e0", borderRadius: "999px", padding: "8px 16px", textDecoration: "none", color: "#1a1a1a", fontSize: "14px", fontWeight: "600" }}>
              {m.label} Repair →
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Not Sure Which Service You Need?</h2>
        <p style={{ marginBottom: "24px", color: "inherit" }}>Call us with the symptom. We&apos;ll start with a diagnostic and tell you exactly what your vehicle needs.</p>
        <a href="tel:2192622711" style={{ background: "#fff", color: "#c92f3b", padding: "14px 36px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          📞 Call (219) 262-2711
        </a>
      </section>

      <WebPageSchema path="/services" name={metadata.title} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS).replace(/</g, "\\u003c") }} />
    </div>
  );
}
