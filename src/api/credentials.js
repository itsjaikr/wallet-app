import { CREDENTIALS_ENDPOINT } from '../config.js'

// Simulated network latency so Refresh/Retry/tab switches show the loading state in dev and prod.
const FETCH_DELAY_MS = import.meta.env.MODE === 'test' ? 0 : 500

function makeError(key, params) {
  return Object.assign(new Error(key), { key, params })
}

function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason)
    const onAbort = () => {
      clearTimeout(id)
      reject(signal.reason)
    }
    const id = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    signal?.addEventListener('abort', onAbort, { once: true })
  })
}

/** Fetches GET /api/credentials (supports 'error' and 'empty' mock modes). */
export async function fetchCredentials(signal, mockMode) {
  const mode = mockMode ?? new URLSearchParams(window.location.search).get('mock')
  if (FETCH_DELAY_MS) await wait(FETCH_DELAY_MS, signal)
  signal?.throwIfAborted()
  if (mode === 'error') throw makeError('errors.load')

  const res = await fetch(CREDENTIALS_ENDPOINT, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw makeError('errors.http', { status: res.status })

  const data = await res.json().catch(() => null)
  if (!Array.isArray(data)) throw makeError('errors.invalidResponse')

  return mode === 'empty' ? [] : data
}
