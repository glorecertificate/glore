'use server'

import 'server-only'

import { type Route } from 'next'
import { updateTag } from 'next/cache'
import { headers } from 'next/headers'
import { redirect, unstable_rethrow } from 'next/navigation'
import { after, connection } from 'next/server'
import { cache } from 'react'

import { captureException, setTag, setUser } from '@sentry/nextjs'
import { APIError } from 'better-auth/api'
import { hashPassword } from 'better-auth/crypto'
import { and, eq, ne, or } from 'drizzle-orm'

import { impersonationLocked } from '@/actions/admin/impersonation-state'
import { db } from '@/db/client'
import { sessions, users } from '@/db/schema'
import { auth } from '@/lib/auth'
import { CacheTag, userTag } from '@/lib/cache'
import { APP_ROOT, AUTH_ROOT } from '@/lib/constants'
import { applyUserLocale, clearUserCookies } from '@/lib/cookie-store'
import { sendMail } from '@/lib/email'
import { safeNextPath } from '@/lib/next-path'
import { checkRateLimit, clientAddress, isRateLimited } from '@/lib/rate-limit'

const AUTH_RATE_LIMIT_WINDOW = 15 * 60 * 1000
const PASSWORD_CHANGE_RATE_LIMIT_WINDOW = 60 * 60 * 1000

const PASSWORD_ERRORS = {
  INVALID_PASSWORD: { code: 'INVALID_PASSWORD', message: 'Invalid current password' },
  INVALID_TOKEN: { code: 'INVALID_TOKEN', message: 'Invalid or expired link' },
  PASSWORD_TOO_WEAK: { code: 'INVALID_INPUT', message: 'Password does not meet the requirements' },
  PASSWORD_TOO_LONG: { code: 'INVALID_INPUT', message: 'Password does not meet the requirements' },
  PASSWORD_TOO_SHORT: { code: 'INVALID_INPUT', message: 'Password does not meet the requirements' },
} as const

const passwordError = (error: unknown) => {
  const code = error instanceof APIError ? String(error.body?.code ?? '') : ''
  return code in PASSWORD_ERRORS
    ? PASSWORD_ERRORS[code as keyof typeof PASSWORD_ERRORS]
    : { code: 'AUTH_ERROR', message: 'Failed to update password' }
}

export const getAuthUser = cache(async () => {
  try {
    await connection()
    const session = await auth.api.getSession({
      headers: await headers(),
      query: { disableCookieCache: true, disableRefresh: true },
    })
    if (!session) return null
    setUser({ id: session.user.id })
    if (session.session.impersonatedBy) setTag('impersonating', true)
    return session.user
  } catch (e) {
    unstable_rethrow(e)
    console.error('[auth] session lookup failed', e)
    captureException(e)
    return null
  }
})

const findLoginEmail = async (username: string) => {
  const identifier = username.trim().toLowerCase()
  if (!identifier || identifier.length > 254) return null
  const user = await db.query.users.findFirst({
    columns: { email: true },
    where: or(eq(users.email, identifier), eq(users.username, identifier)),
  })
  return user?.email ?? null
}

const IDENTIFIER_BUDGET = 5

const normalizeIdentifier = (identifier: string) => identifier.trim().toLowerCase().slice(0, 254)

const authBuckets = (scope: string, address: string, key: string, max: number) => [
  { key: `${scope}:pair:${address}:${key}`, max },
  { key: `${scope}:id:${key}`, max: max * IDENTIFIER_BUDGET },
]

const isAuthLimited = async (scope: string, address: string, key: string, max: number) => {
  const checks = await Promise.all(
    authBuckets(scope, address, key, max).map(bucket =>
      checkRateLimit(bucket.key, bucket.max, AUTH_RATE_LIMIT_WINDOW, 0)
    )
  )
  return checks.some(({ limited }) => limited)
}

const recordAuthAttempt = async (scope: string, address: string, key: string, max: number) => {
  const checks = await Promise.all(
    authBuckets(scope, address, key, max).map(bucket => checkRateLimit(bucket.key, bucket.max, AUTH_RATE_LIMIT_WINDOW))
  )
  return checks.some(({ limited }) => limited)
}

const signIn = async (email: string, password: string) => {
  try {
    const result = await auth.api.signInEmail({ body: { email, password }, headers: await headers() })
    return result?.user ?? null
  } catch {
    return null
  }
}

export const login = async ({
  next,
  password,
  username,
}: {
  next?: string | null
  password: string
  username: string
}) => {
  const address = await clientAddress()
  if (await isRateLimited(`login:ip:${address}`, 40, AUTH_RATE_LIMIT_WINDOW)) {
    return { error: { code: 'RATE_LIMITED', message: 'Too many attempts' } }
  }

  const email = await findLoginEmail(username)
  const key = email ?? normalizeIdentifier(username)
  if (await isAuthLimited('login', address, key, 10)) {
    return { error: { code: 'RATE_LIMITED', message: 'Too many attempts' } }
  }

  if (!email) {
    await hashPassword(password)
    await recordAuthAttempt('login', address, key, 10)
    return { error: { code: 'AUTH_ERROR', message: 'Login failed' } }
  }

  const user = await signIn(email, password)
  if (!user) {
    await recordAuthAttempt('login', address, key, 10)
    return { error: { code: 'AUTH_ERROR', message: 'Login failed' } }
  }

  await applyUserLocale(user.locale)
  redirect((safeNextPath(next) ?? APP_ROOT) as Route)
}

export const logout = async ({ loggedOut = false }: { loggedOut?: boolean } = {}) => {
  const user = await getAuthUser()
  await auth.api.signOut({ headers: await headers() })
  await clearUserCookies()
  updateTag(user ? userTag(user.id) : CacheTag.User)
  if (loggedOut) redirect(`${AUTH_ROOT}?loggedOut=true`)
}

export const refreshAuthSession = async () => {
  await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  })
}

export const resetPassword = async (username: string) => {
  const address = await clientAddress()
  if (await isRateLimited(`reset:ip:${address}`, 12, AUTH_RATE_LIMIT_WINDOW)) {
    return { data: null, error: { code: 'RATE_LIMITED', message: 'Too many attempts' } }
  }

  const email = await findLoginEmail(username)
  const key = email ?? normalizeIdentifier(username)
  if (await recordAuthAttempt('reset', address, key, 3)) {
    return { data: null, error: { code: 'RATE_LIMITED', message: 'Too many attempts' } }
  }

  if (!email) return { data: {}, error: null }

  after(async () => {
    try {
      await auth.api.requestPasswordReset({ body: { email, redirectTo: `${process.env.APP_URL}${AUTH_ROOT}` } })
    } catch (error) {
      console.error('[auth] failed to request a password reset', error instanceof Error ? error.message : error)
    }
  })
  return { data: {}, error: null }
}

export const updatePassword = async (token: string, password: string) => {
  try {
    await auth.api.resetPassword({
      body: {
        newPassword: password,
        token,
      },
    })
    return { data: {}, error: null }
  } catch (e) {
    return { data: null, error: passwordError(e) }
  }
}

const endOtherSessions = async (userId: string, currentId: string) => {
  try {
    await auth.api.revokeOtherSessions({ headers: await headers() })
  } catch (e) {
    console.error(
      '[auth] revokeOtherSessions failed, deleting the sessions directly',
      e instanceof Error ? e.message : e
    )
    await db.delete(sessions).where(and(eq(sessions.userId, userId), ne(sessions.id, currentId)))
  }
}

export const changePassword = async (currentPassword: string, newPassword: string) => {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('User not found')

  const locked = await impersonationLocked()
  if (locked) return { error: locked }

  if (await isRateLimited(`change-password:${session.user.id}`, 10, PASSWORD_CHANGE_RATE_LIMIT_WINDOW)) {
    return { error: { code: 'RATE_LIMITED', message: 'Too many attempts' } }
  }

  try {
    await auth.api.changePassword({
      body: { currentPassword, newPassword, revokeOtherSessions: false },
      headers: await headers(),
    })
  } catch (e) {
    return { error: passwordError(e) }
  }

  await endOtherSessions(session.user.id, session.session.id)

  await sendMail({
    to: session.user.email,
    template: { name: 'account/password-changed', props: { userName: session.user.name || undefined } },
  })

  return { data: session.user }
}
