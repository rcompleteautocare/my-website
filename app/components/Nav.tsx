"use client";
import { Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RATING, REVIEW_COUNT } from "@/lib/rating";
import BookButton from "@/components/BookButton";
import { SAME_DAY_COPY } from "@/lib/business";

const services = [
  { name: "Inspection Checklist", href: "/inspection-checklist" },
  { name: "Diagnostics", href: "/services/diagnostics" },
  { name: "Check Engine Light", href: "/services/check-engine-light" },
  { name: "Electrical Diagnostics", href: "/services/electrical-diagnostics" },
  { name: "No-Start Diagnostics", href: "/services/no-start-diagnostics" },
  { name: "Engine Repair", href: "/services/engine-repair" },
  { name: "Transmission Repair", href: "/services/transmission-repair" },
  { name: "Brake Repair", href: "/services/brake-repair" },
  { name: "Suspension & Steering", href: "/services/suspension-steering" },
  { name: "Oil Change & Maintenance", href: "/services/oil-change-maintenance" },
  { name: "A/C & Heating Repair", href: "/services/ac-heating-repair" },
  { name: "Extended Warranty Repairs", href: "/services/extended-warranty-repair" },
  { name: "All Makes & Models", href: "/all-makes-repair-crown-point-in" },
];

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";
  const bookingPage = pathname === "/book";

  useEffect(() => {
    if (!servicesOpen) return;
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      // Dismiss hover too, without moving focus from an unrelated control.
      const activeMenu = document.activeElement?.closest("#desktop-services-menu, #mobile-services-menu");
      if (activeMenu) {
        event.preventDefault();
        document.querySelector<HTMLButtonElement>('button[aria-controls="' + activeMenu.id + '"]')?.focus();
      }
      setServicesOpen(false);
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [servicesOpen]);

  return (
    <>
      {/* Kept first in the fragment: these media queries must be parsed before
          the header markup below, otherwise mobile first paint renders the full
          desktop nav and then collapses it to the hamburger. */}
      <style>{`
        @media (max-width: 1180px) {
          .header-hours { display: none !important; }
        }
        @media (max-width: 1000px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
          .header-hours { display: none !important; }
          /* Phones: keep the header short so page content starts on the first
             screen. The call action lives in the sticky bottom bar. */
          .site-header { padding: 6px 16px !important; }
          .site-logo { width: 104px !important; height: 45px !important; }
          .trust-bar { gap: 14px !important; padding: 6px 12px !important; font-size: 12px !important; }
          .trust-bar-extra { display: none !important; }
          .top-phone-link { min-height: 44px !important; min-width: 44px !important; padding: 10px 12px !important; }
          .utility-bar { padding: 0 8px !important; }
          .utility-bar.booking-compact,
          .trust-bar.booking-compact { display: none !important; }
        }
        @media (min-width: 1001px) {
          .mobile-menu { display: none !important; }
        }
      `}</style>
      {/* Top utility bar */}
      <div className={`utility-bar${bookingPage ? " booking-compact" : ""}`} style={{ background: "#1a1a1a", color: "#fff", textAlign: "center", padding: "4px 8px", fontSize: "13px", display: "flex", justifyContent: "center", alignItems: "center", flexWrap: "wrap", gap: "4px 8px" }}>
        <span>Mon–Fri 8am–6pm &nbsp;|&nbsp; Sat 8am–2pm</span>
        <a className="top-phone-link" href="tel:2192622711" style={{ color: "#f1626f", fontWeight: "bold", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: 44, minWidth: 44, padding: "8px 10px", textDecoration: "none" }}>(219) 262-2711</a>
      </div>

      {/* Main header */}
      <header className="site-header" style={{ background: "rgba(255,255,255,.97)", borderBottom: "2px solid #e63946", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 5px 20px rgba(0,0,0,.07)", backdropFilter: "blur(12px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <Image src="/logo.png" alt="R Complete Auto Care" width={150} height={65} sizes="150px" quality={75} preload className="site-logo" style={{ objectFit: "contain", filter: "brightness(0)" }} />
          </Link>
          <div className="header-hours" style={{ paddingLeft: "18px", borderLeft: "1px solid #ddd", color: "#555", fontSize: "12px", lineHeight: 1.5 }}>
            <strong style={{ display: "block", color: "#1a1a1a" }}>Open Mon–Fri 8–6</strong>
            Saturday 8–2 · Sunday closed
          </div>
        </div>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "16px", alignItems: "center", fontSize: "15px" }} className="desktop-nav">
          <Link href="/" style={{ textDecoration: "none", color: "#1a1a1a", fontWeight: "500", whiteSpace: "nowrap" }}>Home</Link>
          <div ref={servicesMenuRef} style={{ position: "relative" }}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={(event) => {
              if (!servicesMenuRef.current?.contains(event.relatedTarget as Node)) {
                setServicesOpen(false);
              }
            }}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-menu"
              onClick={() => setServicesOpen(true)}
              style={{ cursor: "pointer", color: "#1a1a1a", fontWeight: "500", border: 0, padding: "8px 0", background: "transparent", font: "inherit", whiteSpace: "nowrap" }}
            >
              Services <span aria-hidden="true">{servicesOpen ? "▴" : "▾"}</span>
            </button>
            {/* Always render the dropdown in the DOM (toggle visibility via CSS, not
                conditional mounting) so the service links are present in the server-
                rendered HTML and crawlable by search engines. */}
            <div id="desktop-services-menu" style={{ display: servicesOpen ? "block" : "none", position: "absolute", top: "100%", left: 0, background: "#fff", border: "1px solid #e0e0e0", borderTop: "3px solid #e63946", minWidth: "240px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", zIndex: 200 }}>
              {services.map(s => (
                <Link key={s.href} href={s.href} style={{ display: "block", padding: "10px 20px", color: "#1a1a1a", textDecoration: "none", fontSize: "14px", borderBottom: "1px solid #f0f0f0" }}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/about" style={{ textDecoration: "none", color: "#1a1a1a", fontWeight: "500", whiteSpace: "nowrap" }}>About</Link>
          <Link href="/inventory" style={{ textDecoration: "none", color: "#1a1a1a", fontWeight: "500", whiteSpace: "nowrap" }}>Used Cars for Sale</Link>
          <Link href="/contact" style={{ textDecoration: "none", color: "#1a1a1a", fontWeight: "500", whiteSpace: "nowrap" }}>Contact</Link>
          <a href="tel:2192622711" style={{ color: "#1a1a1a", textDecoration: "none", fontWeight: "bold", fontSize: "14px", whiteSpace: "nowrap" }}>(219) 262-2711</a>
          <BookButton style={{ background: "#c92f3b", color: "#fff", padding: "12px 16px", borderRadius: "6px", border: "none", fontWeight: "bold", fontSize: "14px", cursor: "pointer", whiteSpace: "nowrap" }}>Schedule Service Online</BookButton>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "none" }}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <div style={{ width: "24px", height: "2px", background: "#1a1a1a", marginBottom: "5px", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(7px)" : "none" }} />
          <div style={{ width: "24px", height: "2px", background: "#1a1a1a", marginBottom: "5px", opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
          <div style={{ width: "24px", height: "2px", background: "#1a1a1a", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-7px)" : "none" }} />
        </button>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-navigation" style={{ background: "#fff", borderBottom: "2px solid #e63946", zIndex: 99, position: "relative", maxHeight: "calc(100vh - 140px)", overflowY: "auto", paddingBottom: "96px" }} className="mobile-menu">
          <div style={{ padding: "8px 0" }}>
            <Link href="/" onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "14px 20px", color: "#1a1a1a", textDecoration: "none", fontWeight: "500", borderBottom: "1px solid #f0f0f0" }}>Home</Link>
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                aria-controls="mobile-services-menu"
                style={{ width: "100%", textAlign: "left", padding: "14px 20px", background: "none", border: "none", borderBottom: "1px solid #f0f0f0", color: "#1a1a1a", fontWeight: "500", fontSize: "15px", cursor: "pointer", display: "flex", justifyContent: "space-between" }}
              >
                Services <span>{servicesOpen ? "▴" : "▾"}</span>
              </button>
              {servicesOpen && (
                <div id="mobile-services-menu" style={{ background: "#f9f9f9" }}>
                  {services.map(s => (
                    <Link key={s.href} href={s.href} onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "12px 32px", color: "#1a1a1a", textDecoration: "none", fontSize: "14px", borderBottom: "1px solid #eee" }}>
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/about" onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "14px 20px", color: "#1a1a1a", textDecoration: "none", fontWeight: "500", borderBottom: "1px solid #f0f0f0" }}>About</Link>
            <Link href="/inventory" onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "14px 20px", color: "#1a1a1a", textDecoration: "none", fontWeight: "500", borderBottom: "1px solid #f0f0f0" }}>Used Cars for Sale</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)} style={{ display: "block", padding: "14px 20px", color: "#1a1a1a", textDecoration: "none", fontWeight: "500", borderBottom: "1px solid #f0f0f0" }}>Contact</Link>
            <div style={{ padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <BookButton style={{ width: "100%", background: "#1a1a1a", color: "#fff", padding: "14px", borderRadius: "6px", border: "none", fontWeight: "bold", textAlign: "center", fontSize: "16px", cursor: "pointer" }}>
                📅 Book Your Appointment
              </BookButton>
              <a href="tel:2192622711" style={{ display: "block", background: "#c92f3b", color: "#fff", padding: "14px", borderRadius: "6px", textDecoration: "none", fontWeight: "bold", textAlign: "center", fontSize: "16px" }}>
                <Phone aria-hidden="true" size={18} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> Call (219) 262-2711
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Trust Bar */}
      <div className={`trust-bar${bookingPage ? " booking-compact" : ""}`} style={{
        background: "#c92f3b",
        color: "#fff",
        textAlign: "center",
        padding: "8px 16px",
        fontSize: "13px",
        fontWeight: "500",
        display: "flex",
        justifyContent: "center",
        gap: "24px",
        flexWrap: "wrap"
      }}>
        <span>⭐ {RATING} stars from {REVIEW_COUNT} Google reviews</span>
        <span>✓ Extended Warranty Accepted</span>
        <span className="trust-bar-extra">✓ {SAME_DAY_COPY}</span>
        <span className="trust-bar-extra"><Phone aria-hidden="true" size={16} style={{ display: "inline-block", verticalAlign: "text-bottom" }} /> <a href="tel:2192622711" style={{ color: "#fff", textDecoration: "none" }}>(219) 262-2711</a></span>
      </div>
    </>
  );
}
