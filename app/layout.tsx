import { productionBuild, publicRobots } from "@/lib/deployment";
import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { RATING, REVIEW_COUNT } from "@/lib/rating";
import SiteTracking from "@/components/SiteTracking";
import LeadTracking from "./components/LeadTracking";
import { AREA_SERVED_SCHEMA, OWNER_EMAIL } from "@/lib/business";
import { SITE_OPEN_GRAPH, SITE_TWITTER } from "@/lib/seo";

const ADS_TAG_ID = process.env.NEXT_PUBLIC_ADS_TAG_ID;
const ADS_PHONE_LABEL = process.env.NEXT_PUBLIC_ADS_PHONE_CONVERSION_LABEL;

// Phone-conversion capture, bound during HTML parse.
//
// The `tel:` conversion used to be bound only by PhoneConversionListener, in a
// useEffect — i.e. not before React hydrates. On the emergency pages the whole
// user story is "land, immediately tap the number", and a tap in that window
// was never captured at all. This script is server-rendered, so the delegated
// listener exists as soon as the parser reaches it — well before hydration,
// and before the tel: links further down the document even exist.
//
// It queues into dataLayer through the same gtag shim shape the main init uses,
// so a conversion fired here is transmitted once gtag.js arrives.
//
// `window.__rcPhoneConv.bound` is a mutual-exclusion flag shared with
// PhoneConversionListener: whichever binds first wins and the other stands
// down. A duplicated conversion corrupts Ads bidding worse than a missed one,
// so the guard is check-and-set and order-independent.
const phoneConversionBootstrap = (tagId: string, label: string) => `
(function () {
  var SEND_TO = ${JSON.stringify(`${tagId}/${label}`)};
  function isPrivate(p) {
    return p === '/login' || p === '/command-center' || p.indexOf('/command-center/') === 0;
  }
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () {
      if (isPrivate(window.location.pathname)) return;
      window.dataLayer.push(arguments);
    };
  }
  var state = window.__rcPhoneConv = window.__rcPhoneConv || { bound: false, lastHref: null, lastAt: 0 };
  if (state.bound) return;
  state.bound = true;
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var link = target.closest('a[href^="tel:"]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var now = Date.now();
    if (href === state.lastHref && now - state.lastAt < 1000) return;
    state.lastHref = href;
    state.lastAt = now;
    window.gtag('event', 'conversion', { send_to: SEND_TO });
  });
})();
`;

export const metadata: Metadata = {
  ...(!productionBuild && { robots: publicRobots }),
  metadataBase: new URL("https://www.rcompleteautocare.com"),
  // Site-wide share-card defaults (site name, locale, 1200x630 image) for any
  // page that does not set its own. No default og:title/og:url on purpose: a
  // page without its own would otherwise advertise the homepage's.
  openGraph: SITE_OPEN_GRAPH,
  twitter: SITE_TWITTER,
  title: "R Complete Auto Care | Auto Repair Crown Point, IN",
  description: "Diagnostic-first auto repair shop in Crown Point, IN. Honest estimates, expert repairs, extended warranty accepted. Serving Crown Point, St. John, Schererville, Merrillville, Cedar Lake.",
}

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["AutoRepair", "LocalBusiness"],
  "@id": "https://www.rcompleteautocare.com/#business",
  name: "R Complete Auto Care",
  url: "https://www.rcompleteautocare.com",
  telephone: "(219) 262-2711",
  email: OWNER_EMAIL,
  image: [
    "https://www.rcompleteautocare.com/images/building-exterior-1200x800.webp",
    "https://www.rcompleteautocare.com/images/repair-bay-1200x800.webp",
    "https://www.rcompleteautocare.com/logo.png",
  ],
  priceRange: "Upfront digital estimates after diagnosis",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1305 E Summit St",
    addressLocality: "Crown Point",
    addressRegion: "IN",
    postalCode: "46307",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 41.4270614, longitude: -87.3410824 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "14:00",
    },
  ],
  potentialAction: {
    "@type": "ReserveAction",
    name: "Book an appointment",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.rcompleteautocare.com/book",
      inLanguage: "en-US",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
      ],
    },
    result: { "@type": "Reservation", name: "Auto repair appointment" },
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(RATING),
    bestRating: "5",
    worstRating: "1",
    ratingCount: String(REVIEW_COUNT),
  },
  sameAs: [
    "https://www.google.com/maps/place/R+Complete+Auto+Care/@41.4270614,-87.3410824,17z",
    "https://www.yelp.com/biz/r-complete-auto-care-crown-point",
    "https://www.facebook.com/RCompleteAutoCare/",
    "https://www.bbb.org/us/in/crown-point/profile/auto-repairs/r-complete-auto-care-0352-90173711",
    "https://www.chamberofcommerce.com/business-directory/indiana/crown-point/auto-repair-shop/2034231063-r-complete-auto-care",
    "https://www.tiktok.com/@r.complete.auto.c",
    "https://www.youtube.com/channel/UCYw967Mku6eZQBC-7jaVSYA",
    "https://x.com/rcompleteac",
    "https://www.instagram.com/rcompleteautocare",
    "https://repairpal.com/auto-repair-near-me/auto-repair-in-crown-point-indiana/r-complete-auto-care",
    // Add when ready: "https://www.carfax.com/..."
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "RepairPal Certified",
      credentialCategory: "certification",
      recognizedBy: { "@type": "Organization", name: "RepairPal", url: "https://repairpal.com" },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "BBB Accredited Business",
      credentialCategory: "accreditation",
      recognizedBy: { "@type": "Organization", name: "Better Business Bureau", url: "https://www.bbb.org" },
    },
  ],
  description: "Crown Point, Indiana diagnostic-first auto repair shop. Specializing in complex diagnostics, extended warranty repairs, and issues other shops misdiagnose.",
  areaServed: AREA_SERVED_SCHEMA,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Auto Repair Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Check Engine Light Diagnostics", url: "https://www.rcompleteautocare.com/services/check-engine-light" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Engine Repair", url: "https://www.rcompleteautocare.com/services/engine-repair" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Transmission Repair", url: "https://www.rcompleteautocare.com/services/transmission-repair" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brake Repair", url: "https://www.rcompleteautocare.com/services/brake-repair" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Electrical Diagnostics", url: "https://www.rcompleteautocare.com/services/electrical-diagnostics" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Extended Warranty Repairs", url: "https://www.rcompleteautocare.com/services/extended-warranty-repair" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Oil Change & Maintenance", url: "https://www.rcompleteautocare.com/services/oil-change-maintenance" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "A/C & Heating Repair", url: "https://www.rcompleteautocare.com/services/ac-heating-repair" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Suspension & Steering Repair", url: "https://www.rcompleteautocare.com/services/suspension-steering" }},
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "No-Start Diagnostics", url: "https://www.rcompleteautocare.com/services/no-start-diagnostics" }},
    ],
  },
  knowsAbout: [
    "Auto Diagnostics",
    "Extended Warranty Repair",
    "Engine Repair",
    "Transmission Repair",
    "Brake Repair",
    "Electrical Diagnostics",
    "Suspension Repair",
  ],
};

// Speakable must hang off a WebPage (or Article) node: a free-standing
// SpeakableSpecification is not attached to anything and is ignored. This
// generic WebPage node describes whichever page the layout is rendering (the
// layout cannot know the URL, so it carries no url/@id) and points the
// speakable selectors at the H1 and the .speakable TL;DR on that page.
const WEBPAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  isPartOf: {
    "@type": "WebSite",
    "@id": "https://www.rcompleteautocare.com/#website",
    name: "R Complete Auto Care",
    url: "https://www.rcompleteautocare.com",
  },
  about: { "@id": "https://www.rcompleteautocare.com/#business" },
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["h1", ".speakable"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>
        {productionBuild && ADS_TAG_ID && ADS_PHONE_LABEL ? (
          <script
            dangerouslySetInnerHTML={{
              __html: phoneConversionBootstrap(ADS_TAG_ID, ADS_PHONE_LABEL),
            }}
          />
        ) : null}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_SCHEMA).replace(/</g, "\\u003c") }}
        />
        <Nav />
        <main>{children}</main>
        <Footer />
        {productionBuild && <SiteTracking adsTagId={ADS_TAG_ID} gaMeasurementId={GA_MEASUREMENT_ID} />}
        {productionBuild && <LeadTracking />}
      </body>
    </html>
  );
}
