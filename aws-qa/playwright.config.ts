// AWS migration QA. Reports to TestDino with TESTDINO_TOKEN / TESTDINO_SERVER_URL from the workflow.
// many-failures.spec.ts runs only when MANY_FAILURES=1 (the "nightly" job, TC-1704).
import { defineConfig, devices } from '@playwright/test';

const manyFailures = process.env.MANY_FAILURES === '1';

export default defineConfig({
  testDir: './specs',
  testIgnore: manyFailures ? [] : [/many-failures\.spec\.ts/],
  fullyParallel: true,
  retries: 1,
  workers: 3,
  timeout: 60_000,
  expect: { timeout: 5_000 },
  use: {
    baseURL: 'https://storedemo.testdino.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  reporter: [['list'], ['@testdino/playwright', { token: process.env.TESTDINO_TOKEN, serverUrl: process.env.TESTDINO_SERVER_URL, tags: ['aws-qa'] }]],
});
