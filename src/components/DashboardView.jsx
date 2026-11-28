import { useEffect } from 'react'
import { useCredentials } from '../state/credentialsContext.js'

// Temporary placeholder (Part 3 check) — full UI arrives in Part 7.
export default function DashboardView() {
  const { status, items, error, loadCredentials } = useCredentials()

  useEffect(() => {
    loadCredentials()
  }, [loadCredentials])

  return (
    <main className="ux4g-container ux4g-py-l">
      <h1 className="ux4g-heading-l-strong">My Credentials</h1>
      <p className="ux4g-body-m-default">
        status: <strong>{status}</strong> · items: {items.length} {error && `· error: ${error}`}
      </p>
    </main>
  )
}
