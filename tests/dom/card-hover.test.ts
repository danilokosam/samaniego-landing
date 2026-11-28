import { describe, expect, it } from 'vitest';
import NewsCard from '@components/blocks/NewsCard.astro';
import Home from '@/pages/index.astro';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const hasZoom = (el: Element | null) =>
  /(^|\s)(group-)?hover:scale-/.test(el?.getAttribute('class') ?? '');

describe('Hover de las cards: sin zoom en las fotos', () => {
  it('la foto de una card de noticia no se agranda al pasar el ratón', async () => {
    const { document } = await renderAstro(NewsCard, { props: { ...getSortedNews()[0]! } });
    expect(hasZoom(document.querySelector('img'))).toBe(false);
  });

  it('el resto del hover se mantiene: la card se eleva y resalta el borde', async () => {
    const { document } = await renderAstro(NewsCard, { props: { ...getSortedNews()[0]! } });
    expect(document.querySelector('article')!.className).toMatch(/glass-interactive/);
  });

  it('en el inicio ninguna imagen ni miniatura hace zoom', async () => {
    const { document } = await renderAstro(Home);
    const zoomed = Array.from(document.querySelectorAll('*')).filter(hasZoom);
    expect(zoomed.map((el) => el.tagName)).toEqual([]);
  });
});
