import { describe, expect, it } from 'vitest';
import NotFound from '@/pages/404.astro';
import Home from '@/pages/index.astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const meta = (document: Document, key: string) =>
  document.querySelector(`meta[property="${key}"], meta[name="${key}"]`)?.getAttribute('content');

describe('SEO y tarjetas para compartir', () => {
  it('inicio: imagen Open Graph 1200×630 con texto alternativo y tarjeta grande de X/Twitter', async () => {
    const { document } = await renderAstro(Home);
    expect(meta(document, 'og:image')).toMatch(/\/og-image\.jpg$/);
    expect(meta(document, 'og:image:width')).toBe('1200');
    expect(meta(document, 'og:image:height')).toBe('630');
    expect(meta(document, 'og:image:type')).toBe('image/jpeg');
    expect(meta(document, 'og:image:alt')).toMatch(/Samaniego/);
    expect(meta(document, 'twitter:card')).toBe('summary_large_image');
    expect(meta(document, 'twitter:image:alt')).toMatch(/Samaniego/);
    expect(meta(document, 'og:locale')).toBe('es_CO');
  });

  it('inicio: permite vista previa grande en buscadores', async () => {
    const { document } = await renderAstro(Home);
    expect(meta(document, 'robots')).toMatch(/max-image-preview:large/);
  });

  it('inicio: incluye datos estructurados válidos (WebSite + destino)', async () => {
    const { document } = await renderAstro(Home);
    const blocks = Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map(
      (s) => JSON.parse(s.textContent ?? ''),
    );
    const types = blocks.flatMap((b) => (Array.isArray(b) ? b : [b])).map((b) => b['@type']);
    expect(types).toEqual(expect.arrayContaining(['WebSite', 'TouristDestination']));
  });

  it('un artículo se comparte con su propia foto y como tipo article', async () => {
    const item = getSortedNews()[2]!;
    const { document } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    expect(meta(document, 'og:type')).toBe('article');
    expect(meta(document, 'og:image')).not.toMatch(/og-image\.jpg/);
    expect(meta(document, 'og:image')).toMatch(/_image|\.jpe?g|\.webp/);
    // Dimensiones reales de la imagen generada (las fotos de 1024 px no se amplían).
    const width = Number(meta(document, 'og:image:width'));
    const height = Number(meta(document, 'og:image:height'));
    expect(width / height).toBeCloseTo(1200 / 630, 1);
    expect(width).toBeGreaterThanOrEqual(1000);
    expect(width).toBeLessThanOrEqual(1200);
    expect(meta(document, 'article:published_time')).toMatch(/^\d{4}-\d{2}-\d{2}/);
    expect(meta(document, 'og:title')).toContain(item.title);
  });

  it('las noticias de ejemplo NO se anuncian como NewsArticle a los buscadores', async () => {
    const item = getSortedNews()[2]!;
    const { document } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    expect(document.documentElement.innerHTML).not.toMatch(/NewsArticle/);
  });

  it('cada página tiene su título y descripción propios', async () => {
    const { document } = await renderAstro(FestivitiesPage);
    expect(document.title).toMatch(/^Fiestas y tradiciones · Samaniego/);
    expect(meta(document, 'description')).toMatch(/Concurso Departamental de Bandas/);
  });

  it('el 404 no se indexa', async () => {
    const { document } = await renderAstro(NotFound);
    expect(meta(document, 'robots')).toMatch(/noindex/);
  });

  it('favicon, icono de Apple y manifest en el <head>', async () => {
    const { document } = await renderAstro(Home);
    expect(document.querySelector('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
      'href',
      '/favicon.svg',
    );
    expect(document.querySelector('link[rel="icon"][sizes="32x32"]')).toHaveAttribute(
      'href',
      '/favicon.ico',
    );
    expect(document.querySelector('link[rel="apple-touch-icon"]')).toHaveAttribute(
      'href',
      '/apple-touch-icon.png',
    );
    expect(document.querySelector('link[rel="manifest"]')).toHaveAttribute(
      'href',
      '/site.webmanifest',
    );
  });
});
