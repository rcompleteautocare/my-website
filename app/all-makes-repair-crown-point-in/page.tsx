import WebPageSchema from "@/app/components/WebPageSchema";
import FaqAccordion from "@/app/components/FaqAccordion";
import FaqSchema from "@/app/components/FaqSchema";
import ShopFacts from "@/app/components/ShopFacts";
import BookButton from "@/components/BookButton";
import { AREA_SERVED_SCHEMA, EXPERIENCE_CLAIM, SERVICE_AREAS } from "@/lib/business";
import { publicRobots } from "@/lib/deployment";
import { MAKE_DIRECTORY } from "@/lib/make-pages";
import { socialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";

const PATH = "/all-makes-repair-crown-point-in";
const URL = `https://www.rcompleteautocare.com${PATH}`;
const TITLE = "All Makes & Models Repair | Crown Point, IN";
const DESCRIPTION =
  "All makes and models repair in Crown Point, IN: domestic, Asian, and European cars, trucks, and SUVs. Call (219) 262-2711.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: publicRobots,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const FAQS = [
  {
    q: "Do you repair all makes and models?",
    a: "Yes. R Complete Auto Care diagnoses and repairs all makes and models at our Crown Point shop, including domestic, Asian, and European cars, trucks, and SUVs.",
  },
  {
    q: "Do you work on foreign and domestic vehicles?",
    a: "Yes. We service domestic, Asian, and European vehicles using procedures and information appropriate to the specific year, make, model, and system.",
  },
  {
    q: "Do you repair trucks and SUVs as well as cars?",
    a: "Yes. We diagnose and repair cars, trucks, and SUVs. Tell us the year, make, and model when you call or book so we can prepare for the visit.",
  },
  {
    q: "Are you a dealership for any of these brands?",
    a: "No. We are an independent auto repair shop. We service these makes without representing that we are a dealership or factory-authorized facility for any brand.",
  },
  {
    q: "How do I schedule service for my vehicle?",
    a: "Book online or call (219) 262-2711. Include the year, make, model, mileage, warning lights, and symptoms so we can prepare for your visit.",
  },
];

const BREADCRUMBS = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rcompleteautocare.com" },
    { "@type": "ListItem", position: 2, name: "All Makes & Models", item: URL },
  ],
};

const SERVICE = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "All makes and models auto repair",
  serviceType: "Auto repair for all makes and models",
  url: URL,
  provider: { "@id": "https://www.rcompleteautocare.com/#business" },
  areaServed: AREA_SERVED_SCHEMA,
};

const LINK = { color: "#c92f3b", fontWeight: 600 } as const;

export default function AllMakesRepairPage() {
  return (
    <div style={{ color: "#1a1a1a" }}>
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
          Crown Point, Indiana
        </p>
        <h1 style={{ color: "inherit", fontSize: "clamp(28px, 5vw, 38px)", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
          All Makes and Models Repair in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: 600, fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          R Complete Auto Care repairs all makes and models — domestic, Asian, and European cars, trucks, and SUVs — at 1305 E Summit St, Crown Point, IN 46307. We diagnose the problem before recommending parts. Call (219) 262-2711.
        </p>
        <a href="tel:2192622711" style={{ display: "inline-block", background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
          1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm
        </p>
      </section>

      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <ShopFacts />
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Domestic, Asian, and European vehicles</h2>
        <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "16px" }}>
          {EXPERIENCE_CLAIM}. We diagnose and service domestic, Asian, and European vehicles using procedures and information appropriate to the specific year, make, model, and system. That includes cars, trucks, and SUVs.
        </p>
        <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "16px" }}>
          We service all makes and models, including Honda, Toyota, BMW, Mercedes, Subaru, Ford, Chevrolet, Dodge, and GMC. If your make is not listed below, call with the year, make, and model and we will tell you how we can help.
        </p>
        <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "32px" }}>
          Drivers come to the shop from {SERVICE_AREAS.filter((city) => city !== "Crown Point").join(", ")}, and surrounding Northwest Indiana communities.
        </p>

        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Make-specific repair guides</h2>
        <p style={{ color: "#555", lineHeight: 1.7, marginBottom: "20px" }}>
          We keep make-specific guidance for the brands we see most across Northwest Indiana. Honda pages stay available, including{" "}
          <Link href="/honda-repair-crown-point-in" style={LINK}>Honda repair in Crown Point</Link>.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "40px" }}>
          {MAKE_DIRECTORY.map((make) => (
            <Link
              key={make.href}
              href={make.href}
              style={{ border: "1px solid #e0e0e0", borderRadius: "999px", padding: "8px 16px", textDecoration: "none", color: "#1a1a1a", fontSize: "14px", fontWeight: "600" }}
            >
              {make.label} Repair →
            </Link>
          ))}
        </div>

        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Common services for every make</h2>
        <ul style={{ lineHeight: 2, color: "#444", paddingLeft: "20px" }}>
          <li><Link href="/services/diagnostics" style={LINK}>Auto diagnostics</Link></li>
          <li><Link href="/services/check-engine-light" style={LINK}>Check engine light diagnostics</Link></li>
          <li><Link href="/services/engine-repair" style={LINK}>Engine repair</Link></li>
          <li><Link href="/services/transmission-repair" style={LINK}>Transmission repair</Link></li>
          <li><Link href="/services/brake-repair" style={LINK}>Brake repair</Link></li>
          <li><Link href="/services/oil-change-maintenance" style={LINK}>Oil change and maintenance</Link></li>
          <li><Link href="/services" style={LINK}>All repair services</Link></li>
        </ul>
      </section>

      <section style={{ background: "#f5f5f5", padding: "60px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>All makes and models questions</h2>
          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Need your vehicle diagnosed?</h2>
        <p style={{ marginBottom: "24px", color: "inherit" }}>Call with the year, make, model, and symptom, or book a visit online.</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="tel:2192622711" style={{ background: "#fff", color: "#c92f3b", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
            Call (219) 262-2711
          </a>
          <BookButton style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.6)", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
            Book an Appointment
          </BookButton>
        </div>
      </section>

      <FaqSchema faqs={FAQS} />
      <WebPageSchema path={PATH} name={TITLE} dateModified="2027-01-02" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMBS).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE).replace(/</g, "\\u003c") }} />
    </div>
  );
}
