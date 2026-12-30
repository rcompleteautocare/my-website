import Link from "next/link";

const LINKS = [
  { href: "/inspection-checklist", label: "See our inspection checklist" },
  { href: "/services/diagnostics", label: "Auto diagnostics" },
  { href: "/services/transmission-repair", label: "Transmission repair" },
  { href: "/services", label: "All repair services" },
];

export default function InventoryShopLinks() {
  return (
    <section style={{ padding: "0 24px 48px", maxWidth: "960px", margin: "0 auto" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "12px" }}>Repaired and inspected in our shop</h2>
      <p style={{ lineHeight: 1.7, marginBottom: "16px" }}>
        R Complete Auto Care is a diagnostic-first repair shop. Used cars we sell are inspected here, and the same technicians handle repair work for customers who already own their vehicles.
      </p>
      <ul style={{ lineHeight: 2, paddingLeft: 22, margin: 0 }}>
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} style={{ color: "#c92f3b", fontWeight: 700 }}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
