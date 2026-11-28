import { defineConfig, devices } from '@playwright/test';

/**
 * Tests end-to-end en un navegador real (tests/e2e/*.spec.ts) contra el build de producción.
 * Usa el Chrome instalado en el sistema (sin descargar navegadores); para usar el Chromium de
 * Playwright: `bunx playwright install chromium` y `PW_CHANNEL=chromium bun run test:e2e`.
 */
const PORT = 4329;
const channel = process.env.PW_CHANNEL ?? 'chrome';

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: channel === 'chromium' ? undefined : channel,
  },
  projects: [
    { name: 'movil', use: { ...devices['Pixel 7'] } },
    { name: 'escritorio', use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: `bunx --bun astro preview --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
