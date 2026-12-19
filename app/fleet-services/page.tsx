import WebPageSchema from "@/app/components/WebPageSchema";
import { Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { OG_IMAGE } from "@/lib/seo";
import Link from "next/link";
import type { Metadata } from "next";
import FaqAccordion from "../components/FaqAccordion";
import FaqSchema from "../components/FaqSchema";
import BookButton from "@/components/BookButton";

const URL = "https://www.rcompleteautocare.com/fleet-services";
const TITLE = "Fleet Repair Crown Point, IN | R Complete Auto Care";
const DESCRIPTION =
  "Diagnostic-first repair and maintenance for local business and work vehicles in Crown Point, IN: digital estimates and service history kept per vehicle.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: publicRobots,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
};

const FAQS = [
  {
    q: "Do you service vehicles for local businesses?",
    a: "Yes. We service cars, SUVs, vans and light trucks for Crown Point-area businesses, using the same test-first process we use for every vehicle.",
  },
  {
    q: "Can we set up a business account?",
    a: "Yes. Call (219) 262-2711 and we will set the account up under your business name so each vehicle's repair history stays together.",
  },
  {
    q: "How do we approve repairs?",
    a: "We send a digital estimate with our findings. Work beyond what you approved is not done without your authorization.",
  },
  {
    q: "Do you work on heavy-duty trucks?",
    a: "We focus on passenger cars, SUVs, vans and light trucks. Call with the year, make and model and we will tell you whether it is a fit.",
  },
];

const POINTS = [
  { title: "Diagnosis before parts", body: "Every work vehicle is tested before anything is replaced, so the repair matches the fault we demonstrated." },
  { title: "Digital estimates", body: "Findings and estimates are sent to you for approval, so you can decide without coming to the shop." },
  { title: "History kept by vehicle", body: "Each repair order is recorded against the vehicle, so you can see what was done and when." },
  { title: "Extended-warranty claims", body: "If a vehicle carries a service contract, we document the diagnosis and work with the administrator." },
];

const LINK = { color: "#c92f3b", fontWeight: 600 } as const;

export default function FleetServices() {
  return (
    <div style={{ color: "#1a1a1a" }}>
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
          Crown Point, Indiana
        </p>
        <h1 style={{ color: "inherit", fontSize: "clamp(28px, 5vw, 38px)", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
          Fleet and Business Vehicle Repair in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: 600, fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          In short: R Complete Auto Care repairs and maintains cars, vans, SUVs and light trucks for local businesses. Every vehicle is diagnosed before parts are replaced, estimates are sent digitally for approval, and each vehicle&apos;s history is kept on file.
        </p>
        <a href="tel:2192622711" style={{ display: "inline-block", background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
          1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm
        </p>
      </section>

      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>How we work with business vehicles</h2>
        {POINTS.map((p) => (
          <div key={p.title} style={{ marginBottom: "20px" }}>
            <h3 style={{ fontWeight: "bold", fontSize: "17px", marginBottom: "6px" }}>{p.title}</h3>
            <p style={{ color: "#555", lineHeight: 1.7 }}>{p.body}</p>
          </div>
        ))}
        <h2 style={{ fontSize: "28px", marginBottom: "16px", marginTop: "40px" }}>Common work-vehicle repairs</h2>
        <ul style={{ lineHeight: 2, color: "#444", paddingLeft: "20px" }}>
          <li><Link href="/services/check-engine-light" style={LINK}>Check engine light diagnostics</Link></li>
          <li><Link href="/services/brake-repair" style={LINK}>Brake repair</Link></li>
          <li><Link href="/services/engine-repair" style={LINK}>Engine repair</Link></li>
          <li><Link href="/services/transmission-repair" style={LINK}>Transmission repair</Link></li>
          <li><Link href="/services/oil-change-maintenance" style={LINK}>Oil change and scheduled maintenance</Link></li>
          <li>
            <Link href="/ford-f-150-repair-crown-point-in" style={LINK}>Ford F-150</Link> and{" "}
            <Link href="/chevrolet-silverado-repair-crown-point-in" style={LINK}>Chevrolet Silverado</Link> work trucks
          </li>
        </ul>
      </section>

      <section style={{ background: "#f5f5f5", padding: "60px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Fleet service questions</h2>
          <FaqAccordion faqs={FAQS} />
        </div>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Keep your work vehicles on the road.</h2>
        <p style={{ marginBottom: "24px", color: "inherit" }}>Call to set up a business account, or book the first vehicle online.</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="tel:2192622711" style={{ background: "#fff", color: "#c92f3b", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
            📞 Call (219) 262-2711
          </a>
          <BookButton style={{ background: "transparent", color: "#fff", border: "1px solid rgba(255,255,255,.6)", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
            Book an Appointment
          </BookButton>
        </div>
      </section>

      <FaqSchema faqs={FAQS} />
      <WebPageSchema path="/fleet-services" name={TITLE} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rcompleteautocare.com" },
          { "@type": "ListItem", position: 2, name: "Fleet Services", item: URL },
        ],
      }).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Fleet and business vehicle repair",
        serviceType: "Fleet vehicle repair and maintenance",
        url: URL,
        provider: { "@id": "https://www.rcompleteautocare.com/#business" },
        areaServed: { "@type": "City", name: "Crown Point" },
      }).replace(/</g, "\\u003c") }} />
    </div>
  );
}
