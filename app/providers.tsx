'use client'

import { useEffect } from 'react'
import posthog from 'posthog-js'

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    posthog.init('phc_tz2K8SeDi72QKQumGmaAAydSbDJjETmnjRS3EWQKDscj', {
      api_host: '/ingest', // 👈 proxy
      capture_pageview: true,
      capture_pageleave: true,
    })
  }, [])

  return <>{children}</>
}