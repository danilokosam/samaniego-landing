/**
 * Genera la imagen para compartir (Open Graph, 1200×630) con la foto del hero, el emblema y las
 * fuentes reales del sitio, renderizada con Playwright:
 *   bun run og:image
 *
 * Composición centrada: las vistas pequeñas (p. ej. WhatsApp) recortan un cuadrado central, así el
 * emblema y el nombre siempre se ven. Vuelve a ejecutarlo si cambias la foto del hero
 * (`bun run hero:prepare`). Usa el Chrome del sistema (PW_CHANNEL=chromium para el de Playwright).
 */
import { readFile, stat } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const WIDTH = 1200;
const HEIGHT = 630;
const OUTPUT = 'public/og-image.jpg';
const HERO = 'src/assets/images/hero.jpg';
const FONTS = 'node_modules/@fontsource-variable';

const dataUrl = (buffer: Buffer, mime: string) =>
  `data:${mime};base64,${buffer.toString('base64')}`;

const photo = await sharp(HERO)
  .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.78, saturation: 0.85 })
  .jpeg({ quality: 88 })
  .toBuffer();
const playfair = await readFile(
  `${FONTS}/playfair-display/files/playfair-display-latin-wght-normal.woff2`,
);
const inter = await readFile(`${FONTS}/inter/files/inter-latin-wght-normal.woff2`);
const emblem = (await readFile('public/favicon.svg', 'utf-8')).replace(
  'rx="9" fill="#1A2230"',
  'rx="9" fill="none"',
);

const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>
  @font-face { font-family: 'Playfair'; src: url(${dataUrl(playfair, 'font/woff2')}) format('woff2'); font-weight: 400 900; }
  @font-face { font-family: 'Inter'; src: url(${dataUrl(inter, 'font/woff2')}) format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body { width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden; background: #1a2230; }
  .card { position: relative; width: 100%; height: 100%; display: flex; flex-direction: column;
    align-items: center; justify-content: center; text-align: center; color: #f5f3ef;
    background: url(${dataUrl(photo, 'image/jpeg')}) center / cover; }
  .card::before { content: ''; position: absolute; inset: 0;
    background: radial-gradient(ellipse 62% 70% at 50% 50%, rgb(26 34 48 / 0.78), rgb(26 34 48 / 0.35) 70%, rgb(26 34 48 / 0.15)),
      linear-gradient(180deg, rgb(26 34 48 / 0.25), rgb(26 34 48 / 0.55)); }
  .content { position: relative; display: flex; flex-direction: column; align-items: center; }
  .emblem { width: 76px; height: 76px; margin-bottom: 22px; }
  .eyebrow { font: 600 19px/1 'Inter'; letter-spacing: 0.42em; text-transform: uppercase; color: #f2a28f; margin-bottom: 18px; padding-left: 0.42em; }
  h1 { font: 400 124px/1 'Playfair'; letter-spacing: -0.015em; text-shadow: 0 4px 30px rgb(0 0 0 / 0.35); }
  .tagline { font: 400 30px/1.35 'Inter'; color: rgb(245 243 239 / 0.9); margin-top: 22px; }
  .links { position: absolute; bottom: 38px; font: 500 17px/1 'Inter'; letter-spacing: 0.32em; text-transform: uppercase; color: rgb(245 243 239 / 0.75); }
</style></head><body>
  <div class="card">
    <div class="content">
      <div class="emblem">${emblem.replace('<svg ', '<svg width="76" height="76" ')}</div>
      <p class="eyebrow">Nariño · Colombia</p>
      <h1>Samaniego</h1>
      <p class="tagline">Noticias, fiestas y lugares del pueblo</p>
    </div>
    <p class="links">Noticias &nbsp;·&nbsp; Fiestas &nbsp;·&nbsp; Mapa</p>
  </div>
</body></html>`;

const channel = process.env.PW_CHANNEL ?? 'chrome';
const browser = await chromium.launch(channel === 'chromium' ? {} : { channel });
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const shot = await page.screenshot({ type: 'png' });
await browser.close();

await sharp(shot).jpeg({ quality: 84, mozjpeg: true }).toFile(OUTPUT);
console.log(`${OUTPUT} (${Math.round((await stat(OUTPUT)).size / 1024)} KB)`);
