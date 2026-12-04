import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'test',
  reporter: [['html', { outputFolder: 'playwright_report' }]],
  webServer: {
    command: 'node server.mjs',
    // server.mjs listens on VITE_APP_PUBLIC_PORT (default 8080); keep it in sync with the URL below
    env: { VITE_APP_PUBLIC_PORT: '8086' },
    url: 'http://localhost:8086/',
    timeout: 30 * 1000,
    // eslint-disable-next-line no-undef
    reuseExistingServer: !process.env.CI
  },
  use: {
    baseURL: 'http://localhost:8086/'
  }
});
