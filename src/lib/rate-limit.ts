import 'server-only'

import { headers } from 'next/headers'
import { connection } from 'next/server'

import { lt, sql } from 'drizzle-orm'

import { db } from '@/db/client'
import { rateLimits } from '@/db/schema/rate-limits'

export const checkRateLimit = async (key: string, max: number, windowMs: number, cost = 1) => {
  await connection()
  const now = Date.now()
  const expired = sql`${rateLimits.lastRequest} <= ${now - windowMs}`

  const [entry] = await db
    .insert(rateLimits)
    .values({ id: crypto.randomUUID(), key: `app:${key}`, count: cost, lastRequest: now })
    .onConflictDoUpdate({
      target: rateLimits.key,
      set: {
        count: sql`case when ${expired} then ${cost} else ${rateLimits.count} + ${cost} end`,
        lastRequest: sql`case when ${expired} then ${now} else ${rateLimits.lastRequest} end`,
      },
    })
    .returning({ count: rateLimits.count })

  const count = entry?.count ?? cost
  return { limited: count > max, remaining: Math.max(max - count, 0) }
}

export const clientAddress = async () => {
  const list = await headers()
  const trusted = list.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || list.get('x-real-ip')
  if (trusted) return trusted
  if (process.env.NODE_ENV === 'production') return 'unknown'
  return list.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

export const isRateLimited = async (key: string, max: number, windowMs: number) =>
  (await checkRateLimit(key, max, windowMs)).limited

export const pruneRateLimits = async (maxAgeMs: number) => {
  const deleted = await db
    .delete(rateLimits)
    .where(lt(rateLimits.lastRequest, Date.now() - maxAgeMs))
    .returning({ id: rateLimits.id })
  return deleted.length
}
