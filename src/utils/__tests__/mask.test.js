import { describe, expect, it } from 'vitest'
import { getLastChars, maskValue } from '../mask.js'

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
