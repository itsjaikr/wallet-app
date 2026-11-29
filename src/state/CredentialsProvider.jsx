import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchCredentials } from '../api/credentials.js'
import { CREDENTIALS_STATUS, CredentialsContext } from './contexts.js'

/** Fetches credentials on mount, stores them in state, and exposes them via useCredentials(). */
export default function CredentialsProvider({ children }) {
  const [status, setStatus] = useState(CREDENTIALS_STATUS.LOADING)
  const [items, setItems] = useState([])
  const [error, setError] = useState(null)
  const [requestId, setRequestId] = useState(0)

  const loadCredentials = useCallback(() => {
    setStatus(CREDENTIALS_STATUS.LOADING)
    setError(null)
    setRequestId((n) => n + 1)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchCredentials(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setItems(data)
        setStatus(CREDENTIALS_STATUS.SUCCESS)
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setError({ key: err.key ?? 'errors.generic', params: err.params })
        setStatus(CREDENTIALS_STATUS.ERROR)
      })
    return () => controller.abort()
  }, [requestId])

  const value = useMemo(
    () => ({ status, items, error, loadCredentials }),
    [status, items, error, loadCredentials],
  )

  return <CredentialsContext.Provider value={value}>{children}</CredentialsContext.Provider>
}
