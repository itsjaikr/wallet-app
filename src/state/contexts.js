import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)
export const CredentialsContext = createContext(null)

/** "Empty" is not a status: it is SUCCESS with no items. */
export const CREDENTIALS_STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
}

/** Access auth state: { user, login, logout } */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}

/** Access credentials state: { status, items, error, mockMode, setMockMode, loadCredentials } */
export function useCredentials() {
  const ctx = useContext(CredentialsContext)
  if (!ctx) throw new Error('useCredentials must be used within <CredentialsProvider>')
  return ctx
}
