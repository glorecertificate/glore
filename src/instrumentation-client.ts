import { startErrorReporting } from '@/lib/error-reporting'

const start = () => {
  void startErrorReporting()
}

const startAfterLoad = () => {
  if (document.readyState === 'complete') return start()
  window.addEventListener('load', start, { once: true })
}

startAfterLoad()
