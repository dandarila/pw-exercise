import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';
require('dotenv').config();

export default defineConfig<TestOptions>({
  testDir: './tests',

  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    globalQaURL: 'https://globalsqa.com/demo-site/draganddrop/',
    baseURL: process.env.DEV === '1' ? 'http://localhost:4201':
    process.env.STAGING === '1' ? 'http://localhost:4300':
    'http://localhost:4200',

    trace: 'on-first-retry',
    video: {
      mode: 'off', 
      size: { width: 1920, height: 1080 }
    },
    extraHTTPHeaders: {
      'Authorization': `Token ${process.env.ACCESS_TOKEN}`
    }
  },

  projects: [
    {
      name: 'setup', testMatch: 'auth.setup.ts'
    }, 
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome']},
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: '.auth/user.json'},
      dependencies: ['setup']
    },
    { 
      name: 'pageObjectFullScreen', 
      testMatch: 'usePageObjects.spec.ts', 
      use: {
        viewport: { width: 1920, height: 1080 }
      }
    }
  ],

});
