export const USER_STORAGE_KEY = 'wallet.user'
export const LANGUAGE_STORAGE_KEY = 'wallet.lang'

// SHA-256 hex digest of "<lowercase-email>:<password>" so plaintext credentials never ship in the bundle or DOM.
// Override via VITE_AUTH_HASH at build time to rotate the test credential without editing source.
export const ALLOWED_CREDENTIAL_HASH =
  import.meta.env.VITE_AUTH_HASH ||
  'fb6c6d7b80282d8caf732b1c0753284b69a8b125394ba01bfec7ac22a2fedd52'
