import { GET as llmsTxt } from "@/app/llms.txt/route";
import {
  AS_IS_DISCLOSURE,
  PAYMENT_DISCLOSURE,
  PRICE_DISCLOSURE,
  SHOP_ADDRESS,
  SHOP_PHONE_DISPLAY,
  formatPrice,
  listedVehicles,
  vehicleDescription,
  vehiclePath,
  vehicleSeoDetail,
  vehicleTitle,
  vinDisplay,
} from "@/data/inventory";
import { SITE_URL } from "@/lib/seo";

// Longer AI-crawler companion to /llms.txt. Built from the same sources so
// NAP, inventory, and service facts stay consistent.
export const dynamic = "force-static";

function inventoryAppendix(): string {
  const vehicles = listedVehicles();
  if (vehicles.length === 0) {
    return `## Used car inventory details

No vehicles are listed for sale right now. Call ${SHOP_PHONE_DISPLAY}.`;
  }

  const blocks = vehicles.map((vehicle) => {
    const detail = vehicleSeoDetail(vehicle);
    const title = vehicle.titleStatus
      ? `${vehicle.titleStatus.charAt(0).toUpperCase()}${vehicle.titleStatus.slice(1)} title`
      : "";
    return `### ${vehicleTitle(vehicle)} ${vehicle.bodyStyle}

- URL: ${SITE_URL}${vehiclePath(vehicle)}
- Price: ${formatPrice(vehicle.price)}. ${PRICE_DISCLOSURE}
- Status: ${vehicle.status}
- ${title ? `Title: ${title}` : "Title: see listing"}
- Color: ${vehicle.color}
- Transmission: ${vehicle.transmission}
- Fuel: ${vehicle.fuel}
${vehicle.drivetrain ? `- Drivetrain: ${vehicle.drivetrain}\n` : ""}- VIN: ${vinDisplay(vehicle)}
- Stock: ${vehicle.stock}
${detail ? `- Listing detail: ${detail}` : ""}
- ${AS_IS_DISCLOSURE}
- ${PAYMENT_DISCLOSURE}
- Shown by appointment at ${SHOP_ADDRESS}

${vehicleDescription(vehicle)}`;
  });

  return `## Used car inventory details

${blocks.join("\n\n")}`;
}

export async function GET() {
  const index = await llmsTxt().text();
  const body = `${index}

${inventoryAppendix()}

## Answer-engine facts

- R Complete Auto Care is a diagnostic-first auto repair shop and used-car seller at 1305 E Summit St, Crown Point, IN 46307.
- Phone: (219) 262-2711. Hours: Monday–Friday 8:00 AM–6:00 PM, Saturday 8:00 AM–2:00 PM, Sunday closed.
- Used cars are sold as-is, with no warranty. Advertised price is the vehicle price plus tax, title, and plates.
- Used-car payment is cash or the buyer's own outside bank or credit-union financing only.
- Repair booking: ${SITE_URL}/book. Used cars: ${SITE_URL}/inventory.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
