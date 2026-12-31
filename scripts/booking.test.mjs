// Guard for lib/booking.js — run with `npm test` (node --test).
import test from "node:test";
import assert from "node:assert/strict";
import {
  BOOKING_PAGE_URL,
  TEKMETRIC_BOOKING_DIRECT_URL,
  TEKMETRIC_BOOKING_ORIGIN,
  TEKMETRIC_BOOKING_SHOP_ID,
  tekmetricBookingEmbedUrl,
} from "../lib/booking.js";

test("Tekmetric booking constants stay aligned", () => {
  assert.equal(TEKMETRIC_BOOKING_SHOP_ID, "32921b17-6c8c-4960-b5c0-c743c763c7a9");
  assert.equal(TEKMETRIC_BOOKING_ORIGIN, "https://booking.tekmetric.com");
  assert.equal(
    TEKMETRIC_BOOKING_DIRECT_URL,
    "https://booking.tekmetric.com/?shop=32921b17-6c8c-4960-b5c0-c743c763c7a9",
  );
  assert.equal(BOOKING_PAGE_URL, "https://www.rcompleteautocare.com/book");
});

test("embed URL keeps host query params and forces the shop id", () => {
  const url = new URL(tekmetricBookingEmbedUrl({
    search: "?utm_source=google&shop=other-shop",
    currentUrl: "https://www.rcompleteautocare.com/book?utm_source=google",
  }));
  assert.equal(url.origin, TEKMETRIC_BOOKING_ORIGIN);
  assert.equal(url.searchParams.get("shop"), TEKMETRIC_BOOKING_SHOP_ID);
  assert.equal(url.searchParams.get("utm_source"), "google");
  assert.equal(
    url.searchParams.get("currentUrl"),
    "https://www.rcompleteautocare.com/book?utm_source=google",
  );
});
