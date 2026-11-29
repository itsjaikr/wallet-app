const alphanumericOnly = (value) => value.replace(/[^a-z0-9]/gi, '')

/**
 * Masks all alphanumeric characters except the last `visible` ones, keeping separators
 * ("1234-5678-9012" -> "XXXX-XXXX-9012"). Values with <= `visible` characters are fully masked.
 */
export function maskValue(value, visible = 4) {
  if (typeof value !== 'string') return ''

  const total = alphanumericOnly(value).length
  const maskCount = total > visible ? total - visible : total
  let seen = 0
  return value.replace(/[a-z0-9]/gi, (ch) => (seen++ < maskCount ? 'X' : ch))
}

/** Returns the last `count` alphanumeric characters for screen-reader labels, or '' if too short. */
export function getLastChars(value, count = 4) {
  if (typeof value !== 'string') return ''
  const alnum = alphanumericOnly(value)
  return alnum.length > count ? alnum.slice(-count) : ''
}
