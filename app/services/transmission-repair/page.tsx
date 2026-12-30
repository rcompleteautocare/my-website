import WebPageSchema from "@/app/components/WebPageSchema";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { LOGO_IMAGE } from "@/lib/seo";
export const metadata = {
  title: 'Transmission Repair Crown Point, IN | R Complete Auto Care',
  description: 'Transmission slipping in Crown Point? Get a real diagnosis before spending thousands. We have saved customers from unnecessary rebuilds. Call (219) 262-2711.',
  alternates: { canonical: 'https://www.rcompleteautocare.com/services/transmission-repair' },

  openGraph: {
    title: "Transmission Repair Crown Point, IN | R Complete Auto Care",
    description: "Transmission slipping in Crown Point? Get a real diagnosis before spending thousands. We have saved customers from unnecessary rebuilds. Call (219) 262-2711.",
    url: "https://www.rcompleteautocare.com/services/transmission-repair",
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "article",
    images: [LOGO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Transmission Repair Crown Point, IN | R Complete Auto Care",
    description: "Transmission slipping in Crown Point? Get a real diagnosis before spending thousands. We have saved customers from unnecessary rebuilds. Call (219) 262-2711.",
    images: ["/logo.png"],
  },
  robots: publicRobots,
}

import RelatedServices from "@/app/components/RelatedServices";
import ServiceFaqHub from "@/app/components/ServiceFaqHub";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import { RepairRebuildReplace, TransmissionPhotos, TransmissionReviews } from "@/app/components/TransmissionEvidence";
import { SERVICE_AREAS, AREA_SERVED_SCHEMA } from "@/lib/business";
import ServicePageExtras from "@/app/components/ServicePageExtras";
// This page's own FAQs. Rendered (and emitted as the page's single FAQPage
// schema) by <ServiceFaqHub>, which appends the shared service questions this
// page does not already answer — see lib/service-faqs.ts.
// Slipping-specific questions live on /transmission-slipping-crown-point-in;
// the two pages must not share FAQ questions.
const FAQS = [
  { q: "What are the warning signs of transmission trouble?", a: "The common ones are delayed or harsh engagement when you shift into Drive or Reverse, hard or erratic shifts, a shudder under light acceleration, the engine revving without the car picking up speed, red or brown fluid spots under the vehicle, and a transmission or check engine warning light. Any one of them is a reason to have the transmission tested before the problem grows." },
  { q: "How much does transmission repair cost in Crown Point?", a: "It depends entirely on what's actually wrong. A fluid service or solenoid replacement is a far smaller repair than the full rebuild it becomes later. That's why we always diagnose first — so you're not authorizing a rebuild when a targeted repair would solve it." },
  { q: "What is torque converter shudder?", a: "Torque converter shudder feels like driving over rumble strips at 40–50mph during light acceleration. It's caused by the torque converter clutch not locking up smoothly and is often mistaken for an engine misfire. It can sometimes be resolved with a fluid service — but it requires a proper diagnosis to confirm." },
  { q: "Do you work on CVT transmissions?", a: "Yes — CVT (continuously variable transmission) transmissions require specific expertise and fluid. We have the equipment and experience to properly diagnose and service CVT transmissions found in Nissan, Subaru, Honda, Toyota, and other vehicles." },
  { q: "Do I need a transmission rebuild or a replacement?", a: "It depends on what the diagnosis finds. A failed solenoid, valve body, or a worn clutch pack in one area can often be repaired or rebuilt — while catastrophic internal damage can make a replacement unit the better value. We diagnose first so the decision is based on your transmission's actual condition, not a guess — and extended warranty coverage often changes the math." },
  { q: "Do you accept extended warranties for transmission repair?", a: "Yes. We work with most extended warranty providers. Bring your service contract so we can document the fault and ask the administrator about coverage, authorization and any deductible before repairs begin." },
  { q: "Do I need transmission repair or just a fluid service?", a: "You cannot tell by feel, and neither can any shop that quotes over the phone. Burnt or low fluid, a failed shift solenoid, a valve-body fault, or a torque converter clutch can all imitate internal transmission failure — and a fluid service is not a fix-all for any of them. We check fluid condition, scan the transmission control module, test line pressure, and road test under load before we say the word rebuild. If a fluid service solves it, that is what we recommend." },
];

export default function TransmissionRepair() {
  return (
    <div style={{ color: "#1a1a1a" }}>

      {/* Hero */}
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "1px", marginBottom: "12px" }}>CROWN POINT, INDIANA</p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px" }}>
          Transmission Repair in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: "600", fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          In short: R Complete Auto Care diagnoses and repairs automatic, manual and CVT transmissions in Crown Point, IN. A solenoid or sensor fix is a far smaller job than a rebuild, so we test first and you approve the estimate before any repair begins. We can help with an extended warranty claim. Coverage depends on your contract. Call (219) 262-2711.
        </p>
        <p style={{ fontSize: "18px", color: "#ccc", maxWidth: "600px", margin: "0 auto 32px" }}>
          Transmission problems are serious — but the wrong diagnosis makes them even worse. We find the real cause before recommending a rebuild or replacement.
        </p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <BookButton style={{ display: "inline-block", margin: "22px 6px 0", background: "transparent", color: "#fff", border: "2px solid #fff", padding: "12px 30px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          Book Online
        </BookButton>
        {/* Financing sits with the primary CTA: cost is the main objection on this page. */}
        <p style={{ color: "#ddd", fontSize: "15px", margin: "20px 0 0" }}>
          💳 Financing available with <strong style={{ color: "#fff" }}>Affirm, Klarna &amp; Sunbit</strong>.{" "}
          <Link href="/financing" style={{ color: "#f1626f", fontWeight: 700 }}>Pay over time on your estimate →</Link>
        </p>
        <p style={{ color: "#999", fontSize: "13px", marginTop: "16px" }}>1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm</p>
      </section>

      {/* Serving bar */}
      <section style={{ background: "#c92f3b", color: "#fff", padding: "14px 24px", textAlign: "center", fontSize: "14px" }}>
        <MapPin aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Serving {SERVICE_AREAS.join(" · ")}, IN
      </section>

      {/* Intro */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Diagnose Before You Spend</h2>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          Transmission repair is one of the most misdiagnosed — and most consequential — areas of auto repair. Many shops jump straight to a rebuild or replacement at the first sign of slipping or shifting problems. At R Complete Auto Care in Crown Point, we do it differently. We diagnose first. Every time.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          We have found solenoid failures, low-fluid conditions, and sensor issues on vehicles that had already received rebuild recommendations. A thorough diagnostic tells you exactly what you&apos;re dealing with and whether a targeted repair or internal work is justified before you commit to anything.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "40px" }}>
          We service automatic, manual, and CVT transmissions on all makes and models. Our <Link href="/chevrolet-transmission-repair-crown-point-in" style={{ textDecoration: "underline" }}>Chevrolet transmission repair guide</Link> covers shudder at light throttle and harsh shifts. The <Link href="/honda-transmission-repair-crown-point-in" style={{ textDecoration: "underline" }}>Honda transmission repair guide</Link> explains how we test an automatic or CVT that hesitates before engaging.
        </p>

        {/* Symptoms */}
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Signs You May Have a Transmission Problem</h2>
        <ul style={{ lineHeight: 2.2, color: "#444", paddingLeft: "20px" }}>
          <li>Transmission slipping — engine revs but the car doesn&apos;t accelerate properly</li>
          <li>Rough, hard, or delayed shifting between gears</li>
          <li>Shuddering or shaking during acceleration, especially at highway speeds</li>
          <li>Torque converter shudder — feels like driving over rumble strips at 40–50mph</li>
          <li>Transmission warning light on the dashboard</li>
          <li>Burning smell, especially after highway driving</li>
          <li>Red or brown fluid leaking under the vehicle</li>
          <li>Transmission stuck in one gear or going into limp mode</li>
          <li>Clunking noise when shifting into drive or reverse</li>
          <li>Car won&apos;t move in drive or reverse at all</li>
        </ul>
      </section>

      {/* CTA 2 */}
      <section style={{ background: "#f5f5f5", padding: "40px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px" }}>Get a real diagnosis before spending thousands.</p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "12px 28px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none" }}>
          Call (219) 262-2711 →
        </a>
      </section>

      {/* Services */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Transmission Services We Perform</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          {[
            "Transmission diagnostic scan & inspection",
            "Transmission fluid service & flush",
            "Solenoid replacement",
            "Torque converter replacement",
            "Shift sensor & speed sensor replacement",
            "Transmission control module diagnosis",
            "Manual transmission clutch repair",
            "CVT transmission service & repair",
            "Transmission mount replacement",
            "Transmission fluid leak repair",
            "Transmission rebuild",
            "Transmission replacement",
          ].map(item => (
            <div key={item} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", padding: "12px 14px", fontSize: "14px", color: "#333" }}>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{ background: "#f5f5f5", padding: "60px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Our Transmission Diagnostic Process</h2>
          {[
            { step: "1", title: "Full Transmission Scan", desc: "We scan all transmission-related modules and pull every fault code, including pending codes. We also review live data — shift timing, pressure readings, solenoid operation — to understand what the transmission is actually doing." },
            { step: "2", title: "Road Test & Drive Cycle", desc: "We drive the vehicle to reproduce the symptom. Transmission problems often only appear under specific conditions — load, temperature, speed range. We replicate the conditions so we can confirm what's happening in real time." },
            { step: "3", title: "Fluid Inspection", desc: "Transmission fluid condition tells us a lot. Dark, burnt-smelling fluid indicates heat damage. Metal particles indicate internal wear. We inspect the fluid before making any recommendation." },
            { step: "4", title: "Root Cause & Repair Recommendation", desc: "We tell you exactly what failed, why it failed, and what the repair options are — from least invasive to most. We give you honest advice on whether a repair, rebuild, or replacement makes the most sense for your specific situation." },
            { step: "5", title: "Repair & Verification", desc: "After the repair, we road test the vehicle through the complete drive cycle to confirm the problem is fully resolved. We re-scan all modules before returning the vehicle to you." },
          ].map(item => (
            <div key={item.step} style={{ display: "flex", gap: "16px", marginBottom: "28px", alignItems: "flex-start" }}>
              <div style={{ background: "#c92f3b", color: "#fff", borderRadius: "50%", width: "36px", height: "36px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", flexShrink: 0 }}>{item.step}</div>
              <div>
                <div style={{ fontWeight: "bold", marginBottom: "6px", fontSize: "17px" }}>{item.title}</div>
                <div style={{ color: "#555", lineHeight: 1.7 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Repair vs. rebuild vs. replace (+ owner-supplied prices when present) */}
      <RepairRebuildReplace />

      {/* Owner-supplied job photos and Google reviews. Both render nothing
          until lib/transmission-page.ts is filled in. */}
      <TransmissionPhotos />
      <TransmissionReviews />

      {/* Extended Warranty */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Extended Warranty Coverage for Transmission Repair</h2>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "16px" }}>
          Coverage depends on your contract, the failed part and the cause of failure. Our <Link href="/warranty-resources/zurich" style={{ textDecoration: "underline" }}>Zurich repair guide</Link> explains how to check whether your plan lists a transmission component or excludes it.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "24px" }}>
          If the administrator requests an internal inspection, read our <Link href="/warranty-resources/endurance" style={{ textDecoration: "underline" }}>Endurance guide to teardown authorization</Link> before you agree to the work. We can send the adjuster our test results and <Link href="/extended-warranty-auto-repair-crown-point-in" style={{ textDecoration: "underline" }}>help with a delayed or denied transmission claim</Link>.
        </p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "12px 28px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Verify Your Coverage — Call (219) 262-2711
        </a>
      </section>


      <p style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px 24px", lineHeight: 1.7 }}>
        Looking at a used car? See <Link href="/inventory" style={{ color: "#c92f3b", fontWeight: 700 }}>vehicles for sale</Link> inspected and reconditioned in our shop.
      </p>

      <RelatedServices slug="transmission-repair" />
      <ServicePageExtras slug="transmission-repair" />

      <ServiceFaqHub slug="transmission-repair" faqs={FAQS} />

      {/* Final CTA */}
      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Transmission Problems in Crown Point? Call Us Today.</h2>
        <p style={{ marginBottom: "8px", color: "inherit" }}>Diagnose before you spend. Honest answers. No pressure.</p>
        <p style={{ marginBottom: "24px", color: "inherit", fontSize: "14px" }}>1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm</p>
        <a href="tel:2192622711" style={{ background: "#fff", color: "#c92f3b", padding: "14px 36px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px" }}>
          📞 Call (219) 262-2711
        </a>
        <BookButton style={{ display: "inline-block", margin: "22px 6px 0", background: "transparent", color: "#fff", border: "2px solid #fff", padding: "12px 34px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          Book Online
        </BookButton>
      </section>

<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How Transmission Repair Works at R Complete Auto Care",
  "description": "Our diagnostic-first transmission repair process in Crown Point, IN.",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Full Transmission Scan", "text": "We scan all transmission modules, pull fault codes, and review live data including shift timing and solenoid operation." },
    { "@type": "HowToStep", "position": 2, "name": "Road Test & Drive Cycle", "text": "We drive the vehicle to reproduce the symptom under real conditions before making any recommendation." },
    { "@type": "HowToStep", "position": 3, "name": "Fluid Inspection", "text": "We inspect transmission fluid condition for signs of heat damage or internal wear." },
    { "@type": "HowToStep", "position": 4, "name": "Root Cause & Repair Options", "text": "We tell you exactly what failed, why it failed, and give honest advice on repair vs. rebuild vs. replacement." },
    { "@type": "HowToStep", "position": 5, "name": "Repair & Verification", "text": "After repair, we road test through the complete drive cycle and re-scan all modules before returning the vehicle." }
  ]
}).replace(/</g, "\u003c") }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rcompleteautocare.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.rcompleteautocare.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Transmission Repair" }
  ]
}).replace(/</g, "\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ("{\"@context\":\"https://schema.org\",\"@type\":\"Service\",\"@id\":\"https://www.rcompleteautocare.com/services/transmission-repair#service\",\"name\":\"Transmission Repair\",\"serviceType\":\"Transmission Repair\",\"url\":\"https://www.rcompleteautocare.com/services/transmission-repair\",\"provider\":{\"@id\":\"https://www.rcompleteautocare.com/#business\"},\"areaServed\":" + JSON.stringify(AREA_SERVED_SCHEMA) + ",\"dateModified\":\"2026-12-16\"}").replace(/</g, "\u003c") }} />
    <WebPageSchema path="/services/transmission-repair" name="Transmission Repair in Crown Point, IN" dateModified="2026-12-19" />
  </div>
  );
}
