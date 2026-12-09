import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.SMOKE_BASE_URL ?? 'http://127.0.0.1:3201';
const localProductionServer = process.env.SMOKE_BASE_URL ? undefined : {
  command: 'npx next start -p 3201 -H 127.0.0.1',
  url: baseURL,
  reuseExistingServer: !process.env.CI,
  timeout: 120_000,
};

export default defineConfig({
  testDir: './e2e',
  testMatch: 'smoke.spec.ts',
  fullyParallel: false,
  reporter: 'list',
  timeout: 300_000,
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium-production-smoke', use: { ...devices['Desktop Chrome'] } }],
  webServer: localProductionServer,
});
