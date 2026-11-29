import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react'
import { fetchCredentials } from '../api/credentials.js'
import { CREDENTIALS_STATUS, CredentialsContext } from './credentialsContext.js'

const initialState = { status: CREDENTIALS_STATUS.LOADING, items: [], error: null }

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, status: CREDENTIALS_STATUS.LOADING, error: null }
    case 'FETCH_SUCCESS':
      return { status: CREDENTIALS_STATUS.SUCCESS, items: action.payload, error: null }
    case 'FETCH_FAILURE':
      return { ...state, status: CREDENTIALS_STATUS.ERROR, error: action.error }
    default:
      return state
  }
}

export default function CredentialsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const controllerRef = useRef(null)

  const loadCredentials = useCallback(async () => {
    controllerRef.current?.abort() // cancel any in-flight request (e.g. rapid Retry)
    const controller = new AbortController()
    controllerRef.current = controller

    dispatch({ type: 'FETCH_START' })
    try {
      const items = await fetchCredentials({ signal: controller.signal })
      dispatch({ type: 'FETCH_SUCCESS', payload: items })
    } catch (err) {
      if (controller.signal.aborted) return
      dispatch({
        type: 'FETCH_FAILURE',
        error: { key: err.i18nKey ?? 'errors.generic', params: err.i18nParams },
      })
    }
  }, [])

  // Abort pending request on unmount (e.g. logout mid-load)
  useEffect(() => () => controllerRef.current?.abort(), [])

  const value = useMemo(() => ({ ...state, loadCredentials }), [state, loadCredentials])

  return <CredentialsContext.Provider value={value}>{children}</CredentialsContext.Provider>
}
