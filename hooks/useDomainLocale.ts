'use client'
import { useState, useEffect } from 'react'

type Locale = 'IN' | 'GLOBAL'

export function useDomainLocale(): Locale {
  const [locale, setLocale] = useState<Locale>('IN')

  useEffect(() => {
    const hostname = window.location.hostname
    // in.medhavya.com → Indian pricing (₹)
    // medhavya.com (without "in." subdomain) → Global pricing ($)
    if (hostname === 'medhavya.com' || hostname === 'www.medhavya.com') {
      setLocale('GLOBAL')
    } else {
      setLocale('IN')
    }
  }, [])

  return locale
}
