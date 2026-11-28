import { readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';

const size = async (path: string) => {
  const { width, height } = await sharp(path).metadata();
  return [width, height];
};

describe('Iconos de la marca (favicon con el emblema de Samaniego)', () => {
  it('favicon.svg usa el emblema (estrella coral en círculo)', () => {
    const svg = readFileSync('public/favicon.svg', 'utf-8');
    expect(svg).toMatch(/#E8836B/i);
    expect(svg).toMatch(/<circle/);
  });

  it('favicon.ico contiene 16, 32 y 48 px', () => {
    const ico = readFileSync('public/favicon.ico');
    expect(ico.readUInt16LE(2)).toBe(1); // tipo ICO
    const count = ico.readUInt16LE(4);
    const sizes = Array.from({ length: count }, (_, i) => ico[6 + i * 16] || 256);
    expect(sizes.sort((a, b) => a - b)).toEqual([16, 32, 48]);
  });

  it.each([
    ['public/apple-touch-icon.png', 180],
    ['public/icon-192.png', 192],
    ['public/icon-512.png', 512],
    ['public/icon-maskable-512.png', 512],
  ])('%s mide %ipx', async (path, px) => {
    expect(await size(path)).toEqual([px, px]);
  });

  it('el manifest es válido y apunta a iconos existentes', () => {
    const manifest = JSON.parse(readFileSync('public/site.webmanifest', 'utf-8'));
    expect(manifest).toMatchObject({
      name: expect.stringMatching(/Samaniego/),
      short_name: 'Samaniego',
      start_url: '/',
      lang: 'es',
    });
    expect(manifest.icons.map((i: { purpose?: string }) => i.purpose ?? 'any')).toEqual(
      expect.arrayContaining(['any', 'maskable']),
    );
    for (const icon of manifest.icons) expect(statSync(`public${icon.src}`).isFile()).toBe(true);
  });
});

describe('Imagen para compartir (Open Graph)', () => {
  it('og-image.jpg mide 1200×630 y pesa menos de 300 KB (WhatsApp, X, Facebook)', async () => {
    expect(await size('public/og-image.jpg')).toEqual([1200, 630]);
    expect(statSync('public/og-image.jpg').size).toBeLessThan(300 * 1024);
  });
});
