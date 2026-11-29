import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  formatDate,
  getLastChars,
  maskValue,
  safeLocalStorage,
  safeSessionStorage,
} from '../helpers.js'

describe('maskValue', () => {
  it('masks all alphanumeric characters except the last 4 while preserving separators', () => {
    expect(maskValue('1234-5678-9012')).toBe('XXXX-XXXX-9012')
    expect(maskValue('1234 5678 9012')).toBe('XXXX XXXX 9012')
    expect(maskValue('KYC-0042-7781-5590')).toBe('XXX-XXXX-XXXX-5590')
  })

  it('masks strings without separators', () => {
    expect(maskValue('ABCDE1234F')).toBe('XXXXXX234F')
  })

  it('supports a custom visible trailing count', () => {
    expect(maskValue('1234-5678-9012', 2)).toBe('XXXX-XXXX-XX12')
  })

  it('masks all alphanumeric characters when input length is less than or equal to visible', () => {
    expect(maskValue('9012')).toBe('XXXX')
    expect(maskValue('12-34')).toBe('XX-XX')
    expect(maskValue('A')).toBe('X')
  })

  it('returns an empty string for empty or non-string input', () => {
    expect(maskValue('')).toBe('')
    expect(maskValue(null)).toBe('')
    expect(maskValue(undefined)).toBe('')
  })
})

describe('getLastChars', () => {
  it('returns the last N alphanumeric characters without separators', () => {
    expect(getLastChars('1234-5678-9012')).toBe('9012')
    expect(getLastChars('1234-5678-9012', 2)).toBe('12')
  })

  it('returns an empty string when input is too short or invalid', () => {
    expect(getLastChars('9012')).toBe('')
    expect(getLastChars('')).toBe('')
    expect(getLastChars(null)).toBe('')
  })
})

describe('formatDate', () => {
  it('formats an ISO date for the given locale', () => {
    expect(formatDate('2024-04-12', 'en-US')).toBe('Apr 12, 2024')
  })

  it('returns the input unchanged when it is not a valid date', () => {
    expect(formatDate('not-a-date', 'en')).toBe('not-a-date')
  })
})

describe('safe storage', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    sessionStorage.clear()
    localStorage.clear()
  })

  it('reads, writes and removes values', () => {
    safeSessionStorage.set('k', 'v')
    expect(safeSessionStorage.get('k')).toBe('v')
    safeSessionStorage.remove('k')
    expect(safeSessionStorage.get('k')).toBeNull()

    safeLocalStorage.set('k', 'v')
    expect(localStorage.getItem('k')).toBe('v')
  })

  it('never throws when storage is unavailable', () => {
    const fail = () => {
      throw new DOMException('blocked', 'SecurityError')
    }
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(fail)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(fail)
    vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(fail)

    expect(safeSessionStorage.get('k')).toBeNull()
    expect(() => safeSessionStorage.set('k', 'v')).not.toThrow()
    expect(() => safeSessionStorage.remove('k')).not.toThrow()
  })
})
