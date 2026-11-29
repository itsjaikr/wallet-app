import { createContext, useContext } from 'react'

export const CredentialsContext = createContext(null)

/** Access credentials state: { status, items, error, loadCredentials } */
export function useCredentials() {
  const ctx = useContext(CredentialsContext)
  if (!ctx) throw new Error('useCredentials must be used within <CredentialsProvider>')
  return ctx
}
