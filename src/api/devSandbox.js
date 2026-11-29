// Sandbox-only helpers for demoing UI states without a real backend. Not used by real API logic.

/** Simulated network latency: 800 ms in `vite dev`, 0 in tests and production builds. */
export const DEV_LATENCY_MS = import.meta.env.DEV && import.meta.env.MODE !== 'test' ? 800 : 0

/** Page-URL switch to force a state: `?mock=error` | `?mock=empty`; null when absent. */
export function getMockMode() {
  return new URLSearchParams(window.location.search).get('mock')
}

/** Resolves after `ms`; rejects with the abort reason as soon as `signal` aborts. */
export function delay(ms, signal) {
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
