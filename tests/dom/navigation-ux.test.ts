import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import SiteHeader from '@components/layout/SiteHeader.astro';
import NewsCard from '@components/blocks/NewsCard.astro';
import ArticlePage from '@/pages/noticias/[slug].astro';
import { getSortedNews } from '@lib/news';
import { renderAstro } from '../utils/render';

const news = getSortedNews()[2]!;

describe('Menú hamburguesa', () => {
  it('solo se muestra en móvil (oculto desde md)', async () => {
    const { screen } = await renderAstro(SiteHeader);
    const wrapper = screen.getByRole('button', { name: 'Abrir menú' }).parentElement!;
    expect(wrapper.className).toMatch(/(^|\s)md:hidden(\s|$)/);
  });

  it('la navegación principal tiene Fiestas en lugar de Explorar', async () => {
    const { screen } = await renderAstro(SiteHeader);
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.queryByRole('link', { name: 'Explorar' })).not.toBeInTheDocument();
    expect(nav.getByRole('link', { name: 'Fiestas' })).toHaveAttribute('href', '/fiestas');
  });
});

describe('View transitions entre páginas', () => {
  const css = readFileSync('src/styles/base.css', 'utf-8');

  it('activa las transiciones nativas entre documentos', () => {
    expect(css).toMatch(/@view-transition\s*{\s*navigation:\s*auto;?\s*}/);
  });

  it('mantiene fija la cabecera durante la transición', () => {
    expect(css).toMatch(/view-transition-name:\s*site-header/);
  });

  it('respeta prefers-reduced-motion', () => {
    const reduced = css.slice(css.indexOf('prefers-reduced-motion'));
    expect(reduced).toMatch(/::view-transition/);
  });

  it('el título de la card y el del artículo comparten nombre de transición', async () => {
    const name = `view-transition-name: news-${news.slug}`;
    const card = await renderAstro(NewsCard, { props: { ...news } });
    expect(card.screen.getByRole('link', { name: news.title }).getAttribute('style')).toContain(
      name,
    );

    const article = await renderAstro(ArticlePage, { props: { slug: news.slug } });
    const h1 = article.screen.getByRole('heading', { level: 1 });
    expect(h1.getAttribute('style')).toContain(name);
    expect(h1).not.toHaveAttribute('data-animate');
  });
});
