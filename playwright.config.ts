import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.spec.ts',
  use: {
    baseURL: 'http://127.0.0.1:4398',
    channel: process.env.CHROME_CHANNEL || undefined,
    // Chrome would otherwise use the computer's language; german.spec.ts sets its own.
    locale: 'en-GB',
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'node e2e/serve.mjs',
    url: 'http://127.0.0.1:4398',
  },
})
