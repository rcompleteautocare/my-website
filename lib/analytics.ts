import { productionBuild } from "@/lib/deployment";
import { aiReferral } from "@/lib/ai-referral";
import { isUntrackablePath } from "@/lib/junk-paths";

// `window.gtag` is declared ambiently in global.d.ts (installed by the base
// Google tag). We call the standard gtag `event` command through it.
type EventParams = Record<string, string | number | boolean>

// Keep only the provider and signal in memory for this document, including
// Next.js client navigations. A new document can still be joined in GA4 by session.
let landing: ReturnType<typeof aiReferral> | undefined
let expiresAt = 0

export function trackAiLanding(measurementId: string) {
  if (!productionBuild || typeof window === 'undefined' || landing !== undefined) return
  const { pathname, search, origin } = window.location
  landing = null
  if (isUntrackablePath(pathname) || ['/login', '/command-center', '/api', '/thank-you', '/vehicle-information']
    .some(path => pathname === path || pathname.startsWith(path + '/'))) return
  try {
    // A canonical match excludes error pages, arbitrary paths, and off-site URLs.
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
    if (canonical !== origin + pathname) return
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigation && navigation.type !== 'navigate') return
    if (typeof window.gtag !== 'function') return
    landing = aiReferral(search, document.referrer)
    if (!landing) return
    expiresAt = Date.now() + 30 * 60_000
    // Fixed provider-specific names make source counts visible without GA4
    // custom dimensions. Route just this new event to the analytics property.
    window.gtag('event', `ai_referral_${landing.ai_source}`, {
      ...landing,
      send_to: measurementId,
      page_location: canonical,
      page_referrer: '',
    })
  } catch {
    // Measurement must never block navigation.
  }
}

function referralParams() {
  return landing && Date.now() < expiresAt ? landing : {}
}

export function trackEvent(name: string, params: EventParams = {}) {
  if (!productionBuild || typeof window === 'undefined') return
  const booking = ['book_appointment_click', 'booking_scheduler_load', 'booking_start', 'booking_complete'].includes(name)
  window.gtag?.('event', name, booking ? { ...params, ...referralParams() } : params)
}

export type LeadSource = 'phone_click' | 'contact_form'

// GA4 recommended `generate_lead` event. Every lead source goes through here so
// the params stay consistent: lead_source + page_path, plus any extra
// non-personal params. Never pass a visitor's name, phone, email or message.
// Guarded and wrapped so a missing or broken gtag can never throw into the UI.
export function trackLead(leadSource: LeadSource, params: EventParams = {}) {
  try {
    if (!productionBuild || typeof window === 'undefined' || typeof window.gtag !== 'function') return
    window.gtag('event', 'generate_lead', {
      ...referralParams(),
      lead_source: leadSource,
      ...params,
      page_path: window.location.pathname,
    })
  } catch {
    // Tracking is best-effort.
  }
}
