import WebPageSchema from "@/app/components/WebPageSchema";
import { MapPin, Phone } from "lucide-react";
import { publicRobots } from "@/lib/deployment";
import { LOGO_IMAGE } from "@/lib/seo";
export const metadata = {
  title: 'Engine Repair in Crown Point, IN | R Complete Auto Care',
  description: 'Engine repair in Crown Point, IN. We diagnose WHY it failed before replacing parts, so the problem stays fixed. Extended warranty accepted. (219) 262-2711.',
  alternates: { canonical: 'https://www.rcompleteautocare.com/services/engine-repair' },

  openGraph: {
    title: "Engine Repair in Crown Point, IN | R Complete Auto Care",
    description: "Engine repair in Crown Point, IN. We diagnose WHY it failed before replacing parts, so the problem stays fixed. Extended warranty accepted. (219) 262-2711.",
    url: "https://www.rcompleteautocare.com/services/engine-repair",
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "article",
    images: [LOGO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engine Repair in Crown Point, IN | R Complete Auto Care",
    description: "Engine repair in Crown Point, IN. We diagnose WHY it failed before replacing parts, so the problem stays fixed. Extended warranty accepted. (219) 262-2711.",
    images: ["/logo.png"],
  },
  robots: publicRobots,
}

import Link from "next/link";
import RelatedServices from "@/app/components/RelatedServices";
import ServiceFaqHub from "@/app/components/ServiceFaqHub";
import FinancingCallout from "@/app/components/FinancingCallout";
import { EXPERIENCE_CLAIM, EXPERIENCE_SHORT, SERVICE_AREAS, AREA_SERVED_SCHEMA } from "@/lib/business";
import BookButton from "@/components/BookButton";
import ServicePageExtras from "@/app/components/ServicePageExtras";
// This page's own FAQs. Rendered (and emitted as the page's single FAQPage
// schema) by <ServiceFaqHub>, which appends the shared service questions this
// page does not already answer — see lib/service-faqs.ts.
const FAQS = [
  { q: "How do I know if my engine needs repair?", a: "Common signs include a check engine light, knocking or ticking noises, loss of power, overheating, excessive oil consumption, smoke from the exhaust, or oil leaks. If you notice any of these, bring it in for a diagnostic before the problem gets worse." },
  { q: "How much does engine repair cost in Crown Point?", a: "It depends on the verified failure, your engine configuration, parts access, and any connected damage. We diagnose first, then give you a clear, upfront estimate before any work begins — and extended warranties often cover engine repairs. No surprises." },
  { q: "Is it worth repairing my engine or should I get a new car?", a: "We give you honest advice based on the vehicle's condition, the verified failure, and available warranty coverage. We explain the repair scope and estimate so you can make the right decision for your situation." },
  { q: "My engine is overheating — what should I do?", a: "Pull over safely and turn off the engine immediately. Do not continue driving an overheating engine — it can cause catastrophic damage very quickly. Call us and we'll help you figure out next steps and get the vehicle in for diagnosis." },
  { q: "Do you accept extended warranties for engine repair?", a: "Yes — we work with most major extended warranty providers including CarShield, Endurance, CARS Protection Plus, and AmTrust. Call us with your warranty info and we'll verify coverage before any work begins." },
  { q: "Do you serve St. John, Schererville, and Merrillville for engine repair?", a: "Yes — we serve all of Lake County including St. John, Schererville, Merrillville, Cedar Lake, and surrounding areas. We're located at 1305 E Summit St in Crown Point, easily accessible from all of Northwest Indiana." },
  { q: "Why is my engine burning oil between changes?", a: "Oil consumption has several very different causes: worn valve seals, stuck or worn piston rings, a clogged PCV system, or on turbocharged engines, a leaking turbo seal. Several of those are targeted repairs, not engine replacements — which is why we test before we recommend anything. In the meantime, check the level weekly and top off with the correct oil." },
  { q: "My engine is knocking or ticking — how serious is it?", a: "Treat it as serious and ease off the load immediately. Knocking under load can point to bearing wear; ticking is often lifters, cam phasers, low oil, or an exhaust manifold leak that merely sounds scary. The noise pattern tells us a lot, but only a diagnostic with oil pressure readings and live data tells the truth. Do not add an oil thickener or an engine additive and hope — it masks the symptom and muddies the diagnosis." },
];

export default function EngineRepair() {
  return (
    <div style={{ color: "#1a1a1a" }}>

      {/* Hero */}
      <section style={{ background: "#1a1a1a", color: "#fff", padding: "60px 24px", textAlign: "center" }}>
        <p style={{ color: "#f1626f", fontWeight: "bold", fontSize: "13px", letterSpacing: "1px", marginBottom: "12px" }}>CROWN POINT, INDIANA</p>
        <h1 style={{ color: "inherit", fontSize: "38px", fontWeight: "bold", marginBottom: "12px" }}>
          Engine Repair in Crown Point, IN
        </h1>
        <p className="speakable" style={{ fontSize: "16px", color: "#f1626f", fontWeight: "600", fontStyle: "italic", maxWidth: "760px", margin: "0 auto 16px" }}>
          In short: R Complete Auto Care repairs and replaces engines in Crown Point, IN, and confirms the failure before recommending either. Same-day diagnostics are available, you get a clear estimate before any repair begins, and extended warranties often cover engine repairs. Call (219) 262-2711.
        </p>
        <p style={{ fontSize: "18px", color: "#ccc", maxWidth: "600px", margin: "0 auto 32px" }}>
          From minor engine repairs to major overhauls — we diagnose the real problem first so you only pay for what your vehicle actually needs.
        </p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "14px 32px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "18px" }}>
          <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
        </a>
        <BookButton style={{ display: "inline-block", margin: "22px 6px 0", background: "transparent", color: "#fff", border: "2px solid #fff", padding: "12px 30px", borderRadius: "6px", fontWeight: "bold", fontSize: "18px", textDecoration: "none" }}>
          Book Online
        </BookButton>
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "16px" }}>1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm</p>
      </section>

      {/* Serving bar */}
      <section style={{ background: "#c92f3b", color: "#fff", padding: "14px 24px", textAlign: "center", fontSize: "14px" }}>
        <MapPin aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Serving {SERVICE_AREAS.join(" · ")}, IN
      </section>

      <FinancingCallout />

      {/* Intro */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Crown Point&apos;s Engine Repair Specialists</h2>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          Your engine is the heart of your vehicle. At R Complete Auto Care in Crown Point, we treat engine problems with the diagnostic rigor they deserve. We don&apos;t replace parts and hope — we find the exact root cause of the failure before we recommend a single repair. That means fewer comebacks, no unnecessary expenses, and a fix that actually holds.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "20px" }}>
          We work on domestic and imported vehicles. Our <Link href="/chevrolet-engine-repair-crown-point-in" style={{ textDecoration: "underline" }}>Chevrolet engine repair guide</Link> explains how we investigate a ticking noise or a misfire. For overheating or oil loss, see how we approach <Link href="/honda-engine-repair-crown-point-in" style={{ textDecoration: "underline" }}>Honda engine repair</Link>.
        </p>
        <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "40px" }}>
          If you have an extended warranty, bring your service contract. We document the diagnosis and speak with your adjuster. Your contract determines coverage and any costs you owe.
        </p>

        {/* Symptoms */}
        <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Signs Your Engine Needs Repair</h2>
        <ul style={{ lineHeight: 2.2, color: "#444", paddingLeft: "20px" }}>
          <li>Check engine light on — especially with other symptoms</li>
          <li>Knocking, ticking, or rattling noises from the engine</li>
          <li>Loss of power or sluggish acceleration</li>
          <li>Excessive oil consumption — adding oil frequently between changes</li>
          <li>Engine overheating or temperature gauge running high</li>
          <li>Blue or white smoke coming from the exhaust</li>
          <li>Oil leaks under the vehicle or visible on the engine</li>
          <li>Rough idle, misfires, or engine shaking</li>
          <li>Metal shavings or debris found in oil during an oil change</li>
          <li>Engine warning light combined with reduced fuel economy</li>
        </ul>
      </section>

      {/* CTA 2 */}
      <section style={{ background: "#f5f5f5", padding: "40px 24px", textAlign: "center" }}>
        <p style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "12px" }}>Hearing a knock or seeing smoke? Don&apos;t wait.</p>
        <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "12px 28px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none" }}>
          Call (219) 262-2711 →
        </a>
      </section>

      {/* Services */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Engine Services We Perform</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          {[
            "Engine diagnostics & fault code analysis",
            "Timing belt & timing chain repair",
            "Head gasket replacement",
            "Valve cover gasket repair",
            "Oil leak diagnosis & repair",
            "Overheating diagnosis & repair",
            "Engine mount replacement",
            "Intake manifold gasket repair",
            "Crankshaft & camshaft sensor replacement",
            "Engine misfire diagnosis & repair",
            "Short block & long block replacement",
            "Full engine replacement",
          ].map(item => (
            <div key={item} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", padding: "12px 14px", fontSize: "14px", color: "#333" }}>
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Our Process */}
      <section style={{ background: "#f5f5f5", padding: "60px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Our Diagnostic-First Engine Repair Process</h2>
          {[
            { step: "1", title: "Comprehensive Diagnostic Scan", desc: "We start with a full scan of all modules, not just the engine control unit. This gives us fault codes, live data, and a complete picture of what the engine management system is reporting." },
            { step: "2", title: "Physical Inspection", desc: "Codes point us in the right direction — hands-on inspection tells us the real story. We check compression, oil condition, cooling system pressure, and any visible damage before recommending anything." },
            { step: "3", title: "Root Cause Identification", desc: "We find WHY it failed — not just what failed. An overheating engine might have a bad thermostat, a blown head gasket, a clogged radiator, or a failing water pump. We find the actual cause before we pick up a tool." },
            { step: "4", title: "Clear Estimate & Your Approval", desc: "We call you with exactly what we found, what needs to be fixed, and a clear estimate. You approve everything before any work begins." },
            { step: "5", title: "Quality Repair & Verification", desc: "We complete the repair using quality parts, then road test and re-scan the vehicle to confirm the problem is fully resolved before we return it to you." },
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

      {/* Why Choose Us */}
      <section style={{ padding: "60px 24px", maxWidth: "800px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "24px" }}>Why Crown Point Drivers Choose Us for Engine Repair</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
          {[
            { title: "Diagnose First, Always", desc: "We find the exact root cause before recommending any repair. No guessing, no unnecessary parts." },
            { title: "Honest Estimates", desc: "You get a clear estimate before we start. No unauthorized work and no surprises when you pick up your car." },
            { title: "Extended Warranty Accepted", desc: "We work with most warranty providers and send the adjuster our findings for review." },
            { title: EXPERIENCE_SHORT, desc: `${EXPERIENCE_CLAIM}. We've seen every failure pattern.` },
            { title: "All Makes & Models", desc: "Foreign and domestic. Honda, Toyota, Ford, GM, BMW, Mercedes, Subaru, Dodge and more." },
            { title: "Same-Day Diagnostics", desc: "Most diagnostic appointments completed same day with a call before any work begins." },
          ].map(item => (
            <div key={item.title} style={{ border: "1px solid #e0e0e0", borderLeft: "4px solid #e63946", borderRadius: "4px", padding: "16px" }}>
              <div style={{ fontWeight: "bold", marginBottom: "8px" }}>{item.title}</div>
              <div style={{ fontSize: "14px", color: "#555", lineHeight: 1.6 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Extended Warranty */}
      <section style={{ background: "#f5f5f5", padding: "60px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "28px", marginBottom: "16px" }}>Extended Warranty Coverage for Engine Repairs</h2>
          <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "16px" }}>
            Before you approve an engine teardown, ask who pays for disassembly and reassembly if the claim is denied. Our <Link href="/warranty-resources/endurance" style={{ textDecoration: "underline" }}>Endurance repair guide</Link> explains what to ask before the engine comes apart.
          </p>
          <p style={{ lineHeight: 1.8, color: "#444", marginBottom: "24px" }}>
            The <Link href="/warranty-resources/zurich" style={{ textDecoration: "underline" }}>Zurich repair guide</Link> shows where to look for covered parts and exclusions in your contract. If your claim is delayed or denied, see <Link href="/extended-warranty-auto-repair-crown-point-in" style={{ textDecoration: "underline" }}>how we document a disputed warranty claim</Link>.
          </p>
          <a href="tel:2192622711" style={{ background: "#c92f3b", color: "#fff", padding: "12px 28px", borderRadius: "6px", fontWeight: "bold", textDecoration: "none" }}>
            <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Verify Your Coverage — Call (219) 262-2711
          </a>
        </div>
      </section>


      <RelatedServices slug="engine-repair" />
      <ServicePageExtras slug="engine-repair" />

      <ServiceFaqHub slug="engine-repair" faqs={FAQS} />

      {/* Final CTA */}
      <section style={{ background: "#c92f3b", color: "#fff", textAlign: "center", padding: "60px 24px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>Engine Problems in Crown Point? Call Us Today.</h2>
        <p style={{ marginBottom: "8px", color: "inherit" }}>Honest diagnostics. Expert repairs. No guesswork.</p>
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
  "name": "How Engine Repair Works at R Complete Auto Care",
  "description": "Our diagnostic-first engine repair process in Crown Point, IN.",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Comprehensive Diagnostic Scan", "text": "We scan all modules for fault codes, live data, and a complete picture of what the engine management system is reporting." },
    { "@type": "HowToStep", "position": 2, "name": "Physical Inspection", "text": "We check compression, oil condition, cooling system pressure, and any visible damage before recommending anything." },
    { "@type": "HowToStep", "position": 3, "name": "Root Cause Identification", "text": "We find WHY it failed — not just what failed — before picking up a tool." },
    { "@type": "HowToStep", "position": 4, "name": "Clear Estimate & Your Approval", "text": "We call you with exactly what we found and a clear estimate. You approve everything before any work begins." },
    { "@type": "HowToStep", "position": 5, "name": "Quality Repair & Verification", "text": "We complete the repair, road test, and re-scan all modules to confirm the problem is fully resolved." }
  ]
}).replace(/</g, "\u003c") }} />
<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rcompleteautocare.com" },
    { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.rcompleteautocare.com/services" },
    { "@type": "ListItem", "position": 3, "name": "Engine Repair" }
  ]
}).replace(/</g, "\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ("{\"@context\":\"https://schema.org\",\"@type\":\"Service\",\"@id\":\"https://www.rcompleteautocare.com/services/engine-repair#service\",\"name\":\"Engine Repair\",\"serviceType\":\"Engine Repair\",\"url\":\"https://www.rcompleteautocare.com/services/engine-repair\",\"provider\":{\"@id\":\"https://www.rcompleteautocare.com/#business\"},\"areaServed\":" + JSON.stringify(AREA_SERVED_SCHEMA) + ",\"dateModified\":\"2026-12-16\"}").replace(/</g, "\u003c") }} />
    <WebPageSchema path="/services/engine-repair" name="Engine Repair in Crown Point, IN" dateModified="2026-12-19" />
  </div>
  );
}
