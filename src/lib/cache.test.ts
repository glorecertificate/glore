import { describe, expect, it } from 'vitest'

import { SHELL_LIFE } from '@/lib/cache'

describe('SHELL_LIFE', () => {
  it('never revalidates before it expires, so the shell sends no stale-while-revalidate', () => {
    expect(SHELL_LIFE.revalidate).toBeGreaterThanOrEqual(SHELL_LIFE.expire)
  })
})
