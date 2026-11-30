import { type ErrorEvent } from '@sentry/nextjs'

const QUERY_PARAMS = /\nparams: [\s\S]*$/u

const redact = (text?: string) => text?.replace(QUERY_PARAMS, '')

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
  request: event.request && {
    ...event.request,
    headers: undefined,
    query_string: undefined,
    url: event.request.url?.split('?')[0],
  },
})

export const sentryOptions = {
  beforeSend: scrubEvent,
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: process.env.NEXT_PUBLIC_SENTRY_ENVIRONMENT ?? 'development',
}
