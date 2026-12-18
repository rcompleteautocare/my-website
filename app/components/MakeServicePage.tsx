import { publicRobots } from "@/lib/deployment";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, CircleAlert, Clock3, Gauge, ShieldCheck, Wrench } from "lucide-react";
import MakeCta from "./MakeCta";
import ShopFacts from "./ShopFacts";
import { withDiagnosticAnchors } from "@/lib/diagnostic-info";
import { getMakePage } from "@/lib/make-pages";
import { getMakeServicePage, MAKE_SERVICE_BASE_URL, makeServicePagesForHub, type MakeServicePageData } from "@/lib/make-service-pages";
import { getModelPage } from "@/lib/model-pages";
import { SERVICE_AREAS } from "@/lib/business";
import styles from "../honda.module.css";

export function makeServiceMetadata(page: MakeServicePageData): Metadata {
  const url = `${MAKE_SERVICE_BASE_URL}/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    robots: publicRobots,
    openGraph: { title: page.title, description: page.description, url, siteName: "R Complete Auto Care", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: ["/og.png"] },
  };
}

const schema = (page: MakeServicePageData) => {
  const url = `${MAKE_SERVICE_BASE_URL}/${page.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: MAKE_SERVICE_BASE_URL },
        { "@type": "ListItem", position: 2, name: `${page.make} Repair`, item: `${MAKE_SERVICE_BASE_URL}/${page.hubSlug}` },
        { "@type": "ListItem", position: 3, name: `${page.make} ${page.service}`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.heading,
      serviceType: `${page.make} ${page.service.toLowerCase()}`,
      url,
      provider: { "@id": `${MAKE_SERVICE_BASE_URL}/#business` },
      areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name, containedIn: { "@type": "State", name: "Indiana" } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
  ];
};

export default function MakeServicePage({ slug }: { slug: string }) {
  const base = getMakeServicePage(slug);
  const page = withDiagnosticAnchors(base, base.make);
  const hub = getMakePage(page.hubSlug);
  const schemas = schema(page);
  const models = page.modelSlugs.map((modelSlug) => getModelPage(modelSlug));
  const siblings = makeServicePagesForHub(page.hubSlug).filter((entry) => entry.slug !== page.slug);

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href={`/${hub.slug}`}>{page.make} Repair</Link></li>
              <li aria-current="page">{page.service}</li>
            </ol>
          </nav>
          <p className={styles.eyebrow}>{page.eyebrow}</p>
          <h1>{page.heading}</h1>
          <p className={`${styles.lead} speakable`}>{page.tldr}</p>
          <MakeCta make={page.make} compact />
        </div>
      </header>

      <div className={styles.content}>
        <ShopFacts />

        <section className={styles.textSection}>
          <p className={styles.kicker}>Start with the symptom</p>
          <h2>{page.make} {page.service.toLowerCase()} starts with a diagnosis</h2>
          <p>{page.intro}</p>
        </section>

        <section className={styles.textSection}>
          <p className={styles.kicker}>What you may notice</p>
          <h2>Symptoms and what we test</h2>
          {page.symptoms.map((item) => (
            <div key={item.symptom} style={{ marginBottom: "26px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>{item.symptom}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </section>

        <section className={styles.textSection}>
          <p className={styles.kicker}>Know the configuration</p>
          <h2>{page.make} systems we identify first</h2>
          {page.configurations.map((item) => (
            <div key={item.name} style={{ marginBottom: "26px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>{item.name}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </section>

        <div className={styles.twoColumn}>
          <section className={styles.listCard}>
            <Gauge aria-hidden="true" />
            <h2>How we diagnose it</h2>
            <p style={{ color: "#555", lineHeight: 1.7 }}>{page.diagnostic}</p>
          </section>
          <section className={styles.listCard}>
            <Wrench aria-hidden="true" />
            <h2>What we repair</h2>
            <ul>{page.services.map((service) => <li key={service}><CheckCircle2 aria-hidden="true" size={16} /> {service}</li>)}</ul>
          </section>
        </div>

        <MakeCta make={page.make} />

        <div className={styles.threeColumn}>
          <section><CircleAlert aria-hidden="true" /><h2>Can I keep driving?</h2><p>{page.driving}</p></section>
          <section><Clock3 aria-hidden="true" /><h2>How long can repairs take?</h2><p>{page.timing}</p></section>
          <section><Gauge aria-hidden="true" /><h2>What affects repair cost?</h2><p>{page.cost}</p></section>
        </div>

        <section className={styles.textSection}>
          <p className={styles.kicker}>Claims assistance</p>
          <h2>Extended warranty support</h2>
          <p><ShieldCheck aria-hidden="true" size={18} style={{ verticalAlign: "text-bottom" }} /> {page.warranty}</p>
          <Link className={styles.textLink} href="/services/extended-warranty-repair">Learn about extended warranty repair support</Link>
        </section>

        <section className={styles.relatedSection} aria-labelledby="related-heading">
          <h2 id="related-heading">Related repair information</h2>
          <div>
            <Link href={`/${hub.slug}`}>{page.make} repair in Crown Point</Link>
            {siblings.map((entry) => <Link key={entry.slug} href={`/${entry.slug}`}>{entry.make} {entry.service.toLowerCase()}</Link>)}
            {page.relatedServices.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            {page.relatedSymptoms.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/auto-repair-crown-point-in">Auto repair in Crown Point</Link>
          </div>
          {models.length > 0 && (
            <>
              <p className={styles.kicker} style={{ marginTop: "8px" }}>{page.make} models we service</p>
              <div>
                {models.map((model) => <Link key={model.slug} href={`/${model.slug}`}>{model.shortName} repair</Link>)}
              </div>
            </>
          )}
        </section>

        <section className={styles.faqSection}>
          <p className={styles.kicker}>{page.make} {page.service.toLowerCase()} questions</p>
          <h2>Frequently asked questions</h2>
          <div className={styles.faqList}>{page.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>

        <MakeCta make={page.make} />
      </div>
      {schemas.map((entry, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, "\\u003c") }} />)}
    </article>
  );
}
