import { describe, expect, it } from 'vitest';
import Carousel from '@components/blocks/Carousel.astro';
import SceneBackground from '@components/layout/SceneBackground.astro';
import Home from '@/pages/index.astro';
import { gallery } from '@data/gallery';
import { renderAstro } from '../utils/render';

describe('Rendimiento — carga diferida', () => {
  it('el carrusel (fuera de la primera pantalla) carga todas sus imágenes en diferido', async () => {
    const { document } = await renderAstro(Carousel, {
      props: { items: gallery, label: 'Galería' },
    });
    const imgs = Array.from(document.querySelectorAll('[data-slide] img'));
    expect(imgs.length).toBe(gallery.length);
    for (const img of imgs) expect(img.getAttribute('loading')).toBe('lazy');
  });

  it('solo la foto del hero se carga con prioridad en el inicio', async () => {
    const { document } = await renderAstro(Home);
    const eager = Array.from(document.querySelectorAll('img[loading="eager"]'));
    expect(eager).toHaveLength(1);
    expect(eager[0]!.getAttribute('fetchpriority')).toBe('high');
  });

  it('la foto del hero ofrece un tamaño ajustado a móviles', async () => {
    const { document } = await renderAstro(SceneBackground);
    const srcset = document.querySelector('img')?.getAttribute('srcset') ?? '';
    expect(srcset).toMatch(/ 1200w/);
  });

  it('las fotos de tarjetas, destacada y carrusel se comprimen (calidad 70)', async () => {
    const { document } = await renderAstro(Home);
    const selectors = ['#noticias article img', '[data-slide] img', 'section img[sizes*="50vw"]'];
    for (const selector of selectors) {
      expect(document.querySelector(selector)?.getAttribute('src'), selector).toMatch(/[?&]q=70/);
    }
  });

  it('la capa con parallax queda en la GPU (will-change) para no repintar la foto al volver arriba', async () => {
    const { document } = await renderAstro(SceneBackground, { props: { parallax: 0.05 } });
    expect(document.querySelector('[data-parallax]')!.classList).toContain('will-change-transform');
  });

  it('sin parallax no se reserva capa extra', async () => {
    const { document } = await renderAstro(SceneBackground, { props: { parallax: 0 } });
    expect(document.querySelector('.will-change-transform')).toBeNull();
  });

  it('las fuentes principales se precargan', async () => {
    const { document } = await renderAstro(Home);
    const preloads = Array.from(document.querySelectorAll('link[rel="preload"][as="font"]'));
    expect(preloads.length).toBeGreaterThanOrEqual(2);
    for (const link of preloads) {
      expect(link.getAttribute('type')).toBe('font/woff2');
      expect(link.hasAttribute('crossorigin')).toBe(true);
    }
  });

  it('el clima se pide solo cuando la tarjeta se acerca a la pantalla', async () => {
    const { readFile } = await import('node:fs/promises');
    const source = await readFile('src/components/blocks/WeatherCard.astro', 'utf8');
    expect(source).toMatch(/whenNearViewport\(/);
  });
});
