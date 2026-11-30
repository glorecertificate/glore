import { COOKIE_OPTIONS, type CookieName, type CookieOptions, type CookieValue, prefixCookieName } from '@/lib/cookies'

const decodeCookie = (raw: string) => {
  try {
    return decodeURIComponent(raw)
  } catch {
    return undefined
  }
}

/**
 * Provides a custom cookie store providing methods to manage cookies in the browser.
 */
export const useCookies = () => ({
  delete(names: CookieName | CookieName[], options?: CookieOptions) {
    if (typeof document === 'undefined') return
    const list: CookieName[] = Array.isArray(names) ? names : [names]
    for (const name of list) {
      if (!this.has(name, options)) continue
      document.cookie = `${prefixCookieName(name, options?.prefix)}=; Max-Age=0; Path=${COOKIE_OPTIONS.path}`
    }
  },
  get<T extends CookieName>(name: T, options?: CookieOptions<{ fallback?: CookieValue<T> }>) {
    if (typeof document === 'undefined') return options?.fallback as CookieValue<T>
    const cookieKey = prefixCookieName(name, options?.prefix)
    const chunks = document.cookie.split(';')
    let value: CookieValue<T> | string | undefined
    for (let chunk of chunks) {
      while (chunk.startsWith(' ')) chunk = chunk.substring(1)
      if (!chunk.startsWith(`${cookieKey}=`)) continue
      const text = decodeCookie(chunk.substring(cookieKey.length + 1))
      if (text === undefined) break
      try {
        value = JSON.parse(text)
      } catch {
        value = text
      }
      break
    }
    return (value ?? options?.fallback) as CookieValue<T>
  },
  has(name: CookieName, options?: CookieOptions) {
    if (typeof document === 'undefined') return false
    return document.cookie.split(';').some(key => key.trim().startsWith(`${prefixCookieName(name, options?.prefix)}=`))
  },
  set<T extends CookieName>(
    name: T,
    value: CookieValue<T>,
    options?: CookieOptions<Omit<CookieInit, 'name' | 'value'>>
  ) {
    if (typeof document === 'undefined') return
    const { httpOnly: _httpOnly, prefix, ...params } = { ...COOKIE_OPTIONS, ...options }
    const serializedValue = typeof value === 'string' ? value : JSON.stringify(value)
    const args = [`${prefixCookieName(name, prefix)}=${encodeURIComponent(serializedValue)}`]
    for (const [key, paramValue] of Object.entries(params)) {
      if (!paramValue) continue
      const paramName = key === 'maxAge' ? 'Max-Age' : key.charAt(0).toUpperCase() + key.slice(1)
      args.push(`${paramName}=${String(paramValue)}`)
    }
    document.cookie = args.join('; ')
  },
})
