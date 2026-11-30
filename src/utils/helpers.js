const ALNUM = /[a-z0-9]/gi
const NON_ALNUM = /[^a-z0-9]/gi

/**
 * Masks all alphanumeric characters except the last `visible` ones, keeping separators
 * ("1234-5678-9012" -> "XXXX-XXXX-9012"). Values with <= `visible` characters are fully masked.
 */
export function maskValue(value, visible = 4) {
  if (typeof value !== 'string') return ''
  const total = value.replace(NON_ALNUM, '').length
  const maskCount = total > visible ? total - visible : total
  let seen = 0
  return value.replace(ALNUM, (ch) => (seen++ < maskCount ? 'X' : ch))
}

/** Returns the last `count` alphanumeric characters for screen-reader labels, or '' if too short. */
export function getLastChars(value, count = 4) {
  if (typeof value !== 'string') return ''
  const alnum = value.replace(NON_ALNUM, '')
  return alnum.length > count ? alnum.slice(-count) : ''
}

const dateFormatters = new Map()

/** Formats an ISO date for display in `locale` (e.g. "12 Apr 2024"); returns input if unparseable. */
export function formatDate(isoDate, locale) {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return isoDate
  let formatter = dateFormatters.get(locale)
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', day: 'numeric' })
    dateFormatters.set(locale, formatter)
  }
  return formatter.format(date)
}

function tryRun(fn, fallback) {
  try {
    return fn()
  } catch {
    return fallback
  }
}

/** Web Storage wrappers that never throw when storage is blocked or unavailable. */
function createSafeStorage(getStorage) {
  return {
    get: (key) => tryRun(() => getStorage().getItem(key), null),
    set: (key, value) => tryRun(() => getStorage().setItem(key, value)),
    remove: (key) => tryRun(() => getStorage().removeItem(key)),
  }
}

export const safeSessionStorage = createSafeStorage(() => sessionStorage)
export const safeLocalStorage = createSafeStorage(() => localStorage)

/** Returns the lowercase hex SHA-256 digest of `text` using Web Crypto. */
export async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}
