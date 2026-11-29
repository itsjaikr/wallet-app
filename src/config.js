// Values shared across modules. public/sw.js is not bundled and cannot import this file,
// so the api/credentials.json suffix and CREDENTIALS_CACHE are duplicated there: keep them in sync.
export const CREDENTIALS_ENDPOINT = `${import.meta.env.BASE_URL}api/credentials.json`
export const CREDENTIALS_CACHE = 'credentials-v1'

export const USER_STORAGE_KEY = 'wallet.user'
export const LANGUAGE_STORAGE_KEY = 'wallet.lang'
