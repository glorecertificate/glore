import { captureException, init } from '@sentry/nextjs'

import { sentryOptions } from '@/lib/sentry-options'

export const startSentry = () => {
  init(sentryOptions)
  return captureException
}
