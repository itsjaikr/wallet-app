import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const CREDENTIALS_FILE = path.resolve(import.meta.dirname, 'src/state/credentials.json')

/** Serves src/state/credentials.json at <base>api/credentials.json in dev and emits it in build. */
function mockCredentialsApi() {
  return {
    name: 'mock-credentials-api',
    configureServer(server) {
      server.middlewares.use(`${server.config.base}api/credentials.json`, (_req, res) => {
        res.setHeader('Content-Type', 'application/json')
        res.end(fs.readFileSync(CREDENTIALS_FILE))
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'api/credentials.json',
        source: fs.readFileSync(CREDENTIALS_FILE, 'utf8'),
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/wallet-app/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), mockCredentialsApi()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
})
