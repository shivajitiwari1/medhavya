'use client'

import { useEffect } from 'react'
import { onCLS, onFCP, onLCP, onTTFB, type Metric } from 'web-vitals'

const ENDPOINT = '/api/metrics'

function send(metrics: Metric[]) {
  if (metrics.length === 0) return
  const payload = JSON.stringify({ event: 'web_vitals', metrics })
  const blob = new Blob([payload], { type: 'application/json' })
  if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    navigator.sendBeacon(ENDPOINT, blob)
    return
  }
  void fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' }, body: payload })
}

/**
 * Reports field performance vitals (FCP, LCP, CLS, TTFB) from the browser to
 * the public /api/metrics endpoint. Metrics are observational only and are
 * acknowledged without persistence.
 */
export default function WebVitals() {
  useEffect(() => {
    const report = (metric: Metric) => send([metric])

    onFCP(report)
    onLCP(report)
    onCLS(report)
    onTTFB(report)
  }, [])

  return null
}
