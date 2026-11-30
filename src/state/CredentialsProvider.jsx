import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchCredentials } from '../api/credentials.js'
import { CREDENTIALS_STATUS, CredentialsContext } from './contexts.js'

const VALID_MOCK_MODES = new Set(['normal', 'error', 'empty'])

function getMockModeFromUrl() {
  const param = new URLSearchParams(window.location.search).get('mock')
  return VALID_MOCK_MODES.has(param) ? param : 'normal'
}

function updateUrlMockParam(mode) {
  const url = new URL(window.location.href)
  if (mode === 'normal') url.searchParams.delete('mock')
  else url.searchParams.set('mock', mode)
  window.history.replaceState(null, '', url)
}

/** Fetches credentials on mount, stores them in state, and exposes them via useCredentials(). */
export default function CredentialsProvider({ children }) {
  const [status, setStatus] = useState(CREDENTIALS_STATUS.LOADING)
  const [items, setItems] = useState([])
  const [error, setError] = useState(null)
  const [mockMode, setMockModeState] = useState(getMockModeFromUrl)
  const [requestId, setRequestId] = useState(0)

  const loadCredentials = useCallback(() => {
    setStatus(CREDENTIALS_STATUS.LOADING)
    setError(null)
    setRequestId((n) => n + 1)
  }, [])

  const setMockMode = useCallback(
    (mode) => {
      if (!VALID_MOCK_MODES.has(mode) || mode === mockMode) return
      updateUrlMockParam(mode)
      setStatus(CREDENTIALS_STATUS.LOADING)
      setError(null)
      setMockModeState(mode)
    },
    [mockMode],
  )

  useEffect(() => {
    const onPopState = () => {
      setStatus(CREDENTIALS_STATUS.LOADING)
      setError(null)
      setMockModeState(getMockModeFromUrl())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    fetchCredentials(controller.signal, mockMode)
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
  }, [requestId, mockMode])

  const value = useMemo(
    () => ({ status, items, error, mockMode, setMockMode, loadCredentials }),
    [status, items, error, mockMode, setMockMode, loadCredentials],
  )

  return <CredentialsContext.Provider value={value}>{children}</CredentialsContext.Provider>
}
