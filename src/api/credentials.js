import { CREDENTIALS_ENDPOINT } from '../config.js'
import { DEV_LATENCY_MS, delay, getMockMode } from './devSandbox.js'

/** Error carrying an i18n key so the UI can translate it in the active language. */
export class CredentialsError extends Error {
  constructor(i18nKey, i18nParams) {
    super(i18nKey)
    this.name = 'CredentialsError'
    this.i18nKey = i18nKey
    this.i18nParams = i18nParams
  }
}

/** Parses the body as a JSON array; aborts propagate unchanged, anything else is "invalid response". */
async function parseCredentialList(res, signal) {
  let data
  try {
    data = await res.json()
  } catch (err) {
    if (signal?.aborted) throw err
    throw new CredentialsError('errors.invalidResponse')
  }
  if (!Array.isArray(data)) throw new CredentialsError('errors.invalidResponse')
  return data
}

/** GET /api/credentials.json. Supports the sandbox switches in devSandbox.js (?mock=error | ?mock=empty). */
export async function fetchCredentials({ signal } = {}) {
  const mock = getMockMode()

  signal?.throwIfAborted()
  if (DEV_LATENCY_MS) await delay(DEV_LATENCY_MS, signal)
  if (mock === 'error') throw new CredentialsError('errors.load')

  const res = await fetch(CREDENTIALS_ENDPOINT, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new CredentialsError('errors.http', { status: res.status })

  const credentials = await parseCredentialList(res, signal)
  return mock === 'empty' ? [] : credentials
}
