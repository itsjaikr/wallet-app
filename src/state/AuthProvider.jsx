import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './authContext.js'

const STORAGE_KEY = 'wallet.user'

// Mock auth: sessionStorage keeps the user only for the current tab session.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  })

  const login = useCallback((name) => {
    const next = { name }
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setUser(next)
  }, [])

  const logout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY)
    if (typeof caches !== 'undefined') {
      caches.delete('credentials-v1').catch(() => {})
    }
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
