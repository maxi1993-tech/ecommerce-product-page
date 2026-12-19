// Socle : la page de départ s'ouvre, sans ressource manquante ni erreur de console.
const { test, expect } = require('@playwright/test');

test('socle - la page s’ouvre sans erreur ni ressource manquante', async ({ page }) => {
  const problems = [];
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(`console : ${message.text()}`);
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} : ${response.url()}`);
  });

  await page.goto('/index.html');

  await expect(page.getByText('Fall Limited Edition Sneakers')).toBeVisible();
  expect(problems).toEqual([]);
});
