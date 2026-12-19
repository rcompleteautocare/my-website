import { SITE_NAME, SITE_URL } from "@/lib/seo";

type WebPageSchemaProps = {
  path: string;
  name: string;
  dateModified?: string;
  subtype?: "AboutPage";
  headingOnly?: boolean;
};

// Render once per public route. The root layout owns the business entity,
// while the page knows its canonical path, title and available selectors.
export default function WebPageSchema({
  path,
  name,
  dateModified,
  subtype,
  headingOnly = false,
}: WebPageSchemaProps) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": subtype ? ["WebPage", subtype] : "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url,
    name,
    dateModified,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    about: { "@id": `${SITE_URL}/#business` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: headingOnly ? ["h1"] : ["h1", ".speakable"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
