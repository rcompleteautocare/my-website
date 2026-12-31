// lib/booking.js
// Online booking runs on Tekmetric (Marketing → Online Booking → Share), so
// appointments land directly on the shop schedule and trigger Tekmetric's
// confirmation / reminder automations.
export const TEKMETRIC_BOOKING_SHOP_ID = '32921b17-6c8c-4960-b5c0-c743c763c7a9'
export const TEKMETRIC_BOOKING_ORIGIN = 'https://booking.tekmetric.com'
export const TEKMETRIC_BOOKING_DIRECT_URL = `${TEKMETRIC_BOOKING_ORIGIN}/?shop=${TEKMETRIC_BOOKING_SHOP_ID}`
export const BOOKING_PAGE_URL = 'https://www.rcompleteautocare.com/book'

// Build the scheduler URL the same way Tekmetric's modal.js does: keep the
// host page query string (ads/lead tracking), then force our shop id.
export function tekmetricBookingEmbedUrl({ search = '', currentUrl = '' } = {}) {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  params.set('shop', TEKMETRIC_BOOKING_SHOP_ID)
  if (currentUrl) params.set('currentUrl', currentUrl)
  return `${TEKMETRIC_BOOKING_ORIGIN}/?${params.toString()}`
}
