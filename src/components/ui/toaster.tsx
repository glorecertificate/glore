'use client'

import { useEffect, useState } from 'react'

import { failToaster, onToasterRequest, toasterRequested } from '@/components/ui/toast'
import { type ToasterView } from '@/components/ui/toaster-view'
import { reportClientError } from '@/lib/error-reporting'
import { whenIdle } from '@/lib/prefetch'

const IDLE_TIMEOUT_MS = 1000

export const Toaster = (props: React.ComponentProps<typeof ToasterView>) => {
  const [View, setView] = useState<typeof ToasterView | null>(null)

  useEffect(() => {
    let loading = false
    const arm = async () => {
      if (loading) return
      loading = true
      try {
        const { ToasterView: loaded } = await import('@/components/ui/toaster-view')
        setView(() => loaded)
      } catch (error) {
        loading = false
        void reportClientError(error)
        failToaster()
      }
    }
    if (toasterRequested()) void arm()
    const stop = onToasterRequest(() => void arm())
    const cancel = whenIdle(() => void arm(), IDLE_TIMEOUT_MS)
    return () => {
      stop()
      cancel()
    }
  }, [])

  return View ? <View {...props} /> : null
}
