'use client'

import { LazyMotion } from 'motion/react'

import { whenIdle } from '@/lib/prefetch'

const IDLE_TIMEOUT_MS = 500

type Features = Awaited<ReturnType<typeof importFeatures>>

const importFeatures = async () => (await import('@/lib/motion-features')).domMax

let loaded: Features | undefined

const loadFeatures = async () => {
  await new Promise<void>(resolve => {
    whenIdle(resolve, IDLE_TIMEOUT_MS)
  })
  loaded = await importFeatures()
  return loaded
}

export const MotionFeatures = ({ children }: React.PropsWithChildren) => (
  <LazyMotion features={loaded ?? loadFeatures} strict>
    {children}
  </LazyMotion>
)
