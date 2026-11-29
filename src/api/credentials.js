import credentialsData from '../state/credentials.json'

const DEV_DELAY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

function makeError(key, params) {
  return Object.assign(new Error(key), { key, params })
}

/** Returns credentials from the local JSON file (supports 'error' and 'empty' mock modes). */
export async function fetchCredentials(signal, mockMode) {
  const mode = mockMode ?? new URLSearchParams(window.location.search).get('mock')
  if (DEV_DELAY_MS) await new Promise((resolve) => setTimeout(resolve, DEV_DELAY_MS))
  signal?.throwIfAborted()
  if (mode === 'error') throw makeError('errors.load')
  return mode === 'empty' ? [] : credentialsData
}
