import { captureException, init, setTag, setUser } from '@sentry/nextjs'

import { sentryOptions } from '@/lib/sentry-options'

export const startSentry = () => {
  init(sentryOptions)
  return captureException
}

export const setSentryUser = (id: string | null, impersonating: boolean) => {
  setUser(id ? { id } : null)
  setTag('impersonating', id && impersonating ? true : undefined)
}
