import { CREDENTIALS_ENDPOINT } from '../config.js'

const DEV_DELAY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

/** Error carrying an i18n key so the UI can translate it in the active language. */
export class CredentialsError extends Error {
  constructor(i18nKey, i18nParams) {
    super(i18nKey)
    this.name = 'CredentialsError'
    this.i18nKey = i18nKey
    this.i18nParams = i18nParams
  }
}

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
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

/**
 * GET /api/credentials
 * Sandbox switches via page URL: ?mock=error | ?mock=empty
 */
export async function fetchCredentials({ signal } = {}) {
  const mock = new URLSearchParams(window.location.search).get('mock')

  signal?.throwIfAborted()
  if (DEV_DELAY_MS) await wait(DEV_DELAY_MS, signal)
  if (mock === 'error') throw new CredentialsError('errors.load')

  const res = await fetch(CREDENTIALS_ENDPOINT, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new CredentialsError('errors.http', { status: res.status })

  let data
  try {
    data = await res.json()
  } catch (err) {
    if (signal?.aborted) throw err
    throw new CredentialsError('errors.invalidResponse')
  }
  if (!Array.isArray(data)) throw new CredentialsError('errors.invalidResponse')

  return mock === 'empty' ? [] : data
}
