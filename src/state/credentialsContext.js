import { createContext, useContext } from 'react'

export const CredentialsContext = createContext(null)

/** "Empty" is not a status: it is SUCCESS with no items. */
export const CREDENTIALS_STATUS = {
  LOADING: 'loading',
  SUCCESS: 'success',
  ERROR: 'error',
}

/** Access credentials state: { status, items, error, loadCredentials } */
export function useCredentials() {
  const ctx = useContext(CredentialsContext)
  if (!ctx) throw new Error('useCredentials must be used within <CredentialsProvider>')
  return ctx
}
