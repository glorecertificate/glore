import { captureRequestError, init } from '@sentry/nextjs'

import { sentryOptions } from '@/lib/sentry-options'

export const register = () => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return
  init(sentryOptions)
}

export const onRequestError = captureRequestError
