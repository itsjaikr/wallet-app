import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'ux4g-web-components/styles.css'
import './index.css'
import './i18n/index.js'
import App from './App.jsx'
import AuthProvider from './state/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch((err) => {
      console.error('Service worker registration failed:', err)
    })
  })
}
