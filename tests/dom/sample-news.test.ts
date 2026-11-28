import { describe, expect, it } from 'vitest';
import NewsIndex from '@/pages/noticias/[...page].astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import { news } from '@data/news';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const meta = (document: Document, key: string) =>
  document.querySelector(`meta[property="${key}"], meta[name="${key}"]`)?.getAttribute('content');

describe('Noticias de ejemplo: siempre marcadas (también al compartir)', () => {
  it('todas las noticias del array están marcadas como sample', () => {
    expect(news.every((item) => item.sample === true)).toBe(true);
  });

  it('el artículo muestra una nota visible de contenido de ejemplo', async () => {
    const item = getSortedNews()[0]!;
    const { screen } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    expect(screen.getByRole('note')).toHaveTextContent(/noticia de ejemplo/i);
  });

  it('la tarjeta para compartir y la descripción lo indican', async () => {
    const item = getSortedNews()[0]!;
    const { document } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    for (const key of ['description', 'og:description', 'twitter:description']) {
      expect(meta(document, key), key).toMatch(/^Noticia de ejemplo\. /);
    }
  });

  it('el listado de noticias también lo avisa', async () => {
    const { screen } = await renderAstro(NewsIndex, { props: { pageNumber: 1 } });
    expect(screen.getByRole('note')).toHaveTextContent(/de ejemplo/i);
  });
});
