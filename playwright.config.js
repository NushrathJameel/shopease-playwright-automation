// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  // Run tests sequentially
  fullyParallel: false,
  workers: 1,

  // Retry failed tests once
  retries: 1,

  // Generate HTML test report
  reporter: 'html',

  use: {
    // Capture screenshot when a test fails
    screenshot: 'only-on-failure',

    // Record trace when a test fails
    trace: 'retain-on-failure',
  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});

