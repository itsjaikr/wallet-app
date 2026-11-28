const ENDPOINT = '/api/credentials'
const DEV_DELAY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms)
    signal?.addEventListener('abort', () => {
      clearTimeout(id)
      reject(signal.reason)
    })
  })

/**
 * GET /api/credentials
 * Sandbox switches via page URL: ?mock=error | ?mock=empty
 */
export async function fetchCredentials({ signal } = {}) {
  const mock = new URLSearchParams(window.location.search).get('mock')

  if (DEV_DELAY_MS) await wait(DEV_DELAY_MS, signal)
  if (mock === 'error') throw new Error('Unable to load credentials. Please try again.')

  const res = await fetch(ENDPOINT, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)

  const data = await res.json()
  return mock === 'empty' ? [] : data
}
