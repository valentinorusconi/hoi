import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4399'

// Serve the exact Pages artifact, without an API or a fallback for missing asset paths.
export default defineConfig({
  testMatch: 'pages.test.ts',
  use: { baseURL, channel: process.env.CHROME_CHANNEL || undefined, locale: 'en-GB', reducedMotion: 'reduce' },
  webServer: {
    command: 'python3 -m http.server 4399 --bind 127.0.0.1 --directory ../build/pages',
    url: baseURL,
    stderr: 'ignore',
  },
})
