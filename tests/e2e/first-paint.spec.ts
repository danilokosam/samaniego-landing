import { expect, test } from '@playwright/test';

/** La primera pantalla se ve al instante: foto del hero, títulos sin animación de entrada. */
test('inicio: el hero muestra la foto y el título visible desde el principio', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const h1 = page.locator('[data-hero] h1');
  await expect(h1).toBeVisible();
  expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  await expect(page.locator('[data-hero] img')).toHaveAttribute('src', /hero/);
  await expect(page.locator('svg.samaniego-scene')).toHaveCount(0);
});

for (const path of ['/noticias', '/fiestas', '/mapa']) {
  test(`${path}: el título de la página se ve al instante`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    expect(await h1.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  });
}
