type ProgressSignal = 'begin' | 'end'

const SAFETY_TIMEOUT = 15000
const HANDLER_PATH = /^\/(api\/|u\/[^/]+\/legacy$)/u

const listeners = new Set<(signal: ProgressSignal) => void>()
let holds = 0
let safety: ReturnType<typeof setTimeout> | undefined

const emit = (signal: ProgressSignal) => {
  for (const listener of listeners) listener(signal)
}

const release = () => {
  clearTimeout(safety)
  safety = undefined
  holds = 0
  emit('end')
}

export const navigationProgress = {
  begin: () => {
    holds += 1
    clearTimeout(safety)
    safety = setTimeout(release, SAFETY_TIMEOUT)
    emit('begin')
  },
  clear: () => {
    if (holds === 0) return
    release()
  },
  end: () => {
    if (holds === 0) return
    holds -= 1
    if (holds === 0) release()
  },
  subscribe: (listener: (signal: ProgressSignal) => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}

export const leavesPage = (href: string, current: { href: string }) => {
  const url = new URL(href, current.href)
  const here = new URL(current.href)
  if (url.origin !== here.origin || url.pathname === here.pathname) return false
  return !HANDLER_PATH.test(url.pathname)
}
