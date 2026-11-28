import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import ArticlePage from '@/pages/noticias/[slug].astro';
import { getSortedNews, readingTime } from '@lib/news';
import { renderAstro } from '../utils/render';

const item = getSortedNews()[4]!;

describe('readingTime', () => {
  it('estima minutos de lectura (≈200 palabras/min, mínimo 1)', () => {
    expect(readingTime(['hola mundo'])).toBe(1);
    expect(readingTime([Array.from({ length: 450 }, () => 'palabra').join(' ')])).toBe(3);
  });
});

describe('Artículo — distribución en dos columnas', () => {
  it('usa una rejilla de contenido + barra lateral en escritorio', async () => {
    const { document } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    const layout = document.querySelector('[data-article-layout]')!;
    expect(layout.className).toMatch(/lg:grid-cols-\[minmax\(0,1fr\)_/);
    expect(layout.querySelector('aside')!.className).toMatch(/lg:sticky/);
  });

  it('la barra lateral resume la noticia', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    const about = within(screen.getByRole('complementary', { name: 'Sobre esta noticia' }));
    expect(about.getByText(item.category)).toBeInTheDocument();
    expect(about.getByText(/min de lectura/)).toBeInTheDocument();
    expect(about.getByText(/de 2026/)).toBeInTheDocument();
  });

  it('y lista lo más reciente sin repetir la actual', async () => {
    const { screen } = await renderAstro(ArticlePage, { props: { slug: item.slug } });
    const recent = within(screen.getByRole('region', { name: 'Lo más reciente' }));
    const links = recent.getAllByRole('link');
    expect(links).toHaveLength(4);
    for (const link of links) {
      expect(link.getAttribute('href')).toMatch(/^\/noticias\//);
      expect(link.getAttribute('href')).not.toBe(`/noticias/${item.slug}`);
    }
  });
});
