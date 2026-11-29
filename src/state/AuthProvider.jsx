import { useCallback, useMemo, useState } from 'react'
import { CREDENTIALS_CACHE, USER_STORAGE_KEY } from '../config.js'
import { safeSessionStorage } from '../utils/helpers.js'
import { AuthContext } from './contexts.js'

function readStoredUser() {
  const raw = safeSessionStorage.get(USER_STORAGE_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw)
    if (typeof parsed?.name === 'string') return parsed
  } catch {
    // Corrupted JSON; clear below and start signed out.
  }

  safeSessionStorage.remove(USER_STORAGE_KEY)
  return null
}

// Mock auth: sessionStorage keeps the user only for the current tab session.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = useCallback((email) => {
    // Store only non-sensitive display identity; never persist passwords.
    const next = { name: email.split('@')[0], email }
    safeSessionStorage.set(USER_STORAGE_KEY, JSON.stringify(next))
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    safeSessionStorage.remove(USER_STORAGE_KEY)
    if (typeof caches !== 'undefined') {
      caches.delete(CREDENTIALS_CACHE).catch(() => {})
    }
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
