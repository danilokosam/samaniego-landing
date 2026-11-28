import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import NewsCard from '@components/blocks/NewsCard.astro';
import ArticlePage, { getStaticPaths } from '@/pages/noticias/[slug].astro';
import { news } from '@data/news';
import { getAdjacentNews, getNewsBySlug, getRelatedNews, getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const sorted = getSortedNews();
const middle = sorted[5]!;

describe('contenido de las noticias', () => {
  it.each(news.map((n) => [n.slug, n] as const))('%s tiene cuerpo completo', (_, item) => {
    expect(item.body.length).toBeGreaterThanOrEqual(2);
    for (const paragraph of item.body) expect(paragraph.length).toBeGreaterThanOrEqual(60);
  });
});

describe('utilidades de artículo', () => {
  it('getNewsBySlug encuentra la noticia', () => {
    expect(getNewsBySlug(middle.slug)).toBe(middle);
    expect(getNewsBySlug('no-existe')).toBeUndefined();
  });

  it('getAdjacentNews devuelve la más reciente y la más antigua vecinas', () => {
    expect(getAdjacentNews(middle.slug)).toEqual({ newer: sorted[4], older: sorted[6] });
    expect(getAdjacentNews(sorted[0]!.slug).newer).toBeUndefined();
    expect(getAdjacentNews(sorted.at(-1)!.slug).older).toBeUndefined();
  });

  it('getRelatedNews excluye la actual y prioriza la misma categoría', () => {
    const related = getRelatedNews(middle.slug, 3);
    expect(related).toHaveLength(3);
    expect(related.map((n) => n.slug)).not.toContain(middle.slug);
    const sameCategory = news.filter(
      (n) => n.category === middle.category && n.slug !== middle.slug,
    );
    if (sameCategory.length > 0) expect(related[0]!.category).toBe(middle.category);
  });
});

describe('NewsCard', () => {
  it('enlaza al artículo completo', async () => {
    const { screen } = await renderAstro(NewsCard, { props: { ...middle } });
    expect(screen.getByRole('link', { name: middle.title })).toHaveAttribute(
      'href',
      `/noticias/${middle.slug}`,
    );
    expect(screen.queryAllByRole('button')).toHaveLength(0);
  });
});

describe('/noticias/[slug]', () => {
  it('genera una página por noticia', () => {
    expect(
      getStaticPaths()
        .map((p) => p.params.slug)
        .sort(),
    ).toEqual(news.map((n) => n.slug).sort());
  });

  it('muestra el artículo completo', async () => {
    const { screen, document } = await renderAstro(ArticlePage, {
      params: { slug: middle.slug },
      props: { slug: middle.slug },
    });
    expect(screen.getByRole('heading', { level: 1, name: middle.title })).toBeInTheDocument();
    const article = screen.getByRole('article', { name: middle.title });
    expect(article).toHaveTextContent(middle.category);
    for (const paragraph of middle.body) expect(article).toHaveTextContent(paragraph);
    expect(document.querySelector('article time')).toHaveAttribute('datetime', middle.date);
    expect(document.title).toContain(middle.title);
  });

  it('permite volver al listado y navegar entre noticias', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: middle.slug } });
    expect(screen.getByRole('link', { name: /volver a noticias/i })).toHaveAttribute(
      'href',
      '/noticias',
    );
    const { newer, older } = getAdjacentNews(middle.slug);
    expect(
      screen.getByRole('link', { name: new RegExp(`noticia anterior.*${older!.title}`, 'i') }),
    ).toHaveAttribute('href', `/noticias/${older!.slug}`);
    expect(
      screen.getByRole('link', { name: new RegExp(`noticia siguiente.*${newer!.title}`, 'i') }),
    ).toHaveAttribute('href', `/noticias/${newer!.slug}`);
  });

  it('sugiere más noticias sin repetir la actual', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: middle.slug } });
    const related = within(screen.getByRole('region', { name: 'Más noticias' }));
    const titles = related.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.trim());
    expect(titles).toHaveLength(3);
    expect(titles).not.toContain(middle.title);
  });

  it('marca Noticias como activo', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: middle.slug } });
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Noticias' })).toHaveAttribute('aria-current', 'true');
  });
});
