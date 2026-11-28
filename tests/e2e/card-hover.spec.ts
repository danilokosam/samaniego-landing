import { expect, test } from '@playwright/test';

test.use({ viewport: { width: 1440, height: 900 } });

test('hover en una card: se eleva, pero la foto no hace zoom', async ({ page, isMobile }) => {
  test.skip(isMobile, 'el hover solo aplica con ratón');
  await page.goto('/noticias', { waitUntil: 'networkidle' });
  const card = page.locator('main article').first();
  const img = card.locator('img');
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  const before = await img.boundingBox();
  const cardBefore = await card.boundingBox();
  await card.hover();
  await page.waitForTimeout(800);
  const after = await img.boundingBox();
  const cardAfter = await card.boundingBox();
  expect(await img.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  expect(after!.width).toBeCloseTo(before!.width, 0);
  expect(cardAfter!.y).toBeLessThan(cardBefore!.y);
});
