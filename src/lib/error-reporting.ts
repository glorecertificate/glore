let client: ReturnType<typeof loadClient> | undefined
let pendingUser: { id: string | null; impersonating: boolean } | undefined

const loadClient = async () => {
  try {
    const { setSentryUser, startSentry } = await import('@/lib/sentry-client')
    const capture = startSentry()
    if (pendingUser) setSentryUser(pendingUser.id, pendingUser.impersonating)
    return capture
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

export const reportClientUser = async (id: string | null, impersonating = false) => {
  pendingUser = { id, impersonating }
  if (!client) return
  if (!(await client)) return
  const { setSentryUser } = await import('@/lib/sentry-client')
  setSentryUser(id, impersonating)
}
