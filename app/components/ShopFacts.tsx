import { EXPERIENCE_CLAIM, SHOP_WARRANTY } from "@/lib/business";
import { PLACE_CID } from "@/lib/place";
import { RATING, REVIEW_COUNT } from "@/lib/rating";

// Server-rendered "at a glance" block for vehicle and city pages. Puts the
// shop's entity facts (rating, experience, certification, warranty, NAP, hours)
// next to the answer so crawlers and AI answer engines see them together.
//
// Every value comes from a single source of truth: rating from lib/rating.js,
// experience and warranty from lib/business.js, NAP and hours from CLAUDE.md.
// No new numbers are introduced here.

export default function ShopFacts({ heading = "R Complete Auto Care at a glance" }: { heading?: string }) {
  return (
    <section
      aria-label={heading}
      style={{
        background: "#f9f9f9",
        border: "1px solid #e0e0e0",
        borderLeft: "4px solid #c92f3b",
        borderRadius: "8px",
        padding: "20px 24px",
        margin: "0 0 40px",
        color: "#1a1a1a",
      }}
    >
      <h2 style={{ fontSize: "18px", margin: "0 0 12px", color: "#1a1a1a" }}>{heading}</h2>
      <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "8px", lineHeight: 1.6, fontSize: "15px" }}>
        <li>
          <strong>
            {RATING.toFixed(1)} stars
          </strong>{" "}
          on Google from {REVIEW_COUNT} reviews (
          <a
            href={`https://www.google.com/maps?cid=${PLACE_CID}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#a7212c", fontWeight: 700 }}
          >
            read them on Google
          </a>
          )
        </li>
        <li>{EXPERIENCE_CLAIM}, with ASE-certified technicians</li>
        <li>Repair warranty: {SHOP_WARRANTY}</li>
        <li>
          1305 E Summit St, Crown Point, IN 46307 ·{" "}
          <a href="tel:2192622711" style={{ color: "#1a1a1a", fontWeight: 700 }}>
            (219) 262-2711
          </a>
        </li>
        <li>Hours: Mon–Fri 8am–6pm, Sat 8am–2pm, Sun closed</li>
      </ul>
    </section>
  );
}
