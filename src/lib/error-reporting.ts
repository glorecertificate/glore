let client: ReturnType<typeof loadClient> | undefined

const loadClient = async () => {
  try {
    const { startSentry } = await import('@/lib/sentry-client')
    return startSentry()
  } catch {
    client = undefined
    return undefined
  }
}

export const startErrorReporting = () => {
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) return undefined
  client ??= loadClient()
  return client
}

export const reportClientError = async (error: unknown) => {
  const capture = await startErrorReporting()
  capture?.(error)
}
