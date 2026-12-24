// Fiche produit : en-tête, produit, prix, images et menu du téléphone.
const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const LINKS = ['Collections', 'Men', 'Women', 'About', 'Contact'];
const ORANGE = 'rgb(255, 125, 26)';

// Ouvre la page à la largeur voulue.
async function openAt(page, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/index.html');
}

// Décrit l'élément qui a le focus : son nom lisible et son contour.
function focused(page) {
  return page.evaluate(() => {
    const element = document.activeElement;
    const style = getComputedStyle(element);
    return {
      name:
        element.getAttribute('aria-label') ??
        element.querySelector('img')?.alt ??
        element.textContent.trim(),
      outlined: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0,
    };
  });
}

test('1 - l’onglet affiche le nom du produit', async ({ page }) => {
  await openAt(page, 1440);
  await expect(page).toHaveTitle('Fall Limited Edition Sneakers | Sneaker Company');
});

test('2 - l’en-tête montre le logo, le panier et l’avatar', async ({ page }) => {
  await openAt(page, 1440);
  const header = page.getByRole('banner');
  await expect(header.getByRole('img', { name: 'sneakers', exact: true })).toBeVisible();
  await expect(header.getByRole('button', { name: 'Cart', exact: true })).toBeVisible();
  await expect(header.getByRole('img', { name: 'Your profile' })).toBeVisible();
});

for (const width of [800, 1000]) {
  test(`2 - à ${width} px avec le texte à 200 %, l’en-tête reste entier`, async ({ page }) => {
    await openAt(page, width);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    const header = page.getByRole('banner');
    await expect(header.getByRole('img', { name: 'sneakers', exact: true })).toHaveCSS(
      'width',
      '138px',
    );
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'la page dépasse en largeur').toBeLessThanOrEqual(0);
    await expect(header.getByRole('button', { name: 'Cart', exact: true })).toBeInViewport({
      ratio: 1,
    });
    await expect(header.getByRole('img', { name: 'Your profile' })).toBeInViewport({ ratio: 1 });
  });
}

test('3 - la navigation montre les cinq liens une fois, dans l’ordre', async ({ page }) => {
  await openAt(page, 1440);
  const nav = page.getByRole('navigation');
  await expect(nav.getByRole('link')).toHaveText(LINKS);
  for (const name of LINKS) {
    await expect(page.getByRole('link', { name, exact: true })).toHaveCount(1);
    await expect(page.getByRole('link', { name, exact: true })).toBeVisible();
  }
});

test('4 - un seul titre principal, la marque avant et la description exacte', async ({ page }) => {
  await openAt(page, 1440);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Fall Limited Edition Sneakers');
  await expect(page.getByRole('main')).toContainText(
    'Sneaker Company Fall Limited Edition Sneakers',
  );
  await expect(
    page.getByText(
      'These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.',
      { exact: true },
    ),
  ).toBeVisible();
});

test('5 - le prix, la remise et l’ancien prix barré', async ({ page }) => {
  await openAt(page, 1440);
  await expect(page.getByText('$125.00', { exact: true })).toBeVisible();
  await expect(page.getByText('50%', { exact: true })).toBeVisible();
  const oldPrice = page.getByText('$250.00', { exact: true });
  await expect(oldPrice).toBeVisible();
  await expect(oldPrice).toHaveCSS('text-decoration-line', 'line-through');
});

test('6 - la grande image est décrite et quatre miniatures la suivent', async ({ page }) => {
  await openAt(page, 1440);
  const large = page.getByRole('main').getByRole('img').first();
  await expect(large).toHaveAttribute('alt', /sneaker/i);
  await expect(large).not.toHaveAttribute('alt', /\.(jpg|png)|image-product/i);
  const thumbnails = page.getByRole('list', { name: 'Product thumbnails' }).getByRole('img');
  await expect(thumbnails).toHaveCount(4);
  const largeBox = await large.boundingBox();
  for (const thumbnail of await thumbnails.all()) {
    await expect(thumbnail).toBeVisible();
    expect((await thumbnail.boundingBox()).y).toBeGreaterThan(largeBox.y + largeBox.height);
  }
});

test('6 - la grande image est carrée sur ordinateur et en 5/4 sur téléphone', async ({ page }) => {
  for (const [width, ratio] of [
    [1440, 1],
    [375, 5 / 4],
  ]) {
    await openAt(page, width);
    const large = page.getByRole('main').getByRole('img').first();
    await expect(large).toBeVisible();
    const box = await large.boundingBox();
    expect(box.width / box.height, `rapport à ${width} px`).toBeCloseTo(ratio, 2);
  }
});

test('7 - le survol de « Women » fait apparaître un trait orange', async ({ page }) => {
  await openAt(page, 1440);
  const women = page.getByRole('link', { name: 'Women', exact: true });
  await expect(women).toBeVisible();
  await expect(women).not.toHaveCSS('border-bottom-color', ORANGE);
  await women.hover();
  await expect(women).toHaveCSS('border-bottom-color', ORANGE);
  await expect(women).toHaveCSS('border-bottom-style', 'solid');
  await expect(women).not.toHaveCSS('border-bottom-width', '0px');
});

test('8 - Tab parcourt le logo, les liens puis le panier avec un contour', async ({ page }) => {
  await openAt(page, 1440);
  await expect(page.getByRole('button', { name: 'Cart', exact: true })).toBeVisible();
  for (const name of ['sneakers', ...LINKS, 'Cart']) {
    await page.keyboard.press('Tab');
    expect(await focused(page)).toEqual({ name, outlined: true });
  }
});

test('9 - sur téléphone les liens sont cachés derrière un bouton', async ({ page }) => {
  await openAt(page, 375);
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
  for (const name of LINKS) {
    await expect(page.getByRole('link', { name, exact: true })).toBeHidden();
  }
});

test('10 - le menu du téléphone s’ouvre et se ferme au clic et au clavier', async ({ page }) => {
  await openAt(page, 375);
  const opener = page.getByRole('button', { name: 'Open menu' });
  const closer = page.getByRole('button', { name: 'Close menu' });
  const menu = page.getByRole('dialog');
  await expect(opener).toBeVisible();

  await opener.click();
  await expect(menu.getByRole('link')).toHaveText(LINKS);
  const box = await menu.boundingBox();
  expect(box.x).toBe(0);
  expect(box.width).toBeLessThan(375);
  const shade = await menu.evaluate(
    (element) => getComputedStyle(element, '::backdrop').backgroundColor,
  );
  expect(shade).toBe('rgba(0, 0, 0, 0.75)');
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press('Tab');
    const outside = await menu.evaluate(
      (element) =>
        document.activeElement !== document.body && !element.contains(document.activeElement),
    );
    expect(outside, 'focus sorti du menu').toBe(false);
  }
  await closer.click();
  await expect(menu).toBeHidden();
  await expect(opener).toBeFocused();

  await page.keyboard.press('Enter');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(opener).toBeFocused();
});

test('11 - la police du site sert le titre, sans autre site', async ({ page, baseURL }) => {
  const requests = [];
  page.on('request', (request) => requests.push(request.url()));
  await openAt(page, 1440);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS('font-family', /Kumbh Sans/);
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => `${face.family.replaceAll('"', '')} ${face.weight}`),
  );
  expect(loaded).toContain('Kumbh Sans 700');
  expect(requests).toContain(`${baseURL}/fonts/kumbh-sans-700.woff2`);
  expect(requests.filter((url) => !url.startsWith(baseURL))).toEqual([]);
});

test('12 - le pied de page signe la page et prévient que la boutique est fictive', async ({
  page,
}) => {
  await openAt(page, 1440);
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('Coded by maxi1993-tech');
  await expect(footer).toContainText('Demo store: the product and the links are fictional.');
  await expect(footer.getByRole('link', { name: 'maxi1993-tech' })).toHaveAttribute(
    'href',
    'https://github.com/maxi1993-tech',
  );
  await expect(page.getByText('Your Name Here')).toHaveCount(0);
});

test('13 - menu ouvert, axe ne trouve aucune faute', { tag: '@a11y' }, async ({ page }) => {
  await openAt(page, 375);
  const opener = page.getByRole('button', { name: 'Open menu' });
  await expect(opener).toBeVisible();
  await opener.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const { violations, passes } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(passes.length).toBeGreaterThan(0);
  expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
});
