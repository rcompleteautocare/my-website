'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import {
  TEKMETRIC_BOOKING_DIRECT_URL,
  TEKMETRIC_BOOKING_ORIGIN,
  tekmetricBookingEmbedUrl,
} from '@/lib/booking'
import { trackEvent } from '@/lib/analytics'
import styles from '../scheduling.module.css'

const SCHEDULER_TITLE = 'Online appointment scheduler'
const LOAD_TIMEOUT_MS = 10000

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
  const [failed, setFailed] = useState(false)
  const [closed, setClosed] = useState(false)
  const [frameKey, setFrameKey] = useState(0)
  const loadTracked = useRef(false)
  const startTracked = useRef(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const fallbackButtonRef = useRef<HTMLButtonElement>(null)

  const trackLoad = useCallback(() => {
    if (loadTracked.current) return
    loadTracked.current = true
    trackEvent('booking_scheduler_load', { provider: 'tekmetric' })
  }, [])

  const trackStart = useCallback(() => {
    if (startTracked.current) return
    startTracked.current = true
    trackEvent('booking_start', { provider: 'tekmetric' })
  }, [])

  const resetFrame = useCallback(() => {
    setClosed(false)
    setLoaded(false)
    setFailed(false)
    setFrameKey((key) => key + 1)
    loadTracked.current = false
    startTracked.current = false
  }, [])

  const openScheduler = useCallback(() => {
    resetFrame()
  }, [resetFrame])

  const reloadScheduler = useCallback(() => {
    const confirmed = window.confirm(
      'Reload the scheduler? This clears any services or details you already entered.',
    )
    if (!confirmed) return
    resetFrame()
  }, [resetFrame])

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

  // Cross-origin iframes do not bubble clicks. The first time focus moves into
  // the scheduler is the earliest reliable signal that the visitor started.
  useEffect(() => {
    const onBlur = () => {
      window.setTimeout(() => {
        if (iframeRef.current && document.activeElement === iframeRef.current) {
          trackStart()
        }
      }, 0)
    }
    window.addEventListener('blur', onBlur)
    return () => window.removeEventListener('blur', onBlur)
  }, [trackStart])

  const showFrame = Boolean(embedUrl) && !closed

  useEffect(() => {
    if (!showFrame || loaded) return
    const timer = window.setTimeout(() => setFailed(true), LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(timer)
  }, [showFrame, loaded, frameKey])

  return (
    <div>
      <div className={styles.schedulerShell} data-closed={closed ? 'true' : 'false'}>
        {showFrame ? (
          <iframe
            ref={iframeRef}
            key={frameKey}
            title={SCHEDULER_TITLE}
            src={embedUrl ?? TEKMETRIC_BOOKING_DIRECT_URL}
            allow="geolocation"
            onLoad={() => {
              setLoaded(true)
              setFailed(false)
              trackLoad()
            }}
            className={styles.schedulerFrame}
          />
        ) : null}
        {!closed && !loaded ? (
          <p className={styles.schedulerStatus}>
            {failed
              ? 'The scheduler did not load. Reload it below, open it in a new tab, or call the shop.'
              : 'Loading the online scheduler…'}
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
      <div className={styles.schedulerHelp}>
        {closed ? (
          <button
            ref={fallbackButtonRef}
            type="button"
            onClick={openScheduler}
            className={styles.schedulerPrimary}
          >
            Book Appointment Online
          </button>
        ) : failed ? (
          <button
            ref={fallbackButtonRef}
            type="button"
            onClick={reloadScheduler}
            className={styles.schedulerReload}
          >
            Reload scheduler
          </button>
        ) : null}
        <p>
          Need help booking?{' '}
          <a href={TEKMETRIC_BOOKING_DIRECT_URL} target="_blank" rel="noopener noreferrer">
            Open the scheduler full screen
          </a>
          {' '}or{' '}
          <a href="tel:2192622711">Call (219) 262-2711</a>
        </p>
        <noscript>
          <p>
            JavaScript is required for the on-page scheduler.{' '}
            <a href={TEKMETRIC_BOOKING_DIRECT_URL}>Open the booking scheduler</a>
            {' '}or call <a href="tel:2192622711">(219) 262-2711</a>.
          </p>
        </noscript>
      </div>
    </div>
  )
}
