import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env.config';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 4 : 2,
  timeout: 30000,
  expect: { timeout: 10000 },

  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        detail: true,
        outputFolder: 'allure-results',
        suiteTitle: false,
      },
    ],
  ],

  use: {
    baseURL: ENV.baseURL,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 15000,
  },

  projects: [
    {
      name: 'chromium',
      testDir: './tests/web',
      use: { ...devices['Desktop Chrome'] },
    },
    // The api and db projects never open a page, so they do not launch a browser.
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL: ENV.api.baseURL },
    },
    {
      name: 'db',
      testDir: './tests/db',
    },
  ],
});
