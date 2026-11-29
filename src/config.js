// Values shared across modules. public/sw.js is not bundled and cannot import this file,
// so CREDENTIALS_ENDPOINT and CREDENTIALS_CACHE are duplicated there: keep them in sync.
export const CREDENTIALS_ENDPOINT = '/api/credentials.json'
export const CREDENTIALS_CACHE = 'credentials-v1'

export const USER_STORAGE_KEY = 'wallet.user'
export const LANGUAGE_STORAGE_KEY = 'wallet.lang'
