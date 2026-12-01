'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useTransition } from 'react'

import { leavesPage, navigationProgress } from '@/lib/navigation-progress'

type Router = ReturnType<typeof useRouter>

export const useProgressRouter = () => {
  const router = useRouter()
  const [pending, start] = useTransition()
  const began = useRef(false)

  useEffect(() => {
    if (pending || !began.current) return
    began.current = false
    navigationProgress.end()
  }, [pending])

  const go = (method: 'push' | 'replace') =>
    ((href, options) => {
      if (!began.current && leavesPage(String(href), window.location)) {
        began.current = true
        navigationProgress.begin()
      }
      start(() => router[method](href, options))
    }) as Router['push']

  return { ...router, push: go('push'), replace: go('replace') }
}
