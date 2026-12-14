import { productionBuild } from "@/lib/deployment";
// `window.gtag` is declared ambiently in global.d.ts (installed by the base
// Google tag). We call the standard gtag `event` command through it.
type EventParams = Record<string, string | number | boolean>

export function trackEvent(name: string, params: EventParams = {}) {
  if (productionBuild && typeof window !== 'undefined') window.gtag?.('event', name, params)
}

export type LeadSource = 'phone_click' | 'calendly_booking' | 'contact_form'

// GA4 recommended `generate_lead` event. Every lead source goes through here so
// the params stay consistent: lead_source + page_path, plus any extra
// non-personal params. Never pass a visitor's name, phone, email or message.
// Guarded and wrapped so a missing or broken gtag can never throw into the UI.
export function trackLead(leadSource: LeadSource, params: EventParams = {}) {
  try {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return
    window.gtag('event', 'generate_lead', {
      lead_source: leadSource,
      ...params,
      page_path: window.location.pathname,
    })
  } catch {
    // Tracking is best-effort.
  }
}
