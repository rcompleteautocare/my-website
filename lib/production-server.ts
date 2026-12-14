import { productionBuild } from "./deployment";

// Recheck the server target before any provider, database or payload work.
// A missing system variable or a custom environment fails closed.
export function liveServer() {
  return productionBuild && process.env.VERCEL_ENV === "production"
    && (process.env.VERCEL_TARGET_ENV ?? "production") === "production";
}

export function skipPreview() {
  return Response.json({ skipped: true, reason: "non_production" }, {
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
