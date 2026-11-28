import { beforeAll, describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import Home from '@/pages/index.astro';
import { renderAstro } from '../utils/render';

type Screen = Awaited<ReturnType<typeof renderAstro>>['screen'];
let screen: Screen;
let document: Document;

beforeAll(async () => {
  ({ screen, document } = await renderAstro(Home));
});

describe('Inicio — portal del pueblo (sin reservas)', () => {
  it.each(['Planear viaje', 'Itinerario a tu medida', 'Guardados', 'Hoteles', 'Alojamientos'])(
    'no muestra "%s"',
    (text) => {
      expect(document.body.textContent).not.toContain(text);
    },
  );

  it('no tiene perfil de usuario (no es una red social)', () => {
    expect(screen.queryByText('Invitado')).not.toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /invitado/i })).not.toBeInTheDocument();
  });
});

describe('Navegación principal', () => {
  it('enlaza Inicio, Noticias, Explorar y Mapa', () => {
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(nav.getByRole('link', { name: 'Noticias' })).toHaveAttribute('href', '/noticias');
    expect(nav.getByRole('link', { name: 'Explorar' })).toHaveAttribute('href', '/#experiencias');
    expect(nav.getByRole('link', { name: 'Mapa' })).toHaveAttribute('href', '/mapa');
  });

  it('marca Inicio como activo', () => {
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Inicio' })).toHaveAttribute('aria-current', 'true');
  });

  it('el menú lleva a Noticias, Cómo llegar y Contacto', () => {
    const menu = within(document.getElementById('site-menu') as HTMLElement);
    expect(menu.getByRole('link', { name: 'Noticias' })).toHaveAttribute('href', '/noticias');
    expect(menu.getByRole('link', { name: 'Cómo llegar' })).toHaveAttribute('href', '/mapa');
    expect(menu.getByRole('link', { name: 'Contacto' })).toBeInTheDocument();
  });
});

describe('Hero', () => {
  it('presenta Samaniego con acciones a noticias y a cómo llegar', () => {
    expect(screen.getByRole('heading', { level: 1, name: 'Samaniego' })).toBeInTheDocument();
    const actions = within(document.getElementById('hero-actions') as HTMLElement);
    expect(actions.getByRole('link', { name: /ver noticias/i })).toHaveAttribute(
      'href',
      '/noticias',
    );
    expect(actions.getByRole('link', { name: /cómo llegar/i })).toHaveAttribute('href', '/mapa');
  });
});

describe('Acciones rápidas', () => {
  it('ofrece Noticias, Restaurantes (Google Maps) y Cómo llegar', () => {
    const bar = within(screen.getByRole('navigation', { name: 'Acciones rápidas' }));
    expect(bar.getByRole('link', { name: /noticias/i })).toHaveAttribute('href', '/noticias');
    expect(bar.getByRole('link', { name: /restaurantes/i }).getAttribute('href')).toMatch(
      /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/,
    );
    expect(bar.getByRole('link', { name: /cómo llegar/i })).toHaveAttribute('href', '/mapa');
    expect(bar.getAllByRole('link')).toHaveLength(3);
  });
});
