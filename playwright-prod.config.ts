import { defineConfig, devices } from '@playwright/test';
import type { TestOptions } from './test-options';
require('dotenv').config();

export default defineConfig<TestOptions>({
  use: {
    globalQaURL: 'https://globalsqa.com/demo-site/draganddrop/',
    baseURL: 'http://localhost:4200',
  },

  projects: [
    {
      name: 'chromium'
    }
  ]
});

//run in terminal: npx playwright test --config=playwright-prod.config.ts