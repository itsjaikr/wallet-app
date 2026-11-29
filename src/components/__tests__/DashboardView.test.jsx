import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../../i18n/index.js'
import { USER_STORAGE_KEY } from '../../config.js'
import AuthProvider from '../../state/AuthProvider.jsx'
import CredentialsProvider from '../../state/CredentialsProvider.jsx'
import DashboardView from '../DashboardView.jsx'

const MOCK_CREDENTIALS = [
  {
    id: 'cred-aadhaar',
    type: 'Aadhaar',
    issuer: 'UIDAI (Sandbox)',
    holderName: 'Test User',
    issuedAt: '2024-04-12',
    sensitiveLabel: 'Aadhaar number',
    sensitiveValue: '1234-5678-9012',
  },
  {
    id: 'cred-pan',
    type: 'PAN Card',
    issuer: 'Income Tax Dept. (Sandbox)',
    holderName: 'Test User',
    issuedAt: '2023-09-01',
    sensitiveLabel: 'PAN',
    sensitiveValue: 'ABCDE1234F',
  },
]

function renderDashboard() {
  return render(
    <AuthProvider>
      <CredentialsProvider>
        <DashboardView />
      </CredentialsProvider>
    </AuthProvider>,
  )
}

describe('DashboardView', () => {
  beforeEach(() => {
    sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ name: 'Ada Lovelace' }))
  })

  afterEach(async () => {
    sessionStorage.clear()
    vi.restoreAllMocks()
    await i18n.changeLanguage('en')
  })

  it('shows the loading state while credentials are being fetched', () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}))

    renderDashboard()

    expect(screen.getByRole('main')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent(/loading credentials/i)
  })

  it('renders credential cards when fetch succeeds with items', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => MOCK_CREDENTIALS,
    })

    renderDashboard()

    expect(await screen.findByRole('list', { name: /digital credentials/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Aadhaar' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'PAN Card' })).toBeInTheDocument()
    expect(screen.getByText('XXXX-XXXX-9012')).toBeInTheDocument()
    expect(screen.getByText('XXXXXX234F')).toBeInTheDocument()
  })

  it('renders the empty state when fetch returns an empty array', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [],
    })

    renderDashboard()

    expect(await screen.findByText(/no credentials yet/i)).toBeInTheDocument()
  })

  it('renders an error alert and retries successfully when Retry is clicked', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => MOCK_CREDENTIALS,
      })

    renderDashboard()

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/request failed \(500\)/i)

    await user.click(screen.getByRole('button', { name: /retry/i }))

    expect(await screen.findByRole('heading', { name: 'Aadhaar' })).toBeInTheDocument()
    expect(fetchSpy).toHaveBeenCalledTimes(2)
  })

  it('shows an offline status banner when the browser goes offline', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => MOCK_CREDENTIALS,
    })

    renderDashboard()
    await screen.findByRole('heading', { name: 'Aadhaar' })

    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    act(() => {
      window.dispatchEvent(new Event('offline'))
    })

    expect(screen.getByRole('status')).toHaveTextContent(/offline – showing last saved data/i)
  })

  it('hides the offline banner again when the browser comes back online', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => MOCK_CREDENTIALS })

    renderDashboard()
    await screen.findByRole('heading', { name: 'Aadhaar' })

    const onLine = vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    act(() => {
      window.dispatchEvent(new Event('offline'))
    })
    expect(screen.getByRole('status')).toHaveTextContent(/offline/i)

    onLine.mockReturnValue(true)
    act(() => {
      window.dispatchEvent(new Event('online'))
    })
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('refetches when Refresh is clicked', async () => {
    const user = userEvent.setup()
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ ok: true, json: async () => MOCK_CREDENTIALS })

    renderDashboard()
    await screen.findByRole('heading', { name: 'Aadhaar' })

    await user.click(screen.getByRole('button', { name: /refresh/i }))
    await screen.findByRole('heading', { name: 'Aadhaar' })

    expect(fetchSpy).toHaveBeenCalledTimes(2)
  })

  it('shows an error when the server returns an unexpected payload shape', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ oops: true }) })

    renderDashboard()

    expect(await screen.findByRole('alert')).toHaveTextContent(/unexpected response/i)
  })

  it('translates request errors into the active language', async () => {
    await i18n.changeLanguage('hi')
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 500 })

    renderDashboard()

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('500')
    expect(alert).not.toHaveTextContent(/request failed/i)
  })
})
