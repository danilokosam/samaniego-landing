import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import SiteHeader from '@components/layout/SiteHeader.astro';
import FestivitiesPage from '@/pages/fiestas.astro';
import MapPage from '@/pages/mapa.astro';
import NewsList from '@/pages/noticias/[...page].astro';
import Home from '@/pages/index.astro';
import { mainNav } from '@config/site';
import { renderAstro } from '../utils/render';

describe('Navegación en móvil', () => {
  it('la barra de navegación se oculta en móvil (solo desde md)', async () => {
    const { screen } = await renderAstro(SiteHeader);
    const nav = screen.getByRole('navigation', { name: 'Principal' });
    expect(nav.className).toMatch(/(^|\s)hidden(\s|$)/);
    expect(nav.className).toMatch(/md:block/);
  });

  it('el menú hamburguesa contiene toda la navegación y Contacto', async () => {
    const { document } = await renderAstro(SiteHeader, { props: { activeHref: '/fiestas' } });
    const menu = within(document.getElementById('site-menu') as HTMLElement);
    for (const item of mainNav) {
      expect(menu.getByRole('link', { name: item.label })).toHaveAttribute('href', item.href);
    }
    expect(menu.getByRole('link', { name: 'Contacto' })).toBeInTheDocument();
    expect(menu.getByRole('link', { name: 'Fiestas' })).toHaveAttribute('aria-current', 'page');
    expect(menu.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current');
  });
});

describe('Flecha de volver en subrutas', () => {
  it.each([
    ['/fiestas', () => renderAstro(FestivitiesPage), 'Inicio', '/'],
    ['/mapa', () => renderAstro(MapPage), 'Inicio', '/'],
    ['/noticias', () => renderAstro(NewsList, { props: { pageNumber: 1 } }), 'Inicio', '/'],
    [
      '/noticias/2',
      () => renderAstro(NewsList, { props: { pageNumber: 2 } }),
      'Noticias',
      '/noticias',
    ],
  ] as const)('%s tiene flecha de volver', async (_, render, label, href) => {
    const { screen } = await render();
    const link = screen.getByRole('link', { name: `Volver a ${label}` });
    expect(link).toHaveAttribute('href', href);
    expect(link).toHaveAttribute('data-back-link');
  });

  it('el inicio no tiene flecha de volver', async () => {
    const { screen } = await renderAstro(Home);
    expect(screen.queryByRole('link', { name: /^volver a/i })).not.toBeInTheDocument();
  });
});
