import { type ErrorEvent } from '@sentry/nextjs'
import { describe, expect, it } from 'vitest'

import { sentryOptions } from '@/lib/sentry-options'

const LEAKED = 'Failed query: select * from sessions where token = $1\nparams: tok_secret'

const scrub = (event: Partial<ErrorEvent>) => sentryOptions.beforeSend({ type: undefined, ...event })

describe('sentryOptions.beforeSend', () => {
  it('cuts Drizzle params from messages, exceptions, and breadcrumbs', () => {
    const event = scrub({
      breadcrumbs: [{ data: { arguments: [LEAKED] }, message: LEAKED }],
      exception: {
        values: [
          { type: 'Error', value: 'wrapper' },
          { type: 'DrizzleQueryError', value: LEAKED },
        ],
      },
      message: LEAKED,
    })
    expect(JSON.stringify(event)).not.toContain('tok_secret')
    expect(event.exception?.values?.[1]?.value).toBe('Failed query: select * from sessions where token = $1')
    expect(event.breadcrumbs?.[0]).not.toHaveProperty('data')
  })

  it('keeps only the request method and the path without its query', () => {
    const event = scrub({
      request: {
        cookies: { session: 'tok_secret' },
        data: { password: 'pw_secret' },
        headers: { referer: 'https://glorecertificate.xyz/?token=tok_secret' },
        method: 'POST',
        query_string: 'token=tok_secret',
        url: 'https://glorecertificate.xyz/settings?token=tok_secret',
      },
    })
    expect(event.request).toEqual({ method: 'POST', url: 'https://glorecertificate.xyz/settings' })
  })

  it('masks the tokens of invite, join, and reset-password paths', () => {
    const event = scrub({
      exception: { values: [{ type: 'Error', value: 'failed at /join/inv_secret' }] },
      request: { method: 'GET', url: 'https://glorecertificate.xyz/api/auth/reset-password/rst_secret?callbackURL=/x' },
      transaction: 'GET /invite/inv_secret',
    })
    expect(JSON.stringify(event)).not.toMatch(/inv_secret|rst_secret/u)
    expect(event.request?.url).toBe('https://glorecertificate.xyz/api/auth/reset-password/[token]')
    expect(event.transaction).toBe('GET /invite/[token]')
  })

  it('masks emails and the key values of database constraint errors', () => {
    const event = scrub({
      exception: {
        values: [{ type: 'Error', value: 'Key (email)=(ada@example.org) already exists for ada.l+x@mail.co.uk' }],
      },
      message: 'Invite failed for ada@example.org',
    })
    expect(JSON.stringify(event)).not.toMatch(/ada@example\.org|ada\.l\+x@mail\.co\.uk/u)
    expect(event.exception?.values?.[0]?.value).toBe('Key (email)=([value]) already exists for [email]')
    expect(event.message).toBe('Invite failed for [email]')
  })
})
