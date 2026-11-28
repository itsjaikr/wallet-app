import { useState } from 'react'
import { useAuth } from '../state/authContext.js'
import { Button, Card, Input } from './common'

export default function LoginView() {
  const { login } = useAuth()
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter your name to continue.')
      return
    }
    login(trimmed)
  }

  return (
    <main className="ux4g-container ux4g-py-l">
      <div className="ux4g-max-w-md ux4g-mx-auto">
        <Card as="section" aria-labelledby="login-title">
          <h1 id="login-title" className="ux4g-heading-l-strong">Credential Wallet</h1>
          <p className="ux4g-body-m-default ux4g-text-neutral-secondary">
            Sandbox sign-in. Enter any name to view your test credentials.
          </p>
          <form onSubmit={handleSubmit} noValidate>
            <Input
              label="Name"
              name="name"
              autoComplete="name"
              value={name}
              error={error}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
            />
            <Button type="submit" className="ux4g-mt-l ux4g-w-100">Sign in</Button>
          </form>
        </Card>
      </div>
    </main>
  )
}
