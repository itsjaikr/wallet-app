import { useSyncExternalStore } from 'react'

function subscribe(callback) {
  window.addEventListener('online', callback)
  window.addEventListener('offline', callback)
  return () => {
    window.removeEventListener('online', callback)
    window.removeEventListener('offline', callback)
  }
}

function getSnapshot() {
  return navigator.onLine
}

/** Tracks browser connectivity via navigator.onLine and online/offline events. */
export function useOnlineStatus() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true)
}
