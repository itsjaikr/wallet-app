/**
 * Web Storage wrappers that never throw. Storage can be unavailable (Safari private mode,
 * blocked cookies), and even reading `window.sessionStorage` can throw, so the storage
 * object is looked up lazily inside the try.
 */
function createSafeStorage(getStorage) {
  return {
    get(key) {
      try {
        return getStorage().getItem(key)
      } catch {
        return null
      }
    },
    set(key, value) {
      try {
        getStorage().setItem(key, value)
      } catch {
        // Storage unavailable; the value lives only in memory for this page load.
      }
    },
    remove(key) {
      try {
        getStorage().removeItem(key)
      } catch {
        // Storage unavailable; nothing to clear.
      }
    },
  }
}

export const safeSessionStorage = createSafeStorage(() => sessionStorage)
export const safeLocalStorage = createSafeStorage(() => localStorage)
