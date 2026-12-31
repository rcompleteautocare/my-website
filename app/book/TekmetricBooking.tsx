'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  TEKMETRIC_BOOKING_DIRECT_URL,
  TEKMETRIC_BOOKING_ORIGIN,
  tekmetricBookingEmbedUrl,
} from '@/lib/booking'
import { trackEvent } from '@/lib/analytics'

const SCHEDULER_TITLE = 'Online appointment scheduler'
const FRAME_HEIGHT = 'min(860px, calc(100svh - 24px))'

function subscribeToLocation() {
  return () => {}
}

function clientEmbedUrl() {
  return tekmetricBookingEmbedUrl({
    search: window.location.search,
    currentUrl: window.location.href,
  })
}

// Embed Tekmetric's scheduler inline so /book opens on the first booking step
// with no extra tap. The official modal loader hid the iframe until onload and
// proved flaky on small viewports; a reserved-height iframe is visible as soon
// as it paints and cannot trap the customer in a reopen loop.
export default function TekmetricBooking() {
  const embedUrl = useSyncExternalStore(subscribeToLocation, clientEmbedUrl, () => null)
  const [loaded, setLoaded] = useState(false)
  const [closed, setClosed] = useState(false)
  const [frameKey, setFrameKey] = useState(0)
  const startTracked = useRef(false)
  const fallbackButtonRef = useRef<HTMLButtonElement>(null)

  const trackStart = useCallback(() => {
    if (startTracked.current) return
    startTracked.current = true
    trackEvent('booking_start', { provider: 'tekmetric' })
  }, [])

  const openScheduler = useCallback(() => {
    setClosed(false)
    setLoaded(false)
    setFrameKey((key) => key + 1)
    startTracked.current = false
    trackStart()
  }, [trackStart])

  useEffect(() => {
    const receive = (event: MessageEvent) => {
      if (event.origin !== TEKMETRIC_BOOKING_ORIGIN) return
      const name = typeof event.data === 'string' ? event.data : event.data?.name
      if (name === 'bookingTool:success') {
        trackEvent('booking_complete', { provider: 'tekmetric' })
      }
      if (event.data === 'bookingTool:closeModal') {
        setClosed(true)
        fallbackButtonRef.current?.focus({ preventScroll: true })
      }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [])

  const showFrame = Boolean(embedUrl) && !closed

  return (
    <div>
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 420,
          margin: '0 auto',
          height: closed ? 'auto' : FRAME_HEIGHT,
          minHeight: closed ? 0 : FRAME_HEIGHT,
          background: '#f0f4ff',
        }}
      >
        {showFrame ? (
          <iframe
            key={frameKey}
            title={SCHEDULER_TITLE}
            src={embedUrl ?? TEKMETRIC_BOOKING_DIRECT_URL}
            allow="geolocation"
            onLoad={() => {
              setLoaded(true)
              trackStart()
            }}
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              border: 0,
              background: '#fff',
            }}
          />
        ) : null}
        {!closed && !loaded ? (
          <p
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              margin: 0,
              color: '#444',
              pointerEvents: 'none',
            }}
          >
            Loading the online scheduler…
          </p>
        ) : null}
        {closed ? (
          <div style={{ padding: 'clamp(28px,6vw,56px) 20px', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.6rem', color: '#1a1a1a' }}>Pick your service and time</h2>
            <p style={{ margin: '0 auto 24px', maxWidth: 520, color: '#444' }}>
              The scheduler is closed. Open it again below, or call the shop and we’ll book the appointment with you.
            </p>
          </div>
        ) : null}
      </div>
      <div style={{ padding: '20px clamp(16px, 4vw, 24px) 28px', textAlign: 'center' }}>
        {closed ? (
          <button
            ref={fallbackButtonRef}
            type="button"
            onClick={openScheduler}
            style={{
              border: 0,
              borderRadius: 10,
              padding: '18px clamp(5px, 75px - 2.1875rem, 40px)',
              maxWidth: '100%',
              overflowWrap: 'anywhere',
              background: '#c92f3b',
              color: '#fff',
              font: 'inherit',
              fontSize: '1.15rem',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Book Appointment Online
          </button>
        ) : (
          <button
            ref={fallbackButtonRef}
            type="button"
            onClick={openScheduler}
            style={{
              border: '1px solid #c92f3b',
              borderRadius: 10,
              padding: '12px 20px',
              background: '#fff',
              color: '#c92f3b',
              font: 'inherit',
              fontWeight: 800,
              cursor: 'pointer',
            }}
          >
            Reload scheduler
          </button>
        )}
        <p style={{ margin: '18px 0 0', fontSize: '.9rem', color: '#666' }}>
          Scheduler not opening?{' '}
          <a href={TEKMETRIC_BOOKING_DIRECT_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#c1121f', fontWeight: 700 }}>
            Open the scheduler
          </a>
          {' '}or{' '}
          <a href="tel:2192622711" style={{ color: '#c1121f', fontWeight: 700 }}>Call (219) 262-2711</a>
        </p>
        <noscript>
          <p style={{ margin: '18px 0 0' }}>
            JavaScript is required for the on-page scheduler.{' '}
            <a href={TEKMETRIC_BOOKING_DIRECT_URL}>Open the booking scheduler</a>
            {' '}or call <a href="tel:2192622711">(219) 262-2711</a>.
          </p>
        </noscript>
      </div>
    </div>
  )
}
