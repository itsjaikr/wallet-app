import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'
import './i18n/index.js'

// Let @testing-library/react detect Vitest fake timers inside asyncWrapper.
globalThis.jest = {
  advanceTimersByTime: vi.advanceTimersByTime.bind(vi),
}

afterEach(() => {
  cleanup()
})
