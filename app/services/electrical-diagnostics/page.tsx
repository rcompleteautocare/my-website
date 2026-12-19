import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { LOGO_IMAGE } from "@/lib/seo";
import RelatedServices from "@/app/components/RelatedServices";
import ServiceFaqHub from "@/app/components/ServiceFaqHub";
import { SERVICE_AREAS, AREA_SERVED_SCHEMA } from "@/lib/business";
import BookButton from "@/components/BookButton";
import ServicePageExtras from "@/app/components/ServicePageExtras";

export const metadata = {
  title: 'Electrical Diagnostics Crown Point | R Complete Auto Care',
  description: 'Auto electrical diagnostics in Crown Point, IN. Parasitic drain, no-start, shorts, and warning lights. Same-day diagnostics. Call (219) 262-2711.',
  alternates: { canonical: 'https://www.rcompleteautocare.com/services/electrical-diagnostics' },

  openGraph: {
    title: "Electrical Diagnostics Crown Point | R Complete Auto Care",
    description: "Auto electrical diagnostics in Crown Point, IN. Parasitic drain, no-start, shorts, and warning lights. Same-day diagnostics. Call (219) 262-2711.",
    url: "https://www.rcompleteautocare.com/services/electrical-diagnostics",
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "article",
    images: [LOGO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Electrical Diagnostics Crown Point | R Complete Auto Care",
    description: "Auto electrical diagnostics in Crown Point, IN. Parasitic drain, no-start, shorts, and warning lights. Same-day diagnostics. Call (219) 262-2711.",
    images: ["/logo.png"],
  },
  robots: publicRobots,
}

// This page's own FAQs. Rendered (and emitted as the page's single FAQPage
// schema) by <ServiceFaqHub>, which appends the shared service questions this
// page does not already answer — see lib/service-faqs.ts.
const FAQS = [
  { q: "Where can I get auto electrical diagnostics in Crown Point, IN?", a: "R Complete Auto Care at 1305 E Summit St, Crown Point, IN 46307. Call (219) 262-2711. Open Mon–Fri 8am–6pm, Sat 8am–2pm." },
  { q: "How do I know if I have an electrical problem?", a: "Common signs include dim or flickering lights, a car that won't start, warning lights on the dashboard, blown fuses, power windows or locks not working, or a battery that keeps dying." },
  { q: "Can electrical problems cause my check engine light to come on?", a: "Yes — faulty sensors, bad wiring, and module issues can all trigger warning lights. We perform a full diagnostic scan to identify the exact cause at our Crown Point shop." },
  { q: "How much does an electrical diagnostic cost in Crown Point?", a: "It depends on how much testing the fault requires — some circuits are isolated quickly, while intermittent draws and wiring faults take longer to trace. We explain what the diagnosis involves before any work begins and go over the findings before authorizing any repair." },
  { q: "Do you work on all makes and models for electrical issues?", a: "Yes — all foreign and domestic vehicles including Honda, Toyota, BMW, Mercedes, Ford, Chevrolet, Dodge, and more." },
  { q: "Do you serve St. John, Schererville, and Merrillville for electrical diagnostics?", a: "Yes! We're located in Crown Point and serve all of Lake County including St. John, Schererville, Merrillville, and Cedar Lake, Indiana." },
  { q: "Do you accept extended warranties for electrical repairs?", a: "Yes! We work with most extended warranty providers. Call us to verify your coverage before scheduling." },
];

export default function ElectricalDiagnostics() {
  return (
    <div style={{ color: "#1a1a1a" }}>

      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>
          Crown Point, Indiana
        </p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px", lineHeight: 1.2 }}>
          Electrical Diagnostics in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: "600", fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          In short: R Complete Auto Care in Crown Point, IN completes most electrical diagnostics the same day. We test the battery, alternator, parasitic draw, wiring, sensors and modules, then give you the findings and an estimate before any repair begins. Call (219) 262-2711.
        </p>
        <p style={{ fontSize: "18px", color: "#ccc", maxWidth: "600px", margin: "0 auto 32px" }}>
          Electrical problems are complex. We have the tools, equipment, and expertise to find the exact cause — and fix it right.
        </p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <BookButton style={{ display: "inline-block", margin: "22px 6px 0", background: "transparent", color: "#fff", border: "2px solid #fff", padding: "12px 30px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          Book Online
        </BookButton>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>
          1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm
        </p>
      </section>

      <section style={{ background: "#c92f3b", color: "#fff", padding: "14px 24px", textAlign: "center", fontSize: "14px", fontWeight: "500" }}>
        <MapPin aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Serving {SERVICE_AREAS.join(" · ")}, Indiana
      </section>

      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Expert Auto Electrical Diagnostics in Crown Point</h2>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          Modern vehicles have incredibly complex electrical systems. A single faulty sensor, bad ground, or failing module can cause symptoms that seem unrelated and are difficult to diagnose without the right equipment and expertise. At R Complete Auto Care in Crown Point, Indiana, we use professional-grade diagnostic tools to pinpoint electrical problems accurately — the first time.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          We work on all foreign and domestic vehicles and have experience with everything from simple battery issues to complex wiring and module problems. Extended warranty work is welcome.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "40px" }}>
          Serving Crown Point, St. John, Schererville, Merrillville, and Cedar Lake, Indiana.
        </p>

        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Common Electrical Problems We Diagnose in Crown Point</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px", marginBottom: "40px" }}>
          {[
            "Dead or weak battery",
            "Faulty alternator",
            "Starter problems",
            "Wiring & short circuits",
            "Sensor failures",
            "Module & computer issues",
            "Power window & door locks",
            "Lighting problems",
          ].map(item => (
            <div key={item} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", borderRadius: "6px", padding: "12px 16px", fontSize: "14px", fontWeight: "500" }}>
              {item}
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Why Crown Point Drivers Trust Us for Electrical Diagnostics</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginBottom: "40px" }}>
          {[
            { title: "Professional Equipment", desc: "We use the same diagnostic tools as dealerships to accurately identify electrical issues." },
            { title: "Diagnose First", desc: "We find the exact cause before recommending any repair. No parts-swapping guesswork." },
            { title: "Honest Estimates", desc: "Clear pricing before we start. You approve everything before we touch your vehicle." },
            { title: "Extended Warranty Accepted", desc: "We work with most warranty providers and handle the paperwork for you." },
          ].map(item => (
            <div key={item.title} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", borderRadius: "6px", padding: "16px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "8px" }}>{item.title}</div>
              <div style={{ fontSize: "14px", color: "#555", lineHeight: 1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>


      </section>

      <RelatedServices slug="electrical-diagnostics" />
      <ServicePageExtras slug="electrical-diagnostics" />

      <ServiceFaqHub slug="electrical-diagnostics" faqs={FAQS} />

      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Electrical Problem in Crown Point? Call Us Today.</h2>
        <p style={{ marginBottom: "8px", color: "inherit" }}>We find the real cause — not just the symptom.</p>
        <p style={{ marginBottom: "24px", color: "inherit", fontSize: "14px" }}>1305 E Summit St, Crown Point, IN 46307</p>
        <a href="tel:2192622711" style={{ background: "#fff", color: "#c92f3b", padding: "14px 36px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          📞 Call (219) 262-2711
        </a>
        <BookButton style={{ display: "inline-block", margin: "22px 6px 0", background: "transparent", color: "#fff", border: "2px solid #fff", padding: "12px 34px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          Book Online
        </BookButton>
      </section>

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How Electrical Diagnostics Work at R Complete Auto Care",
  "description": "Our electrical diagnostic process in Crown Point, IN.",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Full Module Scan", "text": "We scan all vehicle modules for fault codes related to electrical systems — body control, instrument cluster, charging, and more." },
    { "@type": "HowToStep", "position": 2, "name": "Physical Testing", "text": "We test battery load, charging output, wiring continuity, and component function using professional diagnostic equipment." },
    { "@type": "HowToStep", "position": 3, "name": "Root Cause Identification", "text": "We pinpoint the exact failed component — not just the symptom — before recommending any repair." },
    { "@type": "HowToStep", "position": 4, "name": "Repair & Verification", "text": "We complete the repair, clear any fault codes, and verify proper system function before returning the vehicle." }
  ]
}).replace(/</g, "\u003c") }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rcompleteautocare.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.rcompleteautocare.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Electrical Diagnostics" }
  ]
}).replace(/</g, "\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ("{\"@context\":\"https://schema.org\",\"@type\":\"Service\",\"@id\":\"https://www.rcompleteautocare.com/services/electrical-diagnostics#service\",\"name\":\"Electrical Diagnostics\",\"serviceType\":\"Automotive Electrical Diagnostics\",\"url\":\"https://www.rcompleteautocare.com/services/electrical-diagnostics\",\"provider\":{\"@id\":\"https://www.rcompleteautocare.com/#business\"},\"areaServed\":" + JSON.stringify(AREA_SERVED_SCHEMA) + ",\"dateModified\":\"2026-12-16\"}").replace(/</g, "\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"@id\":\"https://www.rcompleteautocare.com/services/electrical-diagnostics#webpage\",\"url\":\"https://www.rcompleteautocare.com/services/electrical-diagnostics\",\"name\":\"Electrical Diagnostics in Crown Point, IN\",\"dateModified\":\"2026-12-16\",\"about\":{\"@id\":\"https://www.rcompleteautocare.com/#business\"}}".replace(/</g, "\u003c") }} />
  </div>
  );
}
