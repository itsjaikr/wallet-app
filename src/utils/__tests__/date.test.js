import { describe, expect, it } from 'vitest'
import { formatDate } from '../date.js'

describe('formatDate', () => {
  it('formats an ISO date for the given locale', () => {
    expect(formatDate('2024-04-12', 'en-US')).toBe('Apr 12, 2024')
  })

  it('returns the input unchanged when it is not a valid date', () => {
    expect(formatDate('not-a-date', 'en')).toBe('not-a-date')
  })
})
