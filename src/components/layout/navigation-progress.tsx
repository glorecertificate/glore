'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { useTranslations } from 'next-intl'

import { navigationProgress } from '@/lib/navigation-progress'

const SHOW_DELAY = 100
const TRICKLE_INTERVAL = 300
const START = 0.1
const RESET = 450

export const NavigationProgress = () => {
  const ref = useRef<HTMLDivElement>(null)
  const status = useRef<HTMLOutputElement>(null)
  const t = useTranslations('Common')
  const label = t('loading')
  const pathname = usePathname()

  useEffect(() => {
    navigationProgress.clear()
  }, [pathname])

  useEffect(() => {
    const bar = ref.current
    const announce = status.current
    if (!bar || !announce) return
    let value = 0
    let showTimer: ReturnType<typeof setTimeout> | undefined
    let resetTimer: ReturnType<typeof setTimeout> | undefined
    let trickleTimer: ReturnType<typeof setInterval> | undefined

    const paint = () => {
      bar.style.transform = `scaleX(${value})`
    }

    const reset = () => {
      clearTimeout(showTimer)
      clearTimeout(resetTimer)
      clearInterval(trickleTimer)
      showTimer = undefined
      bar.dataset.state = 'idle'
      value = 0
      paint()
    }

    const show = () => {
      showTimer = undefined
      value = START
      paint()
      bar.getBoundingClientRect()
      bar.dataset.state = 'active'
      trickleTimer = setInterval(() => {
        value += Math.random() / 100
        paint()
      }, TRICKLE_INTERVAL)
    }

    const finish = () => {
      clearInterval(trickleTimer)
      value = 1
      paint()
      bar.dataset.state = 'done'
      resetTimer = setTimeout(reset, RESET)
    }

    const onSignal = (signal: 'begin' | 'end') => {
      announce.textContent = signal === 'begin' ? label : ''
      if (signal === 'begin') {
        if (showTimer || bar.dataset.state === 'active') return
        reset()
        showTimer = setTimeout(show, SHOW_DELAY)
        return
      }
      if (bar.dataset.state !== 'active') {
        reset()
        return
      }
      finish()
    }

    const unsubscribe = navigationProgress.subscribe(onSignal)
    return () => {
      unsubscribe()
      reset()
    }
  }, [label])

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 progress-bar z-60 h-0.75 bg-brand-secondary opacity-0 data-[state=active]:opacity-100 data-[state=done]:opacity-0"
        data-slot="navigation-progress"
        data-state="idle"
        ref={ref}
        style={{ transform: 'scaleX(0)' }}
      />
      <output className="sr-only" ref={status} />
    </>
  )
}
