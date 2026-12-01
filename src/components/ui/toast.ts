import { type ExternalToast, type toast as SonnerToast } from 'sonner'

import { reportClientError } from '@/lib/error-reporting'

export type { ExternalToast }

type Message = Parameters<typeof SonnerToast>[0]

type Show = (sonner: typeof SonnerToast) => void

export const TOAST_DURATIONS = {
  error: 8000,
  info: 4000,
  success: 2500,
  warning: 6000,
} as const

const listeners = new Set<() => void>()

interface Gate {
  promise: Promise<boolean>
  resolve: (mounted: boolean) => void
}

const createGate = () => {
  const gate = {} as Gate
  gate.promise = new Promise<boolean>(resolve => {
    gate.resolve = resolve
  })
  return gate
}

let requested = false
let gate = createGate()

export const toasterRequested = () => requested

export const onToasterRequest = (listener: () => void) => {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const armToaster = () => {
  requested = true
  for (const listener of listeners) listener()
}

export const settleToaster = () => gate.resolve(true)

export const failToaster = () => {
  const failed = gate
  requested = false
  gate = createGate()
  failed.resolve(false)
}

const publish = async (show: Show) => {
  armToaster()
  try {
    const [{ toast: sonner }, mounted] = await Promise.all([import('sonner'), gate.promise])
    if (!mounted) throw new Error('The toaster failed to load')
    show(sonner)
  } catch (error) {
    void reportClientError(error)
  }
}

const run = (show: Show) => {
  void publish(show)
}

export const toast = Object.assign(
  (message: Message, data?: ExternalToast) => {
    run(sonner => sonner(message, data))
  },
  {
    error: (message: Message, data?: ExternalToast) => {
      run(sonner => sonner.error(message, { duration: TOAST_DURATIONS.error, ...data }))
    },
    info: (message: Message, data?: ExternalToast) => {
      run(sonner => sonner.info(message, { duration: TOAST_DURATIONS.info, ...data }))
    },
    success: (message: Message, data?: ExternalToast) => {
      run(sonner => sonner.success(message, { duration: TOAST_DURATIONS.success, ...data }))
    },
    warning: (message: Message, data?: ExternalToast) => {
      run(sonner => sonner.warning(message, { duration: TOAST_DURATIONS.warning, ...data }))
    },
  }
)
