// Achat : choisir une quantité, l'ajouter au panier et lire la pastille de l'icône.
const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const ORANGE = 'rgb(255, 125, 26)';
const DARK = 'rgb(29, 32, 37)';

// Ouvre la page à la largeur voulue.
async function openAt(page, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/index.html');
}

// Le bouton du panier, dans l'en-tête.
const cartButton = (page) => page.getByRole('banner').getByRole('button', { name: /^Cart/ });
const increase = (page) => page.getByRole('button', { name: 'Increase quantity' });
const decrease = (page) => page.getByRole('button', { name: 'Decrease quantity' });
const addButton = (page) => page.getByRole('button', { name: 'Add to cart' });

// Le nombre du sélecteur, avec son libellé caché.
const quantity = (page) => page.getByText('Quantity:').locator('..');

// La pastille : le nombre écrit sur le bouton du panier.
const badge = (page) => cartButton(page).getByText(/^\d+$/);

// Choisit la quantité voulue, en partant de 0.
async function choose(page, count) {
  for (let index = 0; index < count; index += 1) await increase(page).click();
  await expect(quantity(page)).toHaveText(`Quantity: ${count}`);
}

// Ajoute au panier la quantité voulue.
async function add(page, count) {
  await choose(page, count);
  await addButton(page).click();
}

// Vérifie le nombre de la pastille et le nom du bouton du panier.
async function expectCart(page, count) {
  await expect(badge(page)).toBeVisible();
  await expect(badge(page)).toHaveText(String(count));
  await expect(cartButton(page)).toHaveAccessibleName(
    `Cart, ${count} ${count === 1 ? 'item' : 'items'}`,
  );
}

// Vérifie qu'aucune pastille ne se voit : ni nombre, ni rond orange vide.
async function expectNoBadge(page) {
  await expect(cartButton(page)).toHaveText('');
  const dots = await cartButton(page).evaluate(
    (button, orange) =>
      [...button.querySelectorAll('*')].filter(
        (node) => node.checkVisibility() && getComputedStyle(node).backgroundColor === orange,
      ).length,
    ORANGE,
  );
  expect(dots).toBe(0);
  await expect(cartButton(page)).toHaveAccessibleName('Cart');
}

// La place d'un élément, une fois sûr qu'il se voit.
async function boxOf(locator) {
  await expect(locator).toBeVisible();
  return locator.boundingBox();
}

test('1 - au chargement, la quantité est 0, sans pastille, et ne descend pas sous 0', async ({
  page,
}) => {
  await openAt(page, 1440);
  await expect(quantity(page)).toHaveText('Quantity: 0');
  await expectNoBadge(page);
  await decrease(page).click();
  await expect(quantity(page)).toHaveText('Quantity: 0');
  await increase(page).click();
  await expect(quantity(page)).toHaveText('Quantity: 1');
});

test('2 - les clics rapides comptent tous et − retire 1', async ({ page }) => {
  await openAt(page, 1440);
  await increase(page).click();
  await increase(page).dblclick();
  await expect(quantity(page)).toHaveText('Quantity: 3');
  await decrease(page).click();
  await expect(quantity(page)).toHaveText('Quantity: 2');
});

test('3 - ajouter 3 montre 3 sur le panier et remet la quantité à 0', async ({ page }) => {
  await openAt(page, 1440);
  await add(page, 3);
  await expectCart(page, 3);
  await expect(quantity(page)).toHaveText('Quantity: 0');
});

test('4 - les ajouts s’additionnent, et un seul article se dit au singulier', async ({ page }) => {
  await openAt(page, 1440);
  await add(page, 3);
  await add(page, 2);
  await expectCart(page, 5);
  await page.reload();
  await add(page, 1);
  await expectCart(page, 1);
});

test('5 - avec la quantité 0, « Add to cart » ne change rien', async ({ page }) => {
  await openAt(page, 1440);
  await addButton(page).click();
  await expectNoBadge(page);
  await add(page, 3);
  await expectCart(page, 3);
  await addButton(page).click();
  await expectCart(page, 3);
});

test('6 - un double-clic sur « Add to cart » n’ajoute qu’une fois', async ({ page }) => {
  await openAt(page, 1440);
  await add(page, 3);
  await choose(page, 2);
  await addButton(page).dblclick();
  await expectCart(page, 5);
});

test('7 - au clavier, les boutons agissent et gardent le focus', async ({ page }) => {
  await openAt(page, 1440);
  // Appuie sur la touche, le bouton ayant le focus, et vérifie qu'il le garde.
  const press = async (button, key) => {
    await button.focus();
    await page.keyboard.press(key);
    await expect(button).toBeFocused();
  };
  await press(increase(page), 'Enter');
  await press(increase(page), 'Space');
  await expect(quantity(page)).toHaveText('Quantity: 2');
  await press(decrease(page), 'Enter');
  await expect(quantity(page)).toHaveText('Quantity: 1');
  await press(addButton(page), 'Space');
  await expectCart(page, 1);
  await press(increase(page), 'Enter');
  await press(decrease(page), 'Enter');
  await expect(quantity(page)).toHaveText('Quantity: 0');
  await expect(decrease(page)).toBeFocused();
});

for (const width of [375, 1440]) {
  test(`8 - à ${width} px, la pastille est à sa place sur l’icône`, async ({ page }) => {
    await openAt(page, width);
    await add(page, 3);
    const pill = await boxOf(badge(page));
    const icon = await boxOf(cartButton(page).locator('img'));
    for (const [what, found, wanted] of [
      ['largeur', pill.width, 19],
      ['hauteur', pill.height, 13],
      ['décalage à droite', pill.x - icon.x, 9],
      ['milieu sous le haut de l’icône', pill.y + pill.height / 2 - icon.y, 0],
    ]) {
      expect(Math.abs(found - wanted), `${what} : ${found}`).toBeLessThanOrEqual(2);
    }
  });
}

test('9 - la pastille, + et − ont leurs couleurs, orange au survol', async ({ page }) => {
  await openAt(page, 1440);
  await add(page, 3);
  await expect(badge(page)).toHaveCSS('color', DARK);
  await expect(badge(page)).toHaveCSS('background-color', ORANGE);
  for (const button of [increase(page), decrease(page)]) {
    await page.mouse.move(0, 0);
    const drawing = button.locator('svg path');
    await expect(drawing).toHaveCSS('fill', DARK);
    await button.hover();
    await expect(drawing).toHaveCSS('fill', ORANGE);
    await expect(button).toHaveCSS('opacity', '1');
  }
});

for (const size of ['100%', '200%']) {
  test(`10 - à 320 px avec le texte à ${size}, la pastille 100 tient dans l’en-tête`, async ({
    page,
  }) => {
    await openAt(page, 320);
    await page.addStyleTag({ content: `html { font-size: ${size} }` });
    await increase(page).click();
    await expect(quantity(page)).toHaveText('Quantity: 1');
    await increase(page).evaluate((button) => {
      for (let index = 1; index < 100; index += 1) button.click();
    });
    await expect(quantity(page)).toHaveText('Quantity: 100');
    await addButton(page).click();
    await expectCart(page, 100);
    // Le clic a pu faire défiler la page : revenir à l'en-tête avant de regarder la pastille.
    await badge(page).scrollIntoViewIfNeeded();
    await expect(badge(page)).toBeInViewport({ ratio: 1 });
    const hidden = await badge(page).evaluate((node) => node.scrollWidth - node.clientWidth);
    expect(hidden, 'le nombre est coupé').toBeLessThanOrEqual(0);
    const pill = await boxOf(badge(page));
    const avatar = await boxOf(page.getByRole('img', { name: 'Your profile' }));
    const apart =
      pill.x + pill.width < avatar.x ||
      avatar.x + avatar.width < pill.x ||
      pill.y + pill.height < avatar.y ||
      avatar.y + avatar.height < pill.y;
    expect(apart, 'la pastille touche l’avatar').toBe(true);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, 'la page dépasse en largeur').toBeLessThanOrEqual(0);
  });
}

test('11 - la quantité et l’ajout sont annoncés', async ({ page }) => {
  await openAt(page, 375);
  const live = page.locator('[aria-live="polite"]');
  const counter = live.filter({ hasText: 'Quantity:' });
  const announcement = live.filter({ hasNotText: 'Quantity:' });
  await expect(counter).toHaveText('Quantity: 0');
  await expect(announcement).toHaveCount(1);
  await expect(announcement).toHaveText('');
  await add(page, 3);
  await expect(announcement).toHaveText('3 items in cart');
  const box = await announcement.boundingBox();
  expect(box.width).toBeLessThanOrEqual(1);
  expect(box.height).toBeLessThanOrEqual(1);
  await add(page, 2);
  await expect(announcement).toHaveText('5 items in cart');
  await page.reload();
  await add(page, 1);
  await expect(announcement).toHaveText('1 item in cart');
});

for (const width of [375, 1440]) {
  test(
    `12 - à ${width} px avec 3 articles, axe ne trouve aucune faute`,
    { tag: '@a11y' },
    async ({ page }) => {
      await openAt(page, width);
      await add(page, 3);
      await expectCart(page, 3);
      const { violations, passes } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(passes.length).toBeGreaterThan(0);
      expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual(
        [],
      );
    },
  );
}
