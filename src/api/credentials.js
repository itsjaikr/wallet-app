import credentialsData from '../state/credentials.json'

const DEV_DELAY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

function makeError(key, params) {
  return Object.assign(new Error(key), { key, params })
}

/** Returns credentials from the local JSON file (supports ?mock=error and ?mock=empty). */
export async function fetchCredentials(signal) {
  const mock = new URLSearchParams(window.location.search).get('mock')
  if (DEV_DELAY_MS) await new Promise((resolve) => setTimeout(resolve, DEV_DELAY_MS))
  signal?.throwIfAborted()
  if (mock === 'error') throw makeError('errors.load')
  return mock === 'empty' ? [] : credentialsData
}
