"use client";

import { usePathname } from "next/navigation";
import { CalendarDays, MessageSquare, Phone } from "lucide-react";
import BookButton from "@/components/BookButton";
import styles from "./StickyMobileCta.module.css";

// Rendered once in the root layout so every public page has the call and
// booking actions in reach on a phone. Hidden where it would be redundant or
// out of place: the booking page itself, the sign-in page and the Command Center.
const HIDDEN_PREFIXES = ["/book", "/login", "/command-center"];

export default function StickyMobileCta() {
  const pathname = usePathname() || "/";
  if (HIDDEN_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) return null;

  const inventory = pathname === "/inventory" || pathname.startsWith("/inventory/");
  if (inventory) {
    const testDriveHref = pathname === "/inventory" ? "/inventory#finder" : `${pathname}#inquire`;
    return (
      <aside className={`${styles.bar} ${styles.inventoryBar}`} aria-label="Used car contact options">
        <a href="tel:2192622711" aria-label="Call R Complete Auto Care about a used car">
          <Phone aria-hidden="true" size={19} />
          Call
        </a>
        <a href="sms:2192622711" aria-label="Text R Complete Auto Care about a used car">
          <MessageSquare aria-hidden="true" size={19} />
          Text
        </a>
        <a href={testDriveHref} className={styles.bookButton}>
          Test drive
        </a>
      </aside>
    );
  }

  return (
    <aside className={styles.bar} aria-label="Quick contact options">
      <a href="tel:2192622711" aria-label="Call Now — R Complete Auto Care">
        <Phone aria-hidden="true" size={19} />
        Call Now
      </a>
      <BookButton className={styles.bookButton}>
        <CalendarDays aria-hidden="true" size={19} />
        Schedule Online
      </BookButton>
    </aside>
  );
}
