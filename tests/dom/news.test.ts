import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import NewsCard from '@components/blocks/NewsCard.astro';
import Pagination from '@components/ui/Pagination.astro';
import NewsPage, { getStaticPaths } from '@/pages/noticias/[...page].astro';
import Home from '@/pages/index.astro';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const sorted = getSortedNews();
const sample = sorted[0]!;

describe('NewsCard', () => {
  it('muestra título, categoría, fecha y descripción', async () => {
    const { screen, document } = await renderAstro(NewsCard, { props: { ...sample } });
    const article = screen.getByRole('article');
    expect(within(article).getByRole('heading', { name: sample.title })).toBeInTheDocument();
    expect(article).toHaveTextContent(sample.category);
    expect(article).toHaveTextContent(sample.description);
    expect(document.querySelector('time')).toHaveAttribute('datetime', sample.date);
  });

  it('no tiene reacciones ni comentarios (no es una red social)', async () => {
    const { screen, document } = await renderAstro(NewsCard, { props: { ...sample } });
    expect(screen.queryAllByRole('button')).toHaveLength(0);
    expect(document.body.textContent).not.toMatch(/me gusta|comentar|comentarios|reaccion/i);
  });
});

describe('Pagination', () => {
  it('enlaza anterior/siguiente y marca la página actual', async () => {
    const { screen } = await renderAstro(Pagination, {
      props: { currentPage: 2, lastPage: 4, baseUrl: '/noticias' },
    });
    const nav = within(screen.getByRole('navigation', { name: 'Paginación' }));
    expect(nav.getByRole('link', { name: 'Página anterior' })).toHaveAttribute('href', '/noticias');
    expect(nav.getByRole('link', { name: 'Página siguiente' })).toHaveAttribute(
      'href',
      '/noticias/3',
    );
    expect(nav.getByRole('link', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page');
    expect(nav.getByRole('link', { name: 'Página 4' })).toHaveAttribute('href', '/noticias/4');
  });

  it('en la primera página "anterior" no es un enlace', async () => {
    const { screen } = await renderAstro(Pagination, {
      props: { currentPage: 1, lastPage: 4, baseUrl: '/noticias' },
    });
    expect(screen.queryByRole('link', { name: 'Página anterior' })).not.toBeInTheDocument();
    expect(screen.getByText('Página anterior').closest('[aria-disabled="true"]')).not.toBeNull();
  });

  it('no se muestra si solo hay una página', async () => {
    const { screen } = await renderAstro(Pagination, {
      props: { currentPage: 1, lastPage: 1, baseUrl: '/noticias' },
    });
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});

describe('/noticias', () => {
  it('genera 4 páginas de 6 noticias (20 en total)', () => {
    const paths = getStaticPaths();
    expect(paths.map((p) => p.params.page)).toEqual([undefined, '2', '3', '4']);
  });

  it('la página 2 muestra las noticias 7–12 y la paginación', async () => {
    const { screen } = await renderAstro(NewsPage, {
      params: { page: '2' },
      props: { pageNumber: 2 },
    });
    expect(screen.getByRole('heading', { level: 1, name: /noticias/i })).toBeInTheDocument();
    const titles = screen
      .getAllByRole('article')
      .map((a) => within(a).getByRole('heading').textContent?.trim());
    expect(titles).toEqual(sorted.slice(6, 12).map((n) => n.title));
    expect(screen.getByRole('link', { name: 'Página 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('la última página muestra las 2 restantes', async () => {
    const { screen } = await renderAstro(NewsPage, {
      params: { page: '4' },
      props: { pageNumber: 4 },
    });
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('marca Noticias como activo en la navegación', async () => {
    const { screen } = await renderAstro(NewsPage, { props: { pageNumber: 1 } });
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Noticias' })).toHaveAttribute('aria-current', 'true');
  });
});

describe('Inicio — últimas noticias', () => {
  it('muestra las 3 siguientes a la destacada y enlaza a todas', async () => {
    const { screen } = await renderAstro(Home);
    const section = within(screen.getByRole('region', { name: 'Últimas noticias' }));
    const titles = section
      .getAllByRole('article')
      .map((a) => within(a).getByRole('heading').textContent?.trim());
    expect(titles).toEqual(sorted.slice(1, 4).map((n) => n.title));
    expect(section.getByRole('link', { name: /ver todas las noticias/i })).toHaveAttribute(
      'href',
      '/noticias',
    );
  });
});
