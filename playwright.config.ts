import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  //retries: process.env.CI ? 2 : 1,
  workers: 2,
  reporter: [
    ['html'],
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    // Go directly to the mobile subdomain — avoids the desktop→mobile redirect
    baseURL: 'https://m.twitch.tv',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    actionTimeout: 20_000,
    navigationTimeout: 45_000,
  },
  projects: [
    {
      name: 'mobile-chrome',
      use: {
        /**
         * Chrome Mobile emulation using Pixel 5 device profile.
         * Matches the "Correct version (Chrome with Mobile emulation)" screenshot
         * shown in the assignment PDF.
         */
        ...devices['Pixel 5'],
        browserName: 'chromium',
        // Use installed Chrome if available; falls back to bundled Chromium
        channel: 'chrome',
        viewport: { width: 393, height: 851 },
        deviceScaleFactor: 2.75,
        isMobile: true,
        hasTouch: true,
        userAgent:
          'Mozilla/5.0 (Linux; Android 11; Pixel 5) ' +
          'AppleWebKit/537.36 (KHTML, like Gecko) ' +
          'Chrome/124.0.0.0 Mobile Safari/537.36',
        launchOptions: {
          args: [
            '--disable-blink-features=AutomationControlled',
            '--disable-infobars',
            '--no-sandbox',
            '--autoplay-policy=no-user-gesture-required',
          ],
        },
      },
    },
  ],
  outputDir: 'test-results/',
});