import WebPageSchema from "@/app/components/WebPageSchema";
import { publicRobots } from "@/lib/deployment";
import { LOGO_IMAGE } from "@/lib/seo";
import type { Metadata } from "next";
import { SERVICE_AREAS } from "@/lib/business";

// Built from SERVICE_AREAS so the town list always matches the ten-town service area.
const nearby = SERVICE_AREAS.filter((town) => town !== "Crown Point");
const towns = `${nearby.slice(0, -1).join(", ")}, and ${nearby[nearby.length - 1]}`;
const description = `Contact R Complete Auto Care in Crown Point, IN. Also serving ${towns}.`;

export const metadata: Metadata = {
  title: "Contact Crown Point Auto Repair | R Complete Auto Care",
  description,
  alternates: {
    canonical: "https://www.rcompleteautocare.com/contact",
  },
  openGraph: {
    title: "Contact Crown Point Auto Repair | R Complete Auto Care",
    description,
    url: "https://www.rcompleteautocare.com/contact",
    siteName: "R Complete Auto Care",
    locale: "en_US",
    type: "website",
    images: [LOGO_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Crown Point Auto Repair | R Complete Auto Care",
    description,
    images: ["/logo.png"],
  },
  robots: publicRobots,
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WebPageSchema path="/contact" name="Contact R Complete Auto Care in Crown Point, IN" headingOnly />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rcompleteautocare.com/" },
              { "@type": "ListItem", position: 2, name: "Contact", item: "https://www.rcompleteautocare.com/contact" },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}