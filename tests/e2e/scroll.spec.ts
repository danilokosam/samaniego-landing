import { expect, test } from '@playwright/test';
import { measureFrames, throttleCpu, wheel } from './helpers';

/**
 * Regresión del "lag tras ida y vuelta": bajar rápido hasta el final, subir rápido y empezar a
 * bajar no debe dar tirones (frames > 60 ms) con la CPU ralentizada ×4.
 * La primera bajada rápida no se evalúa: es el primer pintado de toda la página.
 */
const PAGES = [
  '/',
  '/noticias',
  '/noticias/arranca-mantenimiento-de-la-via-de-acceso-al-casco-urbano',
  '/fiestas',
  '/mapa',
];
const MAX_FRAME_MS = 60;

for (const path of PAGES) {
  test(`scroll ida y vuelta sin tirones: ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await throttleCpu(page);

    await wheel(page, 1500, 12, 16); // bajada rápida
    const up = await measureFrames(page, () => wheel(page, -1500, 14, 16));
    const down = await measureFrames(page, () => wheel(page, 120, 25, 40));
    await page.evaluate(() => scrollTo(0, 0));
    const idle = await measureFrames(page, () => page.waitForTimeout(6000));

    test
      .info()
      .annotations.push({ type: 'frames', description: JSON.stringify({ up, down, idle }) });
    expect(down.max, 'empezar a bajar tras la ida y vuelta').toBeLessThan(MAX_FRAME_MS);
    expect(idle.max, 'quieto arriba (nada trabajando en segundo plano)').toBeLessThan(MAX_FRAME_MS);
    // En el inicio, la primera subida aún coincide con el primer pintado de sus muchas secciones.
    if (path !== '/') expect(up.max, 'subida rápida al inicio').toBeLessThan(100);
  });
}

test('el carrusel no gira mientras está fuera de pantalla', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('[data-carousel]').scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.evaluate(() => scrollTo(0, 0));
  const activeIndex = () =>
    page.$$eval('[data-slide]', (slides) =>
      slides.findIndex((s) => (s as HTMLElement).dataset.pos === '0'),
    );
  const before = await activeIndex();
  await page.waitForTimeout(6500);
  expect(await activeIndex()).toBe(before);
});
