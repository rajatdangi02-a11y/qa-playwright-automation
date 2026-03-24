// @ts-check
require('dotenv').config();
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* ❗ Disable parallel execution (important for demo sites like Herokuapp) */
  workers: 1,

  /* Keep reporter */
  reporter: 'html',

  /* Shared settings */
  use: {
    trace: 'on-first-retry',
  },

  /* Browser projects */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  testIgnore: ['**/demo/**'],

});