import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

/** Access auth state: { user, login, logout } */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
