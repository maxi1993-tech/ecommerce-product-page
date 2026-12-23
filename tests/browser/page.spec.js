// Contrôles valables pour toute version de la page : accessibilité, débordement, clavier.
const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const widths = [320, 375, 1440];

for (const width of widths) {
  test(`accessibilité - aucune faute à ${width} px`, { tag: '@a11y' }, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/index.html');
    const { violations, passes } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(passes.length).toBeGreaterThan(0);
    expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
      [],
    );
  });

  test(`débordement - rien ne dépasse à ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/index.html');
    const extra = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(extra, 'pixels qui dépassent à droite').toBeLessThanOrEqual(0);
  });
}

test('clavier - Tab atteint chaque élément actif, avec un contour visible', async ({ page }) => {
  await page.goto('/index.html');
  const expected = await page
    .locator('a[href], button:not([disabled]), input:not([disabled]), summary, [tabindex="0"]')
    .filter({ visible: true })
    .count();
  expect(expected, 'éléments actifs sur la page').toBeGreaterThan(0);
  const reached = new Set();
  for (let i = 0; i < expected; i += 1) {
    await page.keyboard.press('Tab');
    const focus = await page.evaluate(() => {
      const element = document.activeElement;
      const style = getComputedStyle(element);
      element.dataset.reached ??= String(document.querySelectorAll('[data-reached]').length);
      const visible =
        (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) ||
        style.boxShadow !== 'none';
      return { id: element.dataset.reached, name: element.outerHTML.slice(0, 80), visible };
    });
    expect(focus.visible, `contour absent sur ${focus.name}`).toBe(true);
    reached.add(focus.id);
  }
  expect(reached.size, 'éléments atteints avec Tab').toBe(expected);
});
