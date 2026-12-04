import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'test',
  reporter: [['html', { outputFolder: 'playwright_report' }]],
  use: {
    baseURL: 'https://bayerncloud.digital/'
  }
});
