// Browser tests for the static site in src/, served locally without any build step.
const { createHash } = require('node:crypto');
const { defineConfig, devices } = require('@playwright/test');

// Chaque dossier et chaque partie a sa porte : deux contrôles en même temps ne testent jamais la page de l’autre.
const part = process.env.TEST_PART ?? 'test';
const port =
  20000 + (createHash('sha256').update(`${__dirname} ${part}`).digest().readUInt16BE() % 20000);

module.exports = defineConfig({
  testDir: 'tests/browser',
  outputDir: `test-results/${part}`,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: `python3 -m http.server ${port} --bind 127.0.0.1 --directory src`,
    url: `http://127.0.0.1:${port}/index.html`,
    reuseExistingServer: false,
    stderr: 'ignore', // une ligne par fichier demandé, qui cacherait la vraie faute
  },
});
