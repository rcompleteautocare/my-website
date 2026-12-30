"use client";

import { useEffect } from "react";
import { trackEvent, trackLead } from "@/lib/analytics";

// GA4 lead tracking, mounted once in app/layout.tsx (production builds only).
//
// Repair pages: fires generate_lead (lead_source: phone_click) for tel: clicks.
// Inventory pages: fires distinct car_call / car_text events instead, so used-car
// leads stay separate from repair leads. Google Ads conversion IDs are unchanged.
//
// The contact form fires its own generate_lead (lead_source: contact_form)
// from its success path in app/contact/page.tsx.
// Car inquiry and finder forms fire car_inquiry / car_finder from
// app/components/InventoryLeadForm.tsx.
const DEDUPE_WINDOW_MS = 1000;

function isInventoryPath(pathname) {
  return pathname === "/inventory" || pathname.startsWith("/inventory/");
}

export default function LeadTracking() {
  useEffect(() => {
    let lastHref = null;
    let lastFiredAt = 0;

    const onClick = (event) => {
      try {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const link = target.closest('a[href^="tel:"], a[href^="sms:"]');
        if (!link) return;

        const href = link.getAttribute("href") || "";
        const now = Date.now();
        if (href === lastHref && now - lastFiredAt < DEDUPE_WINDOW_MS) return;
        lastHref = href;
        lastFiredAt = now;

        const path = window.location.pathname;
        if (isInventoryPath(path)) {
          trackEvent(href.startsWith("sms:") ? "car_text" : "car_call", {
            link_url: href,
            page_path: path,
          });
          return;
        }

        if (href.startsWith("tel:")) {
          trackLead("phone_click", { link_url: href });
        }
      } catch {
        // Tracking must never break the call action.
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
