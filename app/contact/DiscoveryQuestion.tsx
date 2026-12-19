"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { productionBuild } from "@/lib/deployment";

const options = [
  ["search", "Search or maps"],
  ["ai_assistant", "AI assistant"],
  ["referral", "Friend or family"],
  ["returning", "Returning customer"],
  ["other", "Other"],
] as const;

// This is a separate, optional interaction after a successful request. Never
// include it in the contact payload or count it as a new lead or conversion.
export default function DiscoveryQuestion() {
  const [answered, setAnswered] = useState(false);
  const sent = useRef(false);
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!productionBuild || !measurementId) return null;
  if (answered) return <p role="status" style={{ marginTop: 20 }}>Thanks for letting us know.</p>;

  function choose(source: (typeof options)[number][0]) {
    if (sent.current || !measurementId) return;
    sent.current = true;
    setAnswered(true);
    try {
      trackEvent(`discovery_${source}`, {
        send_to: measurementId,
        page_location: window.location.origin + "/contact",
        page_referrer: "",
      });
    } catch {
      // The service request has already been accepted.
    }
  }

  return (
    <fieldset style={{ border: 0, margin: "24px 0 0", minWidth: 0, padding: 0 }}>
      <legend style={{ fontSize: 17, fontWeight: 700, padding: 0 }}>How did you find us? (Optional)</legend>
      <p style={{ color: "#555", fontSize: 14, margin: "6px 0 14px" }}>
        Choose one to share your answer with our analytics. Your request is already in.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {options.map(([source, label]) => (
          <button key={source} type="button" onClick={() => choose(source)}
            style={{ background: "#fff", color: "#1a1a1a", border: "1px solid #777", borderRadius: 6,
              minHeight: 44, padding: "8px 14px", cursor: "pointer", fontWeight: 600 }}>
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
