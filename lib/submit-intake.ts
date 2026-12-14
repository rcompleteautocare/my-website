import { productionBuild } from "@/lib/deployment";

// A lost response does not prove that the provider lost the request.
export async function submitIntake(url: string, body: FormData | string) {
  if (!productionBuild) return "rejected";
  try {
    const headers = new Headers({ Accept: "application/json" });
    if (typeof body === "string") headers.set("Content-Type", "application/json");
    const response = await fetch(url, { method: "POST", headers, body, redirect: "error" });
    if ([400, 413, 422, 429].includes(response.status)) return "rejected";
    const mediaType = response.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (response.status !== 200 || mediaType !== "application/json") return "unknown";
    const receipt = await response.json();
    if (!receipt || typeof receipt !== "object" || Array.isArray(receipt)) return "unknown";
    // Formspree's SDK identifies success by a string "next" after checking errors
    // and pending actions. Use it as evidence only, never as a redirect target.
    if (typeof receipt.next !== "string" || !receipt.next.trim() ||
        "error" in receipt || "errors" in receipt || "resubmitKey" in receipt || "stripe" in receipt ||
        ("status" in receipt && receipt.status !== "success") ||
        ("ok" in receipt && receipt.ok !== true) || ("success" in receipt && receipt.success !== true)) {
      return "unknown";
    }
    return "accepted";
  } catch {
    return "unknown";
  }
}
