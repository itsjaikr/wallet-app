import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SecureDataMask from '../common/SecureDataMask.jsx'

const VALUE = '1234-5678-9012'
const MASKED = 'XXXX-XXXX-9012'
const LABEL = 'Aadhaar number'

describe('SecureDataMask security timeout', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('unmasks on click and automatically re-masks after 10 seconds', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) })

    render(<SecureDataMask label={LABEL} value={VALUE} />)

    // Masked by default
    expect(screen.getByText(MASKED)).toBeInTheDocument()
    expect(screen.queryByText(VALUE)).not.toBeInTheDocument()

    // Click to reveal
    await user.click(screen.getByRole('button', { name: `Reveal ${LABEL}` }))
    expect(screen.getByText(VALUE)).toBeInTheDocument()
    expect(screen.queryByText(MASKED)).not.toBeInTheDocument()

    // Fast-forward timers by 10 seconds
    act(() => {
      vi.advanceTimersByTime(10000)
    })

    // Securely masked again
    expect(screen.getByText(MASKED)).toBeInTheDocument()
    expect(screen.queryByText(VALUE)).not.toBeInTheDocument()
  })
})
