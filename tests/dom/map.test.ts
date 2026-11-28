import { describe, expect, it } from 'vitest';
import { within } from '@testing-library/dom';
import MapPage from '@/pages/mapa.astro';
import Home from '@/pages/index.astro';
import { SAMANIEGO, destinations } from '@config/location';
import { renderAstro } from '../utils/render';

const coords = `${SAMANIEGO.lat},${SAMANIEGO.lng}`;

describe('/mapa', () => {
  it('muestra el mapa de Samaniego de Google Maps', async () => {
    const { screen } = await renderAstro(MapPage);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Cómo llegar a Samaniego' }),
    ).toBeInTheDocument();
    const iframe = screen.getByTitle('Mapa de Samaniego en Google Maps');
    expect(iframe.tagName).toBe('IFRAME');
    expect(decodeURIComponent(iframe.getAttribute('src') ?? '')).toContain(coords);
  });

  it('ofrece usar la ubicación, elegir destino y modo de viaje', async () => {
    const { screen } = await renderAstro(MapPage);
    expect(screen.getByRole('button', { name: /usar mi ubicación/i })).toBeInTheDocument();
    const select = screen.getByLabelText('Destino');
    const options = within(select)
      .getAllByRole('option')
      .map((o) => o.textContent?.trim());
    expect(options).toEqual(destinations.map((d) => d.name));
    expect(screen.getByLabelText('En carro')).toBeChecked();
    expect(screen.getByLabelText('A pie')).not.toBeChecked();
  });

  it('el enlace de navegación está oculto hasta conocer la ubicación', async () => {
    const { document } = await renderAstro(MapPage);
    expect(document.querySelector('[data-directions-navigate]')).toHaveAttribute('hidden');
  });

  it('enlaza a Google Maps y explica el uso de la ubicación', async () => {
    const { screen } = await renderAstro(MapPage);
    expect(
      screen.getByRole('link', { name: /abrir en google maps/i }).getAttribute('href'),
    ).toMatch(/^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/);
    expect(screen.getByText(/no se guarda/i)).toBeInTheDocument();
  });

  it('marca Mapa como activo', async () => {
    const { screen } = await renderAstro(MapPage);
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }));
    expect(nav.getByRole('link', { name: 'Mapa' })).toHaveAttribute('aria-current', 'true');
  });
});

describe('Inicio — tarjeta de mapa', () => {
  it('incrusta Google Maps (carga diferida) y lleva a /mapa', async () => {
    const { screen } = await renderAstro(Home);
    const card = within(screen.getByRole('region', { name: 'Mapa de Samaniego' }));
    const iframe = card.getByTitle('Mapa de Samaniego en Google Maps');
    expect(iframe).toHaveAttribute('loading', 'lazy');
    expect(decodeURIComponent(iframe.getAttribute('src') ?? '')).toContain(coords);
    expect(card.getByRole('link', { name: /cómo llegar/i })).toHaveAttribute('href', '/mapa');
  });
});
