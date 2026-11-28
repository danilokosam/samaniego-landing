import { describe, expect, it } from 'vitest';
import NotFound from '@/pages/404.astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import Home from '@/pages/index.astro';
import NewsIndex from '@/pages/noticias/[...page].astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import { isPresetName, presets } from '@lib/animations/presets';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const pages = [
  ['inicio', Home, {}],
  ['/noticias', NewsIndex, { props: { pageNumber: 1 } }],
  ['artículo', ArticlePage, { props: { slug: getSortedNews()[3]!.slug } }],
  ['/fiestas', FestivitiesPage, {}],
  ['404', NotFound, {}],
] as const;

describe('Movimiento ligero (sin lag al iniciar)', () => {
  it.each(pages)(
    '%s: títulos y textos de cabecera se ven al instante, sin animación',
    async (_, Page, options) => {
      const { document } = await renderAstro(Page, options as never);
      expect(document.querySelector('h1')!.closest('[data-animate]')).toBeNull();
      expect(document.querySelectorAll('[data-animate-trigger="load"]')).toHaveLength(0);
    },
  );

  it('el hero del inicio no tiene animaciones de entrada', async () => {
    const { document } = await renderAstro(Home);
    expect(document.querySelectorAll('[data-hero] [data-animate]')).toHaveLength(0);
  });

  it('no existe el preset de desenfoque (filter: blur es caro de animar)', () => {
    expect(isPresetName('blur-in')).toBe(false);
    for (const preset of Object.values(presets)) {
      expect(JSON.stringify(preset)).not.toMatch(/filter|blur/);
    }
  });

  it('las animaciones de scroll solo animan opacidad y transform', async () => {
    const { readFile } = await import('node:fs/promises');
    const css = await readFile('src/styles/base.css', 'utf8');
    expect(css).not.toMatch(/--reveal-filter|filter:\s*blur/);
    expect(css).toMatch(/transition-property:\s*opacity,\s*transform;/);
  });
});
