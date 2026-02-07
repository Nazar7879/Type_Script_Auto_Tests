import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [['html', { open: 'on-failure' }]],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});
