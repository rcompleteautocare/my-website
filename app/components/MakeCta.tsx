import { CalendarDays, Phone } from "lucide-react";
import BookButton from "@/components/BookButton";
import styles from "../honda.module.css";

export default function MakeCta({ make, compact = false }: { make: string; compact?: boolean }) {
  return (
    <div className={compact ? styles.ctaCompact : styles.ctaPanel}>
      {!compact && <h2>Complete diagnostics. Complete repairs.</h2>}
      <p>Tell us what your {make} is doing, and we&rsquo;ll start with the right inspection.</p>
      <div className={styles.ctaActions}>
        <BookButton className={styles.primaryCta}>
          <CalendarDays aria-hidden="true" size={19} /> Schedule {make} Service
        </BookButton>
        <a className={styles.secondaryCta} href="tel:2192622711">
          <Phone aria-hidden="true" size={19} /> Call (219) 262-2711
        </a>
      </div>
      <p>1305 E Summit St, Crown Point, IN 46307 · Mon–Fri 8am–6pm · Sat 8am–2pm · Sun closed</p>
    </div>
  );
}
