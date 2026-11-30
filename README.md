# Credential Wallet PWA

A responsive, accessible **Verifiable Credential Wallet** Progressive Web App built with **Vite 8**, **React 19** (JavaScript), and **UX4G**. It displays 8 sandbox digital credentials (Aadhaar, PAN Card, eKYC Profile, Driving Licence, Passport, Voter ID, ABHA Health ID, and Vehicle RC) with auto-masking sensitive fields, URL-synced resilience state tabs, offline Service Worker caching, and English/Hindi localization.

## Features

- **Sandbox Authentication (`AuthProvider` / `LoginView`):** Single-credential sign-in verified via Web Crypto SHA-256 (`ALLOWED_CREDENTIAL_HASH`, overridable with `VITE_AUTH_HASH` at build time) so no plaintext credentials ship in the bundle or DOM. Tab-scoped session stored in `sessionStorage` with accessible form validation (`aria-invalid`, `aria-describedby`, `role="alert"`, focus-on-first-error). Logging out discards credentials state and deletes the offline `credentials-v1` cache.
- **Masked Sensitive Data (`SecureDataMask`):** Sensitive credential numbers are masked by default (e.g., `XXXX-XXXX-9012`), preserving separators. Clicking or activating **Tap to Reveal** copies the value into local state, displays a 10-second countdown progress bar, and automatically clears it back to `null` after 10 seconds (or immediately on **Hide** / unmount).
- **WCAG 2.2 AA Accessibility:** Skip-to-main-content link, native `<button>` controls with `aria-pressed` and `aria-controls`, arrow-key `tablist` navigation, descriptive masked `aria-label` text (e.g., *"Aadhaar number, hidden, ending in 9012"*), `aria-live="polite"` announcements, `prefers-reduced-motion`, `forced-colors` support, and 32×32px minimum touch targets.
- **PWA & Offline Support (`public/sw.js`):**
  - Installable via `public/manifest.webmanifest` and 192px/512px PNG icons (relative paths compatible with subpath hosting such as GitHub Pages).
  - Pre-caches the app shell and Vite asset bundles on install.
  - Network-first caching for `GET /api/credentials` (`credentials-v1` cache), serving the last cached credential list when offline (or returning `503` if uncached).
  - Live online/offline indicator in the header and an isolated offline warning banner on the dashboard.
- **Internationalization (`i18next`):** English (`en`) and Hindi (`hi`) translations with persisted language selection (`localStorage`), synced `document.title` / `lang`, and cached locale-aware date formatting.
- **Responsive Layout:** Adapts across mobile (single column, full-width actions), tablet (2 equal columns), and desktop (auto-fill grid) with uniform card heights and 8 distinct UX4G color accents.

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

### Simulating Dashboard States

Use the **Normal / Error / Empty** tabs in the dashboard (which sync automatically with the URL) or append query parameters directly:

- `?mock=error` — Forces the error state with a Retry button.
- `?mock=empty` — Forces the empty state.

### Testing Offline & Installability

The Service Worker registers only in production builds (`import.meta.env.PROD`). To verify offline behavior:

1. Run `npm run build && npm run preview`.
2. Open the preview URL, sign in, and let the page load once.
3. In Chrome DevTools, open **Network → Offline** and reload the page — the cached app shell, bundled credentials, and offline status banner will render.

## Project Structure

```text
.github/workflows/
  deploy.yml               # GitHub Pages CI/CD build & deploy workflow
public/
  api/credentials          # Static JSON mock API (GET /api/credentials, 8 sandbox items)
  icons/                   # 192px & 512px PWA icons
  manifest.webmanifest     # Web App Manifest (relative paths)
  sw.js                    # Service Worker (app shell + network-first GET /api/credentials cache)
src/
  config.js                # Shared endpoint, cache name, storage keys & SHA-256 auth hash
  index.css                # Shared global & accessibility styles
  api/credentials.js       # GET /api/credentials fetch wrapper with abortable delay & mock modes
  components/
    common/
      ui.jsx               # Consolidated stateless UX4G primitives (Alert, Button, Card, EmptyState, Icon, Input, Spinner)
      LanguageSwitcher.jsx # EN / HI language switcher
      SecureDataMask.jsx   # Timed reveal/mask component with ARIA live announcements (+ SecureDataMask.css)
    __tests__/             # Component tests (SecureDataMask)
    AppHeader.jsx          # Navbar with online/offline status, language switcher, logout (+ AppHeader.css)
    CardHologram.jsx       # Per-credential iridescent SVG security hologram watermark
    CredentialCard.jsx     # Semantic <article> card with 8 color accents (+ CredentialCard.css)
    DashboardView.jsx      # URL-synced StateTabs, Loading/Error/Empty/Data views (+ DashboardView.css)
    LoginView.jsx          # Sandbox sign-in form (+ LoginView.css)
  hooks/useOnlineStatus.js # Connectivity hook via useSyncExternalStore
  i18n/                    # i18next config and en/hi locale files
  state/                   # Auth & Credentials React Contexts and Providers
  utils/helpers.js         # maskValue, getLastChars, cached formatDate, safe storage, sha256Hex
```

## Security Notes

- All credential data in `public/api/credentials` is synthetic sandbox data.
- Caching `GET /api/credentials` in Cache Storage stores the last known response on disk for offline availability; `AuthProvider` clears `credentials-v1` on logout.
- Login verifies credentials against a SHA-256 hash (`VITE_AUTH_HASH` override supported) so no plaintext credentials are stored in source or production bundles.
