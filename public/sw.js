const SHELL_CACHE = 'wallet-shell-v1'
// Keep CREDENTIALS_CACHE and the api/credentials path in sync with src/config.js.
const CREDENTIALS_CACHE = 'credentials-v1'
const VALID_CACHES = new Set([SHELL_CACHE, CREDENTIALS_CACHE])

// Derive the deployment base path from the SW scope (e.g. '/wallet-app/' on GitHub Pages, or '/').
const BASE_PATH = new URL(self.registration.scope).pathname
const withBase = (path) => `${BASE_PATH}${path}`

const INDEX_URL = withBase('index.html')
const CREDENTIALS_PATH = withBase('api/credentials')

const SHELL_ASSETS = [
  BASE_PATH,
  INDEX_URL,
  withBase('manifest.webmanifest'),
  withBase('favicon.svg'),
  withBase('icons/icon-192.png'),
  withBase('icons/icon-512.png'),
]

async function precacheShell() {
  const cache = await caches.open(SHELL_CACHE)
  await cache.addAll(SHELL_ASSETS)

  // Vite's hashed bundles load before this worker controls the page, so they must be precached here.
  try {
    const html = await (await cache.match(INDEX_URL)).text()
    const escapedBase = BASE_PATH.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const bundleRe = new RegExp(`(?:src|href)="(${escapedBase}assets/[^"]+)"`, 'g')
    const bundles = new Set([...html.matchAll(bundleRe)].map((m) => m[1]))
    await cache.addAll([...bundles])
  } catch {
    // Best effort: bundles are still cached on first request.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheShell().then(() => self.skipWaiting()))
})

async function removeStaleCaches() {
  const keys = await caches.keys()
  await Promise.all(keys.filter((key) => !VALID_CACHES.has(key)).map((key) => caches.delete(key)))
}

self.addEventListener('activate', (event) => {
  event.waitUntil(removeStaleCaches().then(() => self.clients.claim()))
})

/** Fetches from the network and, if the response is OK, stores a copy in `cache` under `cacheKey`. */
async function fetchAndCache(cache, request, cacheKey = request) {
  const response = await fetch(request)
  if (response.ok) cache.put(cacheKey, response.clone())
  return response
}

function offlineCredentialsResponse() {
  return new Response(JSON.stringify({ error: 'Offline and no cached credentials available.' }), {
    status: 503,
    statusText: 'Service Unavailable',
    headers: { 'Content-Type': 'application/json' },
  })
}

// Network-first for GET /api/credentials; serve the last cached list when offline.
async function handleCredentialsRequest(request) {
  const cache = await caches.open(CREDENTIALS_CACHE)
  try {
    return await fetchAndCache(cache, request)
  } catch {
    return (await cache.match(request)) ?? offlineCredentialsResponse()
  }
}

// Network-first; every navigation is served the cached app shell when offline.
async function handleNavigationRequest(request) {
  const cache = await caches.open(SHELL_CACHE)
  try {
    return await fetchAndCache(cache, request, INDEX_URL)
  } catch {
    return (await cache.match(INDEX_URL)) || Response.error()
  }
}

// Cache-first for static assets.
async function handleAssetRequest(request) {
  const cache = await caches.open(SHELL_CACHE)
  const cached = await cache.match(request)
  if (cached) return cached

  try {
    return await fetchAndCache(cache, request)
  } catch {
    return Response.error()
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  if (url.pathname === CREDENTIALS_PATH) {
    event.respondWith(handleCredentialsRequest(request))
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request))
    return
  }

  event.respondWith(handleAssetRequest(request))
})
