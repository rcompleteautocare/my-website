import {
  formatPrice,
  listedVehicles,
  vehiclePath,
  vehicleTitle,
} from "@/data/inventory";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function GET() {
  const items = listedVehicles()
    .map((vehicle) => {
      const url = `${SITE_URL}${vehiclePath(vehicle)}`;
      const title = `${vehicleTitle(vehicle)} ${vehicle.bodyStyle}`;
      const description = `${formatPrice(vehicle.price)}. ${vehicle.mileageNote}.`;
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <description>${escapeXml(description)}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Used cars for sale at R Complete Auto Care</title>
    <link>${SITE_URL}/inventory</link>
    <description>Used cars currently listed by R Complete Auto Care in Crown Point, IN.</description>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
