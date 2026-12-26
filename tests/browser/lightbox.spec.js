// Galerie en grand, sur ordinateur : ouverture, choix de l'image, fermeture, clavier et aspect.
const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');

const ORANGE = 'rgb(255, 125, 26)';
const WHITE = 'rgb(255, 255, 255)';
const DARK = 'rgb(29, 32, 38)';
const ALTS = [
  'Beige and white low-top sneaker on an orange backdrop, its ridged white sole shown behind',
  'Pair of sneakers on two pale stones behind a dry branch',
  'Sneaker balanced on two stones over a curled orange sheet',
  'Side view of the sneaker resting on stacked stones',
];

// Ouvre la page à la taille voulue.
async function openAt(page, width, height = 900) {
  await page.setViewportSize({ width, height });
  await page.goto('/index.html');
}

// La galerie ouverte en grand.
const gallery = (page) => page.getByRole('dialog', { name: 'Image gallery' });

// Le bouton posé sur la grande image de la page.
const enlargeButton = (page) => page.getByRole('button', { name: 'Enlarge image' });

// La grande image : la première de la partie principale.
const pageImage = (page) => page.getByRole('main').getByRole('img').first();

// Les miniatures de la page.
const pageThumbnails = (page) =>
  page.getByRole('list', { name: 'Product thumbnails' }).getByRole('button');

// Les miniatures de la galerie.
const galleryThumbnails = (page) =>
  gallery(page).getByRole('list', { name: 'Gallery thumbnails' }).getByRole('button');

// La grande image de la galerie : l’image de la fenêtre qui n’est pas dans un bouton.
const galleryImage = (page) => gallery(page).locator(':not(button) > img');

// Ouvre la galerie par un clic sur la grande image.
async function openGallery(page) {
  await expect(enlargeButton(page)).toBeVisible();
  await enlargeButton(page).click();
  await expect(gallery(page)).toBeVisible();
}

// Vérifie que l'image donnée est celle du numéro voulu, chargée, avec son texte.
async function expectPicture(image, number) {
  await expect(image).toHaveAttribute('src', new RegExp(`image-product-${number}\\.jpg$`));
  await expect(image).toHaveAttribute('alt', ALTS[number - 1]);
  await expect(image).toHaveJSProperty('naturalWidth', 1000);
}

// Vérifie que la miniature du numéro voulu est la seule marquée.
async function expectMarked(buttons, number) {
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

// Vérifie l'image et la miniature marquée dans la galerie, la souris écartée.
async function expectGalleryShows(page, number) {
  await page.mouse.move(0, 0);
  await expectPicture(galleryImage(page), number);
  await expectMarked(galleryThumbnails(page), number);
}

test('1 - un clic sur la grande image, au centre ou au coin, ouvre la galerie', async ({
  page,
}) => {
  await openAt(page, 1440);
  await expect(enlargeButton(page)).toBeVisible();
  await expect(gallery(page)).toBeHidden();
  const box = await pageImage(page).boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await expect(gallery(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(gallery(page)).toBeHidden();
  await page.mouse.click(box.x + box.width - 20, box.y + box.height - 20);
  await expect(gallery(page)).toBeVisible();
});

test('2 - la galerie s’ouvre sur l’image affichée par la page', async ({ page }) => {
  await openAt(page, 1440);
  await pageThumbnails(page).nth(2).click();
  await openGallery(page);
  await expectGalleryShows(page, 3);
});

test('3 - dans la galerie, les flèches tournent à partir de la miniature choisie', async ({
  page,
}) => {
  await openAt(page, 1440);
  await openGallery(page);
  await galleryThumbnails(page).nth(2).click();
  await expectGalleryShows(page, 3);
  for (const [name, numbers] of [
    ['Next image', [4, 1, 2]],
    ['Previous image', [1, 4]],
  ]) {
    for (const number of numbers) {
      await gallery(page).getByRole('button', { name }).click();
      await expectGalleryShows(page, number);
    }
  }
});

test('4 - dans la galerie, un clic sur une miniature affiche son image', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  for (const number of [2, 3, 4, 1]) {
    await galleryThumbnails(page)
      .nth(number - 1)
      .click();
    await expectGalleryShows(page, number);
  }
});

test('5 - la croix ferme la galerie et la page garde l’image choisie', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  await expectPicture(galleryImage(page), 1);
  await gallery(page).getByRole('button', { name: 'Next image' }).click();
  await gallery(page).getByRole('button', { name: 'Close' }).click();
  await expect(gallery(page)).toBeHidden();
  await expectPicture(pageImage(page), 2);
  await expectMarked(pageThumbnails(page), 2);
  await expect(enlargeButton(page)).toBeFocused();
});

test('6 - au clavier, Entrée et Espace ouvrent, Échap ferme et rend le focus', async ({ page }) => {
  await openAt(page, 1440);
  await expect(enlargeButton(page)).toHaveAttribute('aria-haspopup', 'dialog');
  await enlargeButton(page).focus();
  for (const key of ['Enter', 'Space']) {
    await page.keyboard.press(key);
    await expect(gallery(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(gallery(page)).toBeHidden();
    await expect(enlargeButton(page)).toBeFocused();
  }
});

test('7 - le focus reste dans la galerie, dans l’ordre, avec un contour blanc', async ({
  page,
}) => {
  await openAt(page, 1440);
  await expect(enlargeButton(page)).toBeVisible();
  await enlargeButton(page).focus();
  await page.keyboard.press('Enter');
  const thumbnails = galleryThumbnails(page);
  const order = [
    gallery(page).getByRole('button', { name: 'Close' }),
    gallery(page).getByRole('button', { name: 'Previous image' }),
    gallery(page).getByRole('button', { name: 'Next image' }),
    ...[0, 1, 2, 3].map((index) => thumbnails.nth(index)),
  ];
  for (const [index, button] of order.entries()) {
    if (index > 0) await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    await expect(button).toHaveCSS('outline-width', '3px');
    await expect(button).toHaveCSS('outline-color', WHITE);
  }
  for (let press = 0; press < 12; press += 1) {
    await page.keyboard.press('Tab');
    // Après le dernier bouton, le navigateur passe par sa propre barre : le focus est alors sur body.
    const behind = await page.evaluate(
      () => !document.activeElement.closest('dialog') && document.activeElement !== document.body,
    );
    expect(behind, `appui ${press + 1} : focus sur la page derrière`).toBe(false);
  }
});

// Vérifie qu'une mesure est à 1 px près de la valeur voulue.
function expectNear(value, wanted, name) {
  expect(Math.abs(value - wanted), `${name} : ${value} au lieu de ${wanted}`).toBeLessThanOrEqual(
    1,
  );
}

test('8 - à 1440 × 900, la galerie a les mesures de la maquette', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  const image = await galleryImage(page).boundingBox();
  expectNear(image.width, 550, 'largeur de l’image');
  expectNear(image.height, 550, 'hauteur de l’image');
  expectNear(image.x + image.width / 2, 720, 'centre de l’image');
  for (const [name, edge] of [
    ['Previous image', image.x],
    ['Next image', image.x + image.width],
  ]) {
    const box = await gallery(page).getByRole('button', { name }).boundingBox();
    expectNear(box.width, 56, `largeur de ${name}`);
    expectNear(box.height, 56, `hauteur de ${name}`);
    expectNear(box.x + box.width / 2, edge, `centre de ${name}`);
    expectNear(box.y + box.height / 2, image.y + image.height / 2, `mi-hauteur de ${name}`);
  }
  for (const button of await galleryThumbnails(page).all()) {
    const box = await button.locator('img').boundingBox();
    expectNear(box.width, 88, 'largeur de miniature');
    expectNear(box.height, 88, 'hauteur de miniature');
    expectNear(box.y, image.y + image.height + 40, 'haut de miniature');
  }
  const backdrop = await gallery(page).evaluate(
    (dialog) => getComputedStyle(dialog, '::backdrop').backgroundColor,
  );
  expect(backdrop).toBe('rgba(0, 0, 0, 0.75)');
});

test('8 - la croix est un petit bouton, au-dessus du bord droit de l’image', async ({ page }) => {
  // La seconde taille est basse : l’image y est plus étroite que la rangée de miniatures.
  for (const [width, height] of [
    [1440, 900],
    [800, 500],
  ]) {
    await openAt(page, width, height);
    await openGallery(page);
    const image = await galleryImage(page).boundingBox();
    const close = gallery(page).getByRole('button', { name: 'Close' });
    const button = await close.boundingBox();
    const drawing = await close.locator('svg').boundingBox();
    expectNear(button.width, 32, 'largeur du bouton « Close »');
    expectNear(drawing.x + drawing.width, image.x + image.width, 'bord droit de la croix');
    expectNear(image.y - (drawing.y + drawing.height), 24, 'écart entre la croix et l’image');
  }
});

test('9 - dans une fenêtre basse, toute la galerie reste visible', async ({ page }) => {
  for (const [width, height] of [
    [800, 500],
    [1440, 600],
  ]) {
    await openAt(page, width, height);
    await openGallery(page);
    const parts = [
      galleryImage(page),
      ...['Close', 'Previous image', 'Next image'].map((name) =>
        gallery(page).getByRole('button', { name }),
      ),
      ...(await galleryThumbnails(page).all()),
    ];
    expect(parts).toHaveLength(8);
    for (const part of parts) await expect(part).toBeInViewport({ ratio: 1 });
    const image = await galleryImage(page).boundingBox();
    expectNear(image.height, image.width, 'image carrée');
    const scroll = await gallery(page).evaluate((dialog) => [
      dialog.scrollHeight - dialog.clientHeight,
      dialog.scrollWidth - dialog.clientWidth,
    ]);
    expect(scroll).toEqual([0, 0]);
  }
});

test('10 - sous 800 px, la grande image n’ouvre rien', async ({ page }) => {
  await openAt(page, 800);
  await expect(enlargeButton(page)).toBeVisible();
  for (const width of [799, 375, 320]) {
    await openAt(page, width);
    await expect(enlargeButton(page)).toHaveCount(0);
    const box = await pageImage(page).boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(gallery(page)).toBeHidden();
  }
});

test('11 - la galerie se ferme quand la fenêtre devient étroite', async ({ page }) => {
  await openAt(page, 1440);
  await pageThumbnails(page).nth(2).click();
  await openGallery(page);
  await page.setViewportSize({ width: 375, height: 900 });
  await expect(gallery(page)).toBeHidden();
  await expectPicture(pageImage(page), 3);
});

test('12 - la galerie annonce chaque changement dans une zone invisible', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  const status = gallery(page).getByRole('status');
  await galleryThumbnails(page).nth(1).click();
  await expect(status).toHaveText('Image 2 of 4');
  const box = await status.boundingBox();
  expect(box.width).toBeLessThanOrEqual(1);
  expect(box.height).toBeLessThanOrEqual(1);
  await gallery(page).getByRole('button', { name: 'Next image' }).click();
  await expect(status).toHaveText('Image 3 of 4');
  await gallery(page).getByRole('button', { name: 'Previous image' }).click();
  await expect(status).toHaveText('Image 2 of 4');
  await galleryThumbnails(page).nth(3).click();
  await expect(status).toHaveText('Image 4 of 4');
});

test('13 - galerie ouverte, axe ne trouve aucune faute', { tag: '@a11y' }, async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  const { violations, passes } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(passes.length).toBeGreaterThan(0);
  expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
});

test('14 - les dessins de la galerie deviennent orange au survol', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  for (const [name, property, color, side, size] of [
    ['Close', 'fill', WHITE, 'width', 20],
    ['Previous image', 'stroke', DARK, 'height', 16],
    ['Next image', 'stroke', DARK, 'height', 16],
  ]) {
    const button = gallery(page).getByRole('button', { name });
    const path = button.locator('svg path');
    await page.mouse.move(0, 0);
    await expect(path).toHaveCSS(property, color);
    const drawing = await button.locator('svg').boundingBox();
    expectNear(drawing[side], size, `dessin de ${name}`);
    await button.hover();
    await expect(path).toHaveCSS(property, ORANGE);
  }
});

test('15 - un clic à côté ferme la galerie, un clic sur l’image ou entre deux miniatures non', async ({
  page,
}) => {
  await openAt(page, 1440);
  await pageThumbnails(page).nth(2).click();
  await openGallery(page);
  const image = await galleryImage(page).boundingBox();
  // Le vide du second point est à la hauteur de la croix, à l’autre bout de l’image.
  for (const [place, x, y, number] of [
    ['sur le fond sombre', 20, 450, 4],
    ['au-dessus du coin haut gauche de l’image', image.x + 16, image.y - 34, 1],
  ]) {
    await gallery(page).getByRole('button', { name: 'Next image' }).click();
    await page.mouse.click(x, y);
    await expect(gallery(page), `un clic ${place} ferme la galerie`).toBeHidden();
    await expect(enlargeButton(page)).toBeFocused();
    await expectPicture(pageImage(page), number);
    await expectMarked(pageThumbnails(page), number);
    await openGallery(page);
  }

  await page.mouse.click(image.x + image.width / 2, image.y + image.height / 2);
  await expect(gallery(page), 'un clic sur l’image ne ferme rien').toBeVisible();
  const thumbnails = await galleryThumbnails(page).all();
  expect(thumbnails).toHaveLength(4);
  const boxes = await Promise.all(thumbnails.map((thumbnail) => thumbnail.boundingBox()));
  for (const [index, box] of boxes.slice(0, 3).entries()) {
    const middle = (box.x + box.width + boxes[index + 1].x) / 2;
    await page.mouse.click(middle, box.y + box.height / 2);
    await expect(
      gallery(page),
      `un clic entre les miniatures ${index + 1} et ${index + 2} ne ferme rien`,
    ).toBeVisible();
  }
});

// Un point à la fois sur la grande image de la page et, galerie ouverte, dans le vide à sa gauche.
const SHARED_POINT = { x: 300, y: 400 };

// Attend plus longtemps qu'un double-clic : le clic suivant est compté à part, et une mauvaise
// ouverture ou fermeture a le temps de se produire.
const settle = (page) => page.waitForTimeout(700);

// Double-clique comme une main : la page a le temps de réagir entre les deux clics.
async function doubleClickAt(page, { x, y }) {
  await settle(page);
  await page.mouse.click(x, y);
  await page.waitForTimeout(150);
  await page.mouse.down({ clickCount: 2 });
  await page.mouse.up({ clickCount: 2 });
  await settle(page);
}

// Vérifie que le point donné est dans le cadre d'une image, ou en dehors.
async function expectPointInside(image, { x, y }, inside) {
  const box = await image.boundingBox();
  const within = x > box.x && x < box.x + box.width && y > box.y && y < box.y + box.height;
  expect(within, `point ${x}, ${y} sur l’image`).toBe(inside);
}

test('16 - un double-clic sur la grande image ouvre la galerie et la laisse ouverte', async ({
  page,
}) => {
  await openAt(page, 1440);
  await expect(enlargeButton(page)).toBeVisible();
  await expectPointInside(pageImage(page), SHARED_POINT, true);
  await doubleClickAt(page, SHARED_POINT);
  await expect(gallery(page), 'la galerie reste ouverte après le second clic').toBeVisible();
});

test('17 - un double-clic dans le vide ferme la galerie, qu’un clic simple rouvre', async ({
  page,
}) => {
  await openAt(page, 1440);
  await openGallery(page);
  await expectPointInside(pageImage(page), SHARED_POINT, true);
  await expectPointInside(galleryImage(page), SHARED_POINT, false);
  await doubleClickAt(page, SHARED_POINT);
  await expect(gallery(page), 'la galerie reste fermée après le second clic').toBeHidden();
  await page.mouse.click(SHARED_POINT.x, SHARED_POINT.y);
  await settle(page);
  await expect(gallery(page), 'un clic simple rouvre la galerie').toBeVisible();
});

// Vérifie qu'un clic au point donné toucherait bien l'élément voulu, et rien posé devant lui.
async function expectOnTop(target, { x, y }) {
  const touched = await target.evaluate(
    (element, [left, top]) => element.contains(document.elementFromPoint(left, top)),
    [x, y],
  );
  expect(touched, `le point ${x}, ${y} touche ${target}`).toBe(true);
}

// Le centre de la partie commune à deux éléments qui ne sont pas visibles en même temps.
function sharedCenter(first, second) {
  const left = Math.max(first.x, second.x);
  const right = Math.min(first.x + first.width, second.x + second.width);
  const top = Math.max(first.y, second.y);
  const bottom = Math.min(first.y + first.height, second.y + second.height);
  expect(Math.min(right - left, bottom - top), 'partie commune').toBeGreaterThan(10);
  return { x: (left + right) / 2, y: (top + bottom) / 2 };
}

// Double-clique sur la grande image, là où l'élément donné de la galerie va apparaître : le second
// clic ne doit pas agir sur lui. Ensuite, un clic simple au même point doit afficher son image.
async function expectOnlyOpens(page, target, numberAfterClick) {
  await expect(enlargeButton(page)).toBeVisible();
  // Un clic de souris, comme une main : celui de Playwright ferait d'abord défiler la page, car
  // l'image dépasse un peu d'une fenêtre basse, et la mesure ne serait plus la bonne.
  const image = await pageImage(page).boundingBox();
  await page.mouse.click(image.x + image.width / 2, image.y + image.height / 2);
  await expect(gallery(page)).toBeVisible();
  const point = sharedCenter(await target.boundingBox(), image);
  await expectOnTop(target, point);
  await page.keyboard.press('Escape');
  await expect(gallery(page)).toBeHidden();
  await expectOnTop(enlargeButton(page), point);

  await doubleClickAt(page, point);
  await expect(gallery(page), 'la galerie reste ouverte après le second clic').toBeVisible();
  await expectGalleryShows(page, 1);

  await page.mouse.click(point.x, point.y);
  await expectGalleryShows(page, numberAfterClick);
}

test('16 - un double-clic là où apparaît « Previous image » ouvre la galerie sans changer l’image', async ({
  page,
}) => {
  await openAt(page, 1440);
  const previous = gallery(page).getByRole('button', { name: 'Previous image' });
  await expectOnlyOpens(page, previous, 4);
});

test('16 - un double-clic là où apparaît une miniature ouvre la galerie sans changer l’image', async ({
  page,
}) => {
  // La fenêtre est basse : la rangée de miniatures de la galerie passe devant la grande image.
  await openAt(page, 1366, 650);
  await expectOnlyOpens(page, galleryThumbnails(page).nth(1), 2);
});

// Double-clique dans le vide de la galerie, devant l'élément donné de la page : le second clic ne
// doit pas agir sur lui. Rend le point, pour y cliquer ensuite.
async function expectOnlyCloses(page, target) {
  const address = page.url();
  await expect(enlargeButton(page)).toBeVisible();
  const box = await target.boundingBox();
  const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  await expectOnTop(target, point);
  await openGallery(page);
  await expectOnTop(gallery(page), point);
  for (const part of [galleryImage(page), ...(await gallery(page).getByRole('button').all())]) {
    await expectPointInside(part, point, false);
  }

  await doubleClickAt(page, point);
  await expect(page, 'la page n’a pas changé d’adresse').toHaveURL(address);
  await expect(gallery(page), 'la galerie reste fermée après le second clic').toBeHidden();
  await page.mouse.move(0, 0);
  await expectPicture(pageImage(page), 1);
  await expectMarked(pageThumbnails(page), 1);
  await expectOnTop(target, point);
  return point;
}

test('17 - un double-clic dans le vide, devant une miniature de la page, ferme sans changer l’image', async ({
  page,
}) => {
  await openAt(page, 1440);
  const { x, y } = await expectOnlyCloses(page, pageThumbnails(page).nth(1));
  await page.mouse.click(x, y);
  await page.mouse.move(0, 0);
  await expectPicture(pageImage(page), 2);
  await expectMarked(pageThumbnails(page), 2);
});

test.describe(() => {
  // WebKit se connecte au site du lien avant que la page vide ne le remplace : ce relais, où rien
  // n'écoute, arrête tout ce qui sortirait vers Internet.
  test.use({ proxy: { server: 'http://127.0.0.1:9', bypass: '127.0.0.1' } });

  test('17 - un double-clic dans le vide, devant un lien du pied de page, ferme sans suivre le lien', async ({
    page,
  }) => {
    // Une page vide remplace tout site extérieur.
    await page.context().route(
      (url) => url.hostname !== '127.0.0.1',
      (route) => route.fulfill({ contentType: 'text/html', body: '' }),
    );
    await openAt(page, 1440);
    const link = page.getByRole('contentinfo').getByRole('link', { name: 'Frontend Mentor' });
    const { x, y } = await expectOnlyCloses(page, link);
    expect(page.context().pages(), 'aucun autre onglet ne s’est ouvert').toHaveLength(1);
    await page.mouse.click(x, y);
    await expect(page, 'un clic simple suit encore le lien').toHaveURL(/frontendmentor\.io/);
  });
});

test('18 - un clic entre l’image et la rangée de miniatures ferme la galerie', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  const image = await galleryImage(page).boundingBox();
  const thumbnail = await galleryThumbnails(page).first().boundingBox();
  const bottom = image.y + image.height;
  expect(thumbnail.y, 'il y a du vide sous l’image').toBeGreaterThan(bottom + 20);
  await page.mouse.click(image.x + image.width / 2, (bottom + thumbnail.y) / 2);
  await expect(gallery(page)).toBeHidden();
});

test('19 - un double-clic sur « Next image » avance de deux images', async ({ page }) => {
  await openAt(page, 1440);
  await openGallery(page);
  await expectPicture(galleryImage(page), 1);
  const box = await gallery(page).getByRole('button', { name: 'Next image' }).boundingBox();
  await doubleClickAt(page, { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  await expect(gallery(page), 'la galerie reste ouverte').toBeVisible();
  await expectGalleryShows(page, 3);
});
