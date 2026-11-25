import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  use: {
    baseURL: 'http://127.0.0.1:4321',
    // Edge por defecto; en otros sistemas: PW_CHANNEL=chrome npm run qa
    channel: process.env.PW_CHANNEL ?? 'msedge',
    colorScheme: 'light',
    reducedMotion: 'no-preference',
    viewport: { width: 1280, height: 900 },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
