/**
 * Ningún enlace interno debe llevar a un 404: renderiza todas las páginas y comprueba
 * que cada href interno corresponde a una ruta que existe en el build.
 */
import { describe, expect, it } from 'vitest';
import Home from '@/pages/index.astro';
import MapPage from '@/pages/mapa.astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import NotFound from '@/pages/404.astro';
import NewsList, { getStaticPaths as newsListPaths } from '@/pages/noticias/[...page].astro';
import Article, { getStaticPaths as articlePaths } from '@/pages/noticias/[slug].astro';
import { renderAstro } from '../utils/render';

const routes = new Set<string>([
  '/',
  '/mapa',
  '/fiestas',
  ...newsListPaths().map((p) => (p.params.page ? `/noticias/${p.params.page}` : '/noticias')),
  ...articlePaths().map((p) => `/noticias/${p.params.slug}`),
]);

const pages = [
  ['/', () => renderAstro(Home)],
  ['/mapa', () => renderAstro(MapPage)],
  ['/fiestas', () => renderAstro(FestivitiesPage)],
  ['/404', () => renderAstro(NotFound)],
  ...newsListPaths().map(
    (p) =>
      [
        `/noticias/${p.params.page ?? ''}`,
        () => renderAstro(NewsList, { props: p.props }),
      ] as const,
  ),
  ...articlePaths().map(
    (p) => [`/noticias/${p.params.slug}`, () => renderAstro(Article, { props: p.props })] as const,
  ),
] as const;

describe('enlaces internos', () => {
  it.each(pages)('%s no tiene enlaces rotos', async (_, render) => {
    const { document } = await render();
    const broken = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]'))
      .map((a) => a.getAttribute('href')!.split('#')[0]!.split('?')[0]! || '/')
      .filter((href) => !href.match(/\.(svg|png|ico|xml|txt)$/))
      .filter((href) => !routes.has(href.replace(/\/$/, '') || '/'));
    expect(broken).toEqual([]);
  });
});
