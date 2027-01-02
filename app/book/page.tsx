import WebPageSchema from "@/app/components/WebPageSchema";
import { productionBuild } from "@/lib/deployment";
import type { Metadata } from 'next'
import TekmetricBooking from './TekmetricBooking'
import styles from '../scheduling.module.css'
import { SERVICE_TYPES } from '@/lib/business'
import { SITE_OPEN_GRAPH } from '@/lib/seo'
import FaqAccordion from '@/app/components/FaqAccordion'
import FaqSchema from '@/app/components/FaqSchema'

const BOOK_FAQS = [
  {
    q: 'How do I book auto repair in Crown Point?',
    a: 'Use the scheduler on this page, or call (219) 262-2711. The shop is at 1305 E Summit St, Crown Point, IN 46307.',
  },
  {
    q: 'What are the shop hours?',
    a: 'Monday–Friday 8am–6pm, Saturday 8am–2pm, Sunday closed.',
  },
  {
    q: 'Do I need a phone for online booking?',
    a: 'Yes. Have your phone ready for a text verification code when you pick a service and time.',
  },
]

export const metadata: Metadata = {
  title: 'Book Auto Repair in Crown Point, IN | R Complete Auto Care',
  description: 'Book auto repair service online with R Complete Auto Care in Crown Point, Indiana.',
  alternates: { canonical: 'https://www.rcompleteautocare.com/book' },
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: 'Book Auto Repair in Crown Point, IN | R Complete Auto Care',
    description: 'Book auto repair service online with R Complete Auto Care in Crown Point, Indiana.',
    url: 'https://www.rcompleteautocare.com/book',
    images: [
      {
        url: 'https://www.rcompleteautocare.com/og.png',
        width: 1200,
        height: 630,
        alt: 'R Complete Auto Care',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book Auto Repair in Crown Point, IN | R Complete Auto Care',
    description: 'Book auto repair service online with R Complete Auto Care in Crown Point, Indiana.',
    images: ['https://www.rcompleteautocare.com/og.png'],
  },
}

// Bookable service names come from lib/business.js (shared with the Contact form).

export default function BookPage() {
  return <div className={`${styles.page} ${styles.bookPage}`}>
    <WebPageSchema path="/book" name="Book Your Appointment" headingOnly />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.rcompleteautocare.com/" },
            { "@type": "ListItem", position: 2, name: "Book", item: "https://www.rcompleteautocare.com/book" },
          ],
        }).replace(/</g, "\\u003c"),
      }}
    />
    {/* The Tekmetric scheduler is embedded on this route only, so the
        preconnect belongs here rather than the root layout. */}
    {productionBuild && <link rel="preconnect" href="https://booking.tekmetric.com" />}
    <section className={styles.intro}>
      <span className={styles.eyebrow}>Schedule service online</span>
      <h1>Book Your Appointment</h1>
      <p>Pick a service and time. Have your phone ready for a text verification code.</p>
    </section>
    <section className={styles.bookingCard} aria-label="Online appointment scheduler">{productionBuild ? <TekmetricBooking /> : (
      <button type="button" disabled>Preview only — online booking disabled</button>
    )}</section>
    <div className={styles.hours} style={{ justifyContent: 'center', margin: '0 auto 28px' }}><strong>Shop hours</strong><span>Mon–Fri 8am–6pm</span><span>Sat 8am–2pm</span><span>Sunday closed</span></div>
    <section className={styles.serviceList} aria-label="Available appointment types">
      <h2>Services you can schedule</h2><div>{SERVICE_TYPES.map(item => <span key={item}>{item}</span>)}</div>
    </section>
    <aside className={styles.help}>Prefer to speak with us? <a href="tel:2192622711">Call (219) 262-2711</a></aside>
    <section aria-label="Booking questions" style={{ maxWidth: 800, margin: "32px auto 0", padding: "0 8px" }}>
      <h2 style={{ fontSize: "1.5rem", margin: "0 0 20px" }}>Booking questions</h2>
      <FaqAccordion faqs={BOOK_FAQS} />
    </section>
    <FaqSchema faqs={BOOK_FAQS} />
  </div>
}
