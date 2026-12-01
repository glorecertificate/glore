import { afterEach, describe, expect, it, vi } from 'vitest'

import { leavesPage, navigationProgress } from '@/lib/navigation-progress'

const current = { href: 'https://glore.localhost/courses?sort=name' }

describe('leavesPage', () => {
  it('is true for another page of the app', () => {
    expect(leavesPage('/certificates', current)).toBe(true)
    expect(leavesPage('https://glore.localhost/docs', current)).toBe(true)
  })

  it('is false for the same path, other origins, and route handlers', () => {
    expect(leavesPage('/courses?sort=date', current)).toBe(false)
    expect(leavesPage('https://example.com/docs', current)).toBe(false)
    expect(leavesPage('/api/v1/certificates/1/pdf', current)).toBe(false)
    expect(leavesPage('/u/jane/legacy', current)).toBe(false)
  })
})

describe('navigationProgress', () => {
  const signals: string[] = []
  const unsubscribe = navigationProgress.subscribe(signal => signals.push(signal))

  afterEach(() => {
    navigationProgress.clear()
    signals.length = 0
    vi.useRealTimers()
  })

  it('ends only after every begin has ended', () => {
    navigationProgress.begin()
    navigationProgress.begin()
    navigationProgress.end()
    expect(signals).toEqual(['begin', 'begin'])
    navigationProgress.end()
    expect(signals).toEqual(['begin', 'begin', 'end'])
  })

  it('clears every pending begin at once', () => {
    navigationProgress.begin()
    navigationProgress.begin()
    navigationProgress.clear()
    navigationProgress.end()
    expect(signals).toEqual(['begin', 'begin', 'end'])
  })

  it('drops a begin that never ends', () => {
    vi.useFakeTimers()
    navigationProgress.begin()
    vi.advanceTimersByTime(15000)
    expect(signals).toEqual(['begin', 'end'])
    unsubscribe()
  })
})
