"use client";

import { useEffect } from "react";
import { trackLead } from "@/lib/analytics";

// GA4 lead tracking, mounted once in app/layout.tsx.
//
// Fires the GA4 recommended `generate_lead` event for:
//   - phone_click       any click on an a[href^="tel:"] link (one delegated
//                       document listener, so no page or server component has
//                       to change)
//   - calendly_booking  a `calendly.event_scheduled` postMessage from an
//                       embedded Calendly widget
// The contact form fires its own generate_lead (lead_source: contact_form)
// from its success path in app/contact/page.tsx.
//
// This is separate from the Google Ads click-to-call conversion
// (components/PhoneConversionListener.tsx + the bootstrap in app/layout.tsx),
// which must keep firing exactly once and is not touched here.
//
// No personal data is sent: only the lead source, the tel: link target (the
// shop's own number) and the page path.
const DEDUPE_WINDOW_MS = 1000;
const CALENDLY_ORIGIN = "https://calendly.com";

export default function LeadTracking() {
  useEffect(() => {
    let lastHref = null;
    let lastFiredAt = 0;

    const onClick = (event) => {
      try {
        const target = event.target;
        if (!(target instanceof Element)) return;
        // `closest` also catches clicks on icons/spans nested inside the link.
        const link = target.closest('a[href^="tel:"]');
        if (!link) return;

        // De-dupe rapid double-clicks on the same number within 1s.
        const href = link.getAttribute("href") || "";
        const now = Date.now();
        if (href === lastHref && now - lastFiredAt < DEDUPE_WINDOW_MS) return;
        lastHref = href;
        lastFiredAt = now;

        trackLead("phone_click", { link_url: href });
      } catch {
        // Tracking must never break the call action.
      }
    };

    const onMessage = (event) => {
      try {
        if (event.origin !== CALENDLY_ORIGIN) return;
        if (event.data?.event !== "calendly.event_scheduled") return;
        // event.data.payload holds invitee/event URIs; none of it is forwarded.
        trackLead("calendly_booking");
      } catch {
        // Ignore malformed messages.
      }
    };

    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
