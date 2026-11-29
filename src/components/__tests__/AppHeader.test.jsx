import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { USER_STORAGE_KEY } from '../../config.js'
import AuthProvider from '../../state/AuthProvider.jsx'
import AppHeader from '../AppHeader.jsx'

describe('AppHeader', () => {
  beforeEach(() => {
    sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ name: 'Ada Lovelace' }))
  })

  afterEach(() => {
    sessionStorage.clear()
    vi.restoreAllMocks()
  })

  it('shows the status with a decorative icon when online, and switches to offline', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)

    render(
      <AuthProvider>
        <AppHeader />
      </AuthProvider>,
    )

    const status = screen.getByRole('status', { name: 'Online' })
    expect(status).toHaveTextContent(/online/i)
    expect(status.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument()

    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    act(() => {
      window.dispatchEvent(new Event('offline'))
    })

    const offlineStatus = screen.getByRole('status', { name: 'Offline' })
    expect(offlineStatus).toHaveTextContent(/offline/i)
    expect(offlineStatus.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument()
  })
})
