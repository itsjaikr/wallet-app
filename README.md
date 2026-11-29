# Credential Wallet PWA

A responsive, accessible **Verifiable Credential Wallet** Progressive Web App built with **Vite 8**, **React 19** (JavaScript), and **UX4G**. It displays sandbox digital credentials (Aadhaar, PAN Card, eKYC Profile, Driving Licence) with auto-masking sensitive fields, offline Service Worker caching, and English/Hindi localization.

## Features

- **Sandbox Authentication (`AuthProvider` / `LoginView`):** Tab-scoped mock sign-in stored in `sessionStorage` with accessible form validation (`aria-invalid`, `aria-describedby`, `role="alert"`). Logging out discards credentials state and deletes the offline `credentials-v1` cache.
- **Masked Sensitive Data (`SecureDataMask`):** Sensitive credential numbers are masked by default (e.g., `XXXX-XXXX-9012`), preserving separators. Clicking or activating **Tap to Reveal** copies the value into local state and automatically clears it back to `null` after 10 seconds (or immediately on **Hide** / unmount).
- **WCAG 2.1 AA Accessibility:** Native `<button>` controls with `aria-pressed`, `aria-controls`, descriptive masked `aria-label` text (e.g., *"Aadhaar number, hidden, ending in 9012"*), and an `aria-live="polite"` region announcing reveal/hide events.
- **PWA & Offline Support (`public/sw.js`):**
  - Installable via `public/manifest.webmanifest` and 192px/512px PNG icons.
  - Pre-caches the app shell and Vite asset bundles on install.
  - Network-first caching for `GET /api/credentials.json` (`credentials-v1` cache), falling back to cached data when offline or returning `503` if uncached.
  - Live online/offline indicator in the header and an offline warning banner on the dashboard.
- **Internationalization (`i18next`):** English (`en`) and Hindi (`hi`) translations with persisted language selection (`localStorage`) and locale-aware date formatting.
- **Responsive Layout:** Adapts across mobile (single column, full-width actions), tablet (2 equal columns), and desktop (auto-fill grid) with uniform card heights.

## Getting Started

```bash
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build (enables Service Worker) |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run Vitest unit and component tests in watch mode |
| `npm test -- --run` | Run all Vitest suites once |

### Sandbox Query Switches

Append query parameters to simulate API states in the dashboard:

- `?mock=error` — Forces the error state with a Retry button.
- `?mock=empty` — Forces the empty state.

### Testing Offline & Installability

The Service Worker registers only in production builds (`import.meta.env.PROD`). To verify offline behavior:

1. Run `npm run build && npm run preview`.
2. Open the preview URL, sign in, and let credentials load once.
3. In Chrome DevTools, open **Network → Offline** and reload the page — cached credentials and the offline status banner will render.

## Project Structure

```text
public/
  api/credentials.json     # Static JSON mock API (GET /api/credentials.json)
  icons/                   # 192px & 512px PWA icons
  manifest.webmanifest     # Web App Manifest
  sw.js                    # Service Worker (shell + network-first credentials cache)
src/
  api/credentials.js       # Fetch wrapper with abort support and ?mock switches
  components/
    common/
      ui.jsx               # Consolidated stateless UX4G primitives (Alert, Button, Card, EmptyState, Icon, Input, Spinner)
      LanguageSwitcher.jsx # EN / HI language switcher
      SecureDataMask.jsx   # Timed reveal/mask component with ARIA live announcements
    __tests__/             # Component tests (AppHeader, DashboardView, SecureDataMask)
    AppHeader.jsx          # Navbar with online/offline status, language switcher, logout
    CredentialCard.jsx     # Semantic <article> card for each credential
    DashboardView.jsx      # Loading, Error, Empty, and Data views
    LoginView.jsx          # Sandbox sign-in form
  hooks/useOnlineStatus.js # Connectivity hook via useSyncExternalStore
  i18n/                    # i18next config and en/hi locale files
  state/                   # Auth & Credentials React Contexts and Providers
  utils/
    mask.js                # maskValue() and getLastChars()
    __tests__/mask.test.js # Masking edge-case tests
```

## Security Notes

- All credential data in `public/api/credentials.json` is synthetic sandbox data.
- Caching `/api/credentials.json` in Cache Storage stores the response on disk for offline availability; `AuthProvider` clears the `credentials-v1` cache on logout.
