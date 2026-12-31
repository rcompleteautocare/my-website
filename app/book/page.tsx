import WebPageSchema from "@/app/components/WebPageSchema";
import { productionBuild } from "@/lib/deployment";
import type { Metadata } from 'next'
import TekmetricBooking from './TekmetricBooking'
import styles from '../scheduling.module.css'
import { SERVICE_TYPES } from '@/lib/business'
import { SITE_OPEN_GRAPH } from '@/lib/seo'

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
  </div>
}
