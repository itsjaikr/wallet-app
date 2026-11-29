import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SecureDataMask from '../common/SecureDataMask.jsx'

const VALUE = '1234-5678-9012'
const MASKED = 'XXXX-XXXX-9012'
const LABEL = 'Aadhaar number'

describe('SecureDataMask', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('shows masked text by default and hides the full value', () => {
    render(<SecureDataMask label={LABEL} value={VALUE} />)

    const valueEl = screen.getByText(MASKED)
    expect(valueEl).toBeInTheDocument()
    expect(valueEl).toHaveAttribute('aria-label', `${LABEL}, hidden, ending in 9012`)
    expect(screen.queryByText(VALUE)).not.toBeInTheDocument()

    const button = screen.getByRole('button', { name: `Reveal ${LABEL}` })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveAttribute('aria-controls', valueEl.id)
    expect(screen.queryByTestId('unmask-loader')).not.toBeInTheDocument()
  })

  it('reveals on click, announces it, and auto-masks after exactly 10 seconds', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) })
    render(<SecureDataMask label={LABEL} value={VALUE} />)

    const button = screen.getByRole('button', { name: `Reveal ${LABEL}` })
    await user.click(button)

    expect(screen.getByText(VALUE)).toBeInTheDocument()
    expect(screen.queryByText(MASKED)).not.toBeInTheDocument()
    expect(screen.getByTestId('unmask-loader')).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveAccessibleName(`Hide ${LABEL}`)
    expect(screen.getByText(`${LABEL} revealed. It will hide in 10 seconds.`)).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(9999)
    })
    expect(screen.getByText(VALUE)).toBeInTheDocument()
    expect(screen.getByTestId('unmask-loader')).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-pressed', 'true')

    act(() => {
      vi.advanceTimersByTime(1)
    })
    expect(screen.getByText(MASKED)).toBeInTheDocument()
    expect(screen.queryByText(VALUE)).not.toBeInTheDocument()
    expect(screen.queryByTestId('unmask-loader')).not.toBeInTheDocument()
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText(`${LABEL} hidden.`)).toBeInTheDocument()
  })

  it('supports keyboard activation via Tab and Enter, and early hide', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) })
    render(<SecureDataMask label={LABEL} value={VALUE} />)

    await user.tab()
    const button = screen.getByRole('button', { name: `Reveal ${LABEL}` })
    expect(button).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.getByText(VALUE)).toBeInTheDocument()
    expect(button).toHaveAttribute('aria-pressed', 'true')

    await user.keyboard(' ')
    expect(screen.getByText(MASKED)).toBeInTheDocument()
    expect(screen.queryByText(VALUE)).not.toBeInTheDocument()
    expect(screen.queryByTestId('unmask-loader')).not.toBeInTheDocument()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('clears its pending timer when unmounted while revealed', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime.bind(vi) })
    const { unmount } = render(<SecureDataMask label={LABEL} value={VALUE} />)

    await user.click(screen.getByRole('button', { name: `Reveal ${LABEL}` }))
    expect(vi.getTimerCount()).toBe(1)

    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })
})
