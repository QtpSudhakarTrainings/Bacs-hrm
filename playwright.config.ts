// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';   // copies HRM_USERNAME and HRM_PASSWORD from .env into process.env

if (!process.env.HRM_USERNAME || !process.env.HRM_PASSWORD) {
  throw new Error('Create a .env file with HRM_USERNAME and HRM_PASSWORD (see .env.example)');
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  timeout: 60_000,                  // the HRM server can be slow to wake up
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: true, suiteTitle: true }],   // Day 5
  ],
  use: {
    baseURL: process.env.HRM_BASE_URL || 'https://qtpsudhakar-stage-vibetestq-hrm.up.railway.app',   // CI sets HRM_BASE_URL
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 60_000,
  },
  projects: [
    // Day 4: log in once and save the session
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: '.auth/admin.json' },
      dependencies: ['setup'],
    },
  ],
});
