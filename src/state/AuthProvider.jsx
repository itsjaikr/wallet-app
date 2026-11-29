import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'

const STORAGE_KEY = 'wallet.user'

function readStoredUser() {
  try {
    const parsed = JSON.parse(sessionStorage.getItem(STORAGE_KEY))
    if (typeof parsed?.name === 'string') return parsed
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors or invalid JSON; start signed out.
  }
  return null
}

// Mock auth: sessionStorage keeps the user only for the current tab session.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = useCallback((email) => {
    // Store only non-sensitive display identity; never persist passwords.
    const next = { name: email.split('@')[0], email }
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Storage unavailable; session lasts until the page reloads.
    }
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Storage unavailable; nothing to clear.
    }
    if (typeof caches !== 'undefined') {
      caches.delete('credentials-v1').catch(() => {})
    }
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
