import { CREDENTIALS_ENDPOINT } from '../config.js'

const DEV_DELAY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

function makeError(key, params) {
  return Object.assign(new Error(key), { key, params })
}

/** Fetches credentials from the API (supports ?mock=error and ?mock=empty). */
export async function fetchCredentials(signal) {
  const mock = new URLSearchParams(window.location.search).get('mock')
  if (DEV_DELAY_MS) await new Promise((resolve) => setTimeout(resolve, DEV_DELAY_MS))
  signal?.throwIfAborted()
  if (mock === 'error') throw makeError('errors.load')

  const res = await fetch(CREDENTIALS_ENDPOINT, {
    signal,
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw makeError('errors.http', { status: res.status })

  const data = await res.json().catch(() => null)
  if (!Array.isArray(data)) throw makeError('errors.invalidResponse')

  return mock === 'empty' ? [] : data
}
