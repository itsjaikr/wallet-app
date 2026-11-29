import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { USER_STORAGE_KEY } from '../../config.js'
import AuthProvider from '../../state/AuthProvider.jsx'
import { useAuth } from '../../state/authContext.js'
import LoginView from '../LoginView.jsx'

function AuthHarness() {
  const { user } = useAuth()
  return user ? <div data-testid="signed-in">{user.name}</div> : <LoginView />
}

function renderLogin() {
  return render(
    <AuthProvider>
      <AuthHarness />
    </AuthProvider>,
  )
}

describe('LoginView', () => {
  afterEach(() => {
    sessionStorage.clear()
  })

  it('validates email and password, then signs in without storing the password', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.click(screen.getByRole('button', { name: /sign in/i }))
    expect(screen.getAllByRole('alert')).toHaveLength(2)

    await user.type(screen.getByLabelText(/email/i), 'invalid-email')
    await user.type(screen.getByLabelText(/password/i), '123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByText(/valid email address/i)).toBeInTheDocument()
    expect(screen.getByText(/at least 6 characters/i)).toBeInTheDocument()

    await user.clear(screen.getByLabelText(/email/i))
    await user.type(screen.getByLabelText(/email/i), 'ada@example.com')
    await user.clear(screen.getByLabelText(/password/i))
    await user.type(screen.getByLabelText(/password/i), 'secret123')
    await user.click(screen.getByRole('button', { name: /sign in/i }))

    expect(screen.getByTestId('signed-in')).toHaveTextContent('ada')

    const stored = JSON.parse(sessionStorage.getItem(USER_STORAGE_KEY))
    expect(stored).toEqual({ name: 'ada', email: 'ada@example.com' })
    expect(stored.password).toBeUndefined()
  })
})
