import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AuthProvider from '../../state/AuthProvider.jsx'
import AppHeader from '../AppHeader.jsx'

describe('AppHeader', () => {
  beforeEach(() => {
    sessionStorage.setItem('wallet.user', JSON.stringify({ name: 'Ada Lovelace' }))
  })

  afterEach(() => {
    sessionStorage.clear()
    vi.restoreAllMocks()
  })

  it('shows the online icon and status when online, and switches to offline', () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(true)

    render(
      <AuthProvider>
        <AppHeader />
      </AuthProvider>,
    )

    const status = screen.getByRole('status', { name: 'Online' })
    expect(status).toHaveTextContent(/online/i)
    expect(status).toHaveTextContent(/wifi/i)

    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    act(() => {
      window.dispatchEvent(new Event('offline'))
    })

    const offlineStatus = screen.getByRole('status', { name: 'Offline' })
    expect(offlineStatus).toHaveTextContent(/offline/i)
    expect(offlineStatus).toHaveTextContent(/wifi_off/i)
  })
})
