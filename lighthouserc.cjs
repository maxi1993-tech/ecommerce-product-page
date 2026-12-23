// Vitesse : trois mesures par page, la médiane compte. Un seuil ne baisse jamais sans décision.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('@playwright/test');

// Sous WSL, Lighthouse veut écrire dans un dossier Windows. On lui répond un dossier temporaire Linux.
if (os.release().toLowerCase().includes('microsoft')) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'speed-'));
  fs.writeFileSync(path.join(temp, 'wslpath'), `#!/bin/sh\necho '${temp}'\n`, { mode: 0o755 });
  process.env.PATH = `${temp}:${process.env.PATH}`;
}

// Sur le PC, la version légère du navigateur de Playwright : la complète plante dans le bac à sable de l'IA.
const onlyCategories = ['performance', 'accessibility', 'best-practices'];
const light = chromium
  .executablePath()
  .replace(/chromium-(\d+)/, 'chromium_headless_shell-$1')
  .replace(/chrome-(\w+)\/chrome$/, 'chrome-headless-shell-$1/chrome-headless-shell');
const chrome = process.env.CI
  ? { settings: { onlyCategories } }
  : { chromePath: light, settings: { onlyCategories, chromeFlags: '--no-sandbox' } };

module.exports = {
  ci: {
    collect: { staticDistDir: './src', numberOfRuns: 3, ...chrome },
    assert: {
      aggregationMethod: 'median',
      assertions: {
        'categories:performance': ['error', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 1 }],
        'categories:best-practices': ['error', { minScore: 1 }],
        'errors-in-console': 'error',
        'largest-contentful-paint': ['error', { maxNumericValue: 2500 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'total-blocking-time': ['error', { maxNumericValue: 200 }],
        'total-byte-weight': ['error', { maxNumericValue: 500000 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci/reports' },
  },
};
