// Galerie de la fiche : miniatures sur ordinateur, flèches sur téléphone, image annoncée.
const { test, expect } = require('@playwright/test');

const ORANGE = 'rgb(255, 125, 26)';
const ALTS = [
  'Beige and white low-top sneaker on an orange backdrop, its ridged white sole shown behind',
  'Pair of sneakers on two pale stones behind a dry branch',
  'Sneaker balanced on two stones over a curled orange sheet',
  'Side view of the sneaker resting on stacked stones',
];

// Ouvre la page à la largeur voulue.
async function openAt(page, width) {
  await page.setViewportSize({ width, height: 900 });
  await page.goto('/index.html');
}

// La grande image : la première de la partie principale.
function largeImage(page) {
  return page.getByRole('main').getByRole('img').first();
}

// Les boutons de la liste des miniatures.
function thumbnailsOf(page) {
  return page.getByRole('list', { name: 'Product thumbnails' }).getByRole('button');
}

// Vérifie que la grande image est celle du numéro voulu, chargée, avec son texte.
async function expectShown(page, number) {
  const large = largeImage(page);
  await expect(large).toHaveAttribute('src', new RegExp(`image-product-${number}\\.jpg$`));
  await expect(large).toHaveAttribute('alt', ALTS[number - 1]);
  await expect(large).toHaveJSProperty('naturalWidth', 1000);
}

// Vérifie que la miniature du numéro voulu est la seule marquée.
async function expectMarked(page, number) {
  const buttons = thumbnailsOf(page);
  await expect(buttons).toHaveCount(4);
  for (let index = 0; index < 4; index += 1) {
    const button = buttons.nth(index);
    if (index === number - 1) {
      await expect(button).toHaveAttribute('aria-current', 'true');
      await expect(button).toHaveCSS('border-top-color', ORANGE);
      await expect(button.locator('img')).toHaveCSS('opacity', '0.25');
    } else {
      await expect(button).not.toHaveAttribute('aria-current');
      await expect(button).not.toHaveCSS('border-top-color', ORANGE);
      await expect(button.locator('img')).toHaveCSS('opacity', '1');
    }
  }
}

test('1 - à l’ouverture, seule la première miniature est marquée', async ({ page }) => {
  await openAt(page, 1440);
  await expectMarked(page, 1);
  const first = thumbnailsOf(page).first();
  for (const side of ['top', 'right', 'bottom', 'left']) {
    await expect(first).toHaveCSS(`border-${side}-width`, '2px');
    await expect(first).toHaveCSS(`border-${side}-style`, 'solid');
    await expect(first).toHaveCSS(`border-${side}-color`, ORANGE);
  }
  await expect(first).toHaveAccessibleName('Sneaker with its sole shown behind');
});

test('1 - à 1440 px, la photo de chaque miniature fait 88 px et s’aligne sur la grande image', async ({
  page,
}) => {
  await openAt(page, 1440);
  const buttons = thumbnailsOf(page);
  await expect(buttons).toHaveCount(4);
  const boxes = [];
  for (let index = 0; index < 4; index += 1) {
    const box = await buttons.nth(index).getByRole('img').boundingBox();
    expect(Math.abs(box.width - 88)).toBeLessThanOrEqual(0.5);
    expect(Math.abs(box.height - 88)).toBeLessThanOrEqual(0.5);
    boxes.push(box);
  }
  const large = await largeImage(page).boundingBox();
  expect(Math.abs(boxes[0].x - large.x)).toBeLessThanOrEqual(0.5);
  const lastRight = boxes[3].x + boxes[3].width;
  expect(Math.abs(lastRight - (large.x + large.width))).toBeLessThanOrEqual(0.5);
});

test('2 - un clic sur une miniature affiche son image et la marque', async ({ page }) => {
  await openAt(page, 1440);
  await expect(thumbnailsOf(page)).toHaveCount(4);
  for (const number of [2, 3, 4, 1]) {
    await thumbnailsOf(page)
      .nth(number - 1)
      .click();
    await page.mouse.move(0, 0);
    await expectShown(page, number);
    await expectMarked(page, number);
  }
});

test('3 - le survol d’une autre miniature la pâlit sans bordure', async ({ page }) => {
  await openAt(page, 1440);
  await expect(thumbnailsOf(page)).toHaveCount(4);
  const second = thumbnailsOf(page).nth(1);
  await second.hover();
  await expect(second.locator('img')).toHaveCSS('opacity', '0.5');
  await expect(second).not.toHaveCSS('border-top-color', ORANGE);
  const first = thumbnailsOf(page).first();
  await first.hover();
  await expect(first.locator('img')).toHaveCSS('opacity', '0.25');
});

test('4 - au clavier, Tab atteint les miniatures, Entrée et Espace choisissent', async ({
  page,
}) => {
  await openAt(page, 1440);
  const buttons = thumbnailsOf(page);
  await expect(buttons).toHaveCount(4);
  await buttons.first().focus();
  await page.keyboard.press('Shift+Tab');
  for (let index = 0; index < 4; index += 1) {
    await page.keyboard.press('Tab');
    await expect(buttons.nth(index)).toBeFocused();
    await expect(buttons.nth(index)).toHaveCSS('outline-style', 'solid');
    await expect(buttons.nth(index)).toHaveCSS('outline-width', '3px');
  }
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Enter');
  await expectShown(page, 2);
  await expect(buttons.nth(1)).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await expectShown(page, 3);
  await expect(buttons.nth(2)).toBeFocused();
});

test('5 - la flèche droite avance et revient à la première image', async ({ page }) => {
  await openAt(page, 375);
  const next = page.getByRole('button', { name: 'Next image' });
  for (const number of [2, 3, 4, 1]) {
    await next.click();
    await expectShown(page, number);
  }
});

test('6 - la flèche gauche va de la première image à la quatrième', async ({ page }) => {
  await openAt(page, 375);
  await page.getByRole('button', { name: 'Previous image' }).click();
  await expectShown(page, 4);
});

test('7 - les flèches ont un dessin de 12 px, un trait de 4 et un rond de 40 px', async ({
  page,
  request,
}) => {
  await openAt(page, 375);
  for (const name of ['Previous image', 'Next image']) {
    const button = page.getByRole('button', { name });
    const drawing = button.locator('img');
    await expect(drawing).toHaveCSS('height', '12px');
    const box = await button.boundingBox();
    expect([box.width, box.height]).toEqual([40, 40]);
    const file = await request.get(new URL(await drawing.getAttribute('src'), page.url()).href);
    expect(await file.text()).toContain('stroke-width="4"');
  }
});

test('8 - l’image choisie avec les flèches reste après élargissement', async ({ page }) => {
  await openAt(page, 375);
  const next = page.getByRole('button', { name: 'Next image' });
  await next.click();
  await next.click();
  await expectShown(page, 3);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.mouse.move(0, 0);
  await expectShown(page, 3);
  await expectMarked(page, 3);
});

test('9 - chaque changement est annoncé dans une zone invisible', async ({ page }) => {
  await openAt(page, 375);
  const status = page.getByRole('status');
  await expect(status).toHaveCount(1);
  await expect(status).toHaveText('');
  await page.getByRole('button', { name: 'Next image' }).click();
  await expect(status).toHaveText('Image 2 of 4');
  const box = await status.boundingBox();
  expect(box.width).toBeLessThanOrEqual(1);
  expect(box.height).toBeLessThanOrEqual(1);
  await page.getByRole('button', { name: 'Previous image' }).click();
  await expect(status).toHaveText('Image 1 of 4');
  await page.getByRole('button', { name: 'Previous image' }).click();
  await expect(status).toHaveText('Image 4 of 4');
  await page.setViewportSize({ width: 1440, height: 900 });
  await thumbnailsOf(page).nth(2).click();
  await expect(status).toHaveText('Image 3 of 4');
});

test('10 - la liste des miniatures a une puce vide, pas « none »', async ({ page }) => {
  await openAt(page, 1440);
  const list = page.getByRole('list', { name: 'Product thumbnails' });
  await expect(list.getByRole('listitem')).toHaveCount(4);
  await expect(list).toHaveCSS('list-style-type', '""');
  for (const item of await list.getByRole('listitem').all()) {
    await expect(item).toHaveCSS('list-style-type', '""');
  }
});
