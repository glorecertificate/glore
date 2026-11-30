import { type ErrorEvent } from '@sentry/nextjs'

const QUERY_PARAMS = /\nparams: [\s\S]*$/u

const TOKEN_PATHS = /\/(invite|join|reset-password)\/[^/?#\s]+/gu

const redact = (text?: string) => text?.replace(QUERY_PARAMS, '').replace(TOKEN_PATHS, '/$1/[token]')

const scrubEvent = (event: ErrorEvent) => ({
  ...event,
  breadcrumbs: event.breadcrumbs?.map(({ data: _data, ...breadcrumb }) => ({
    ...breadcrumb,
    message: redact(breadcrumb.message),
  })),
  exception: event.exception && {
    ...event.exception,
    values: event.exception.values?.map(value => ({ ...value, value: redact(value.value) })),
  },
  message: redact(event.message),
  transaction: redact(event.transaction),
  request: event.request && { method: event.request.method, url: redact(event.request.url?.split('?')[0]) },
})

export const sentryOptions = {
  beforeSend: scrubEvent,
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ?? 'development',
  sendDefaultPii: false,
}
