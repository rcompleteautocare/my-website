import WebPageSchema from "@/app/components/WebPageSchema";
import { publicRobots } from "@/lib/deployment";
import { socialMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { guidesForMake } from "@/lib/repair-guides";
import { CheckCircle2, CircleAlert, Clock3, Gauge, ShieldCheck, Wrench } from "lucide-react";
import MakeCta from "./MakeCta";
import ShopFacts from "./ShopFacts";
import { withDiagnosticAnchors } from "@/lib/diagnostic-info";
import { getMakePage, MAKE_BASE_URL, MAKE_DIRECTORY, type MakePageData } from "@/lib/make-pages";
import { makeServicePagesForHub } from "@/lib/make-service-pages";
import { MODEL_PAGES } from "@/lib/model-pages";
import styles from "../honda.module.css";
import { SERVICE_AREAS } from "@/lib/business";

const AREA_SERVED = SERVICE_AREAS;

export function makeMetadata(page: MakePageData): Metadata {
  const url = `${MAKE_BASE_URL}/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    robots: publicRobots,
    ...socialMetadata({ title: page.title, description: page.description, path: `/${page.slug}` }),
  };
}

const schema = (page: MakePageData) => {
  const url = `${MAKE_BASE_URL}/${page.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: MAKE_BASE_URL },
        { "@type": "ListItem", position: 2, name: `${page.make} Repair`, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.heading,
      serviceType: `${page.make} repair`,
      url,
      provider: { "@id": `${MAKE_BASE_URL}/#business` },
      areaServed: AREA_SERVED.map((name) => ({ "@type": "City", name, containedIn: { "@type": "State", name: "Indiana" } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
    },
  ];
};

export default function MakePage({ slug }: { slug: string }) {
  const base = getMakePage(slug);
  const page = withDiagnosticAnchors(base, base.make);
  const schemas = schema(page);
  const otherMakes = MAKE_DIRECTORY.filter((entry) => entry.href !== `/${page.slug}`);
  const models = MODEL_PAGES.filter((entry) => entry.makeSlug === page.slug);
  const servicePages = makeServicePagesForHub(page.slug);

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li aria-current="page">{page.make} Repair</li>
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
          <p className={styles.kicker}>Start with the exact vehicle</p>
          <h2>Diagnostic-first {page.make} service in Crown Point</h2>
          <p>{page.intro}</p>
        </section>

        <section className={styles.textSection}>
          <p className={styles.kicker}>What we commonly diagnose</p>
          <h2>Common {page.make} problems we test for</h2>
          {page.problems.map((problem) => (
            <div key={problem.name} style={{ marginBottom: "26px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "20px" }}>{problem.name}</h3>
              <p>{problem.detail}</p>
            </div>
          ))}
        </section>

        <div className={styles.twoColumn}>
          <section className={styles.listCard}>
            <CircleAlert aria-hidden="true" />
            <h2>Warning signs not to ignore</h2>
            <ul>{page.warningSigns.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className={styles.listCard}>
            <Gauge aria-hidden="true" />
            <h2>How we diagnose your {page.make}</h2>
            <p style={{ color: "#555", lineHeight: 1.7 }}>{page.diagnostic}</p>
          </section>
        </div>

        <section className={styles.servicesSection}>
          <Wrench aria-hidden="true" />
          <div>
            <p className={styles.kicker}>Complete vehicle service</p>
            <h2>{page.make} services and repairs</h2>
            <ul className={styles.checkGrid}>{page.services.map((service) => <li key={service}><CheckCircle2 aria-hidden="true" size={18} />{service}</li>)}</ul>
          </div>
        </section>

        <MakeCta make={page.make} />

        <section className={styles.textSection}>
          <p className={styles.kicker}>Maintenance guidance</p>
          <h2>Use the schedule for your exact {page.make}</h2>
          <p>{page.maintenance}</p>
          <p>Bring any available maintenance records. They help us distinguish what is due from what has already been completed and avoid unnecessary repetition.</p>
        </section>

        <div className={styles.threeColumn}>
          <section><ShieldCheck aria-hidden="true" /><h2>Can I keep driving?</h2><p>{page.driving}</p></section>
          <section><Clock3 aria-hidden="true" /><h2>How long can repairs take?</h2><p>{page.timing}</p></section>
          <section><Gauge aria-hidden="true" /><h2>What affects repair cost?</h2><p>{page.cost}</p></section>
        </div>

        <section className={styles.textSection}>
          <p className={styles.kicker}>Claims assistance</p>
          <h2>{page.make} extended warranty support</h2>
          <p>{page.warranty}</p>
          {(page.make === "Kia" || page.make === "Hyundai") && (
            <p>
              <a className={styles.textLink} href="https://www.nhtsa.gov/recalls">Check your {page.make} for open safety recalls by VIN</a>
            </p>
          )}
          <Link className={styles.textLink} href="/services/extended-warranty-repair">Learn about extended warranty repair support</Link>
        </section>

        <div className={styles.photoBand}>
          <figure><Image src="/images/repair-bay-1200x800.webp" alt="Service bays with vehicle lifts at R Complete Auto Care in Crown Point, IN" fill sizes="(max-width: 760px) 100vw, 50vw" quality={70} loading="lazy" /></figure>
          <figure><Image src="/images/building-exterior-1200x800.webp" alt="Exterior of R Complete Auto Care auto repair shop in Crown Point, Indiana" fill sizes="(max-width: 760px) 100vw, 50vw" quality={70} loading="lazy" /></figure>
        </div>

        <section className={styles.whySection}>
          <div><p className={styles.kicker}>Local, diagnostic-first care</p><h2>Why choose R Complete Auto Care?</h2></div>
          <div className={styles.whyGrid}>
            <p><strong>Clear testing.</strong> We investigate the cause before asking you to approve a {page.make} repair.</p>
            <p><strong>Complete service.</strong> Engine, transmission, electrical, brake, suspension, A/C, and maintenance needs can be handled in one place.</p>
            <p><strong>Local communication.</strong> You receive findings, priorities, and an estimate before authorized work begins.</p>
          </div>
        </section>

        <section className={styles.relatedSection} aria-labelledby="related-heading">
          <h2 id="related-heading">Related repair information</h2>
          <div>
            {page.relatedServices.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            <Link href="/auto-repair-crown-point-in">Auto repair in Crown Point</Link>
            {servicePages.map((entry) => <Link key={entry.slug} href={`/${entry.slug}`}>{entry.make} {entry.service.toLowerCase()}</Link>)}
            {page.relatedSymptoms.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
          {models.length > 0 && (
            <>
              <p className={styles.kicker} style={{ marginTop: "8px" }}>Popular {page.make} models we service</p>
              <div>
                {models.map((model) => <Link key={model.slug} href={`/${model.slug}`}>{model.shortName} repair</Link>)}
              </div>
            </>
          )}
          <p className={styles.kicker} style={{ marginTop: "8px" }}>Other makes we service</p>
          <div>
            {otherMakes.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </div>
          {guidesForMake(page.make).length > 0 && (
            <>
              <p className={styles.kicker} style={{ marginTop: "8px" }}>{page.make} repair guides</p>
              <div>
                {guidesForMake(page.make).map((guide) => <Link key={guide.href} href={guide.href}>{guide.title}</Link>)}
              </div>
            </>
          )}
        </section>

        <section className={styles.faqSection}>
          <p className={styles.kicker}>{page.make} service questions</p>
          <h2>Frequently asked questions</h2>
          <div className={styles.faqList}>{page.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>

        <MakeCta make={page.make} />
      </div>
      <WebPageSchema path={`/${page.slug}`} name={page.heading} />
      {schemas.map((entry, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry).replace(/</g, "\\u003c") }} />)}
    </article>
  );
}
