import { afterEach, describe, expect, it, vi } from 'vitest'
import { safeLocalStorage, safeSessionStorage } from '../storage.js'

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
