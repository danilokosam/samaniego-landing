import { describe, expect, it, vi } from 'vitest';
import { within, waitFor } from '@testing-library/dom';
import Home from '@/pages/index.astro';
import { fallbackPlaces } from '@data/places';
import { initExperiences } from '@lib/places/experiences';
import { rankPlaces } from '@lib/places/ranking';
import type { PlaceSummary } from '@/types';
import { mountAstro, renderAstro } from '../utils/render';

const live: PlaceSummary[] = [
  {
    id: 'a',
    name: 'Mirador del pueblo',
    category: 'Mirador',
    icon: 'camera',
    rating: 4.9,
    reviews: 312,
    href: 'https://maps.google.com/?cid=1',
    review: { text: 'Las mejores vistas del valle al atardecer.', author: 'Laura' },
  },
  {
    id: 'b',
    name: 'Iglesia principal',
    category: 'Iglesia',
    icon: 'landmark',
    rating: 4.8,
    reviews: 205,
    href: 'https://maps.google.com/?cid=2',
  },
];

const panelOf = (screen: { getByRole: (...args: any[]) => HTMLElement }) =>
  screen.getByRole('region', { name: 'Experiencias destacadas' });

const topSample = rankPlaces(fallbackPlaces, { limit: 3 });

describe('Experiencias destacadas — sin API key (reseñas de ejemplo)', () => {
  it('todos los lugares de respaldo tienen valoración y reseña de ejemplo', () => {
    for (const place of fallbackPlaces) {
      expect(place.sample).toBe(true);
      expect(place.rating).toBeGreaterThanOrEqual(4);
      expect(place.reviews).toBeGreaterThan(0);
      expect(place.review?.text.length).toBeGreaterThan(20);
    }
  });

  it('muestra el top 3 por ranking de reseñas, enlazado a Google Maps', async () => {
    const { screen } = await renderAstro(Home);
    const panel = within(panelOf(screen));
    const names = panel.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.trim());
    expect(names).toEqual(topSample.map((p) => p.name));
    const first = topSample[0]!;
    expect(
      panel.getByText(`Valoración ${first.rating!.toFixed(1)} de 5, ${first.reviews} reseñas`),
    ).toBeInTheDocument();
    expect(panel.getByText(new RegExp(first.review!.text.slice(0, 20)))).toBeInTheDocument();
    for (const link of panel.getAllByRole('link').filter((a) => a.closest('li'))) {
      expect(link.getAttribute('href')).toMatch(/^https:\/\/www\.google\.com\/maps\//);
    }
  });

  it('avisa de que las valoraciones son de ejemplo y no se atribuyen a Google', async () => {
    const { document } = await renderAstro(Home);
    expect(document.querySelector('[data-sample-note]')).not.toHaveAttribute('hidden');
    expect(document.querySelector('[data-sample-note]')).toHaveTextContent(/de ejemplo/i);
    expect(document.querySelector('[data-places-attribution]')).toHaveAttribute('hidden');
  });
});

describe('Experiencias destacadas — en cliente con Google Places', () => {
  it('sustituye el respaldo por el ranking de Google con nota, reseña y atribución', async () => {
    const { document, screen } = await mountAstro(Home);
    const root = document.querySelector<HTMLElement>('[data-experiences]')!;
    await initExperiences(root, { apiKey: 'KEY', loadPlaces: async () => live });

    const panel = within(panelOf(screen));
    await waitFor(
      () =>
        expect(
          panel.getAllByRole('heading', { level: 3 }).map((h) => h.textContent?.trim()),
        ).toEqual(live.map((p) => p.name)),
      { container: document.body },
    );
    expect(panel.getByText('Valoración 4.9 de 5, 312 reseñas')).toBeInTheDocument();
    expect(panel.getByText(/las mejores vistas del valle/i)).toBeInTheDocument();
    expect(panel.getByText(/laura/i)).toBeInTheDocument();
    expect(panel.getByRole('link', { name: /mirador del pueblo/i })).toHaveAttribute(
      'href',
      'https://maps.google.com/?cid=1',
    );
    const attribution = document.querySelector('[data-places-attribution]');
    expect(attribution).not.toHaveAttribute('hidden');
    expect(attribution).toHaveTextContent('Google Maps');
    expect(document.querySelector('[data-sample-note]')).toHaveAttribute('hidden');
  });

  it('si Google falla, conserva el respaldo', async () => {
    const { document, screen } = await mountAstro(Home);
    const root = document.querySelector<HTMLElement>('[data-experiences]')!;
    await initExperiences(root, {
      apiKey: 'KEY',
      loadPlaces: async () => {
        throw new Error('quota');
      },
    });
    const names = within(panelOf(screen))
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent?.trim());
    expect(names).toEqual(topSample.map((p) => p.name));
  });

  it('si Google no devuelve resultados válidos, conserva el respaldo', async () => {
    const { document } = await mountAstro(Home);
    const root = document.querySelector<HTMLElement>('[data-experiences]')!;
    await initExperiences(root, { apiKey: 'KEY', loadPlaces: async () => [] });
    expect(document.querySelector('[data-places-attribution]')).toHaveAttribute('hidden');
  });

  it('sin API key no llama a Google', async () => {
    const { document } = await mountAstro(Home);
    const loadPlaces = vi.fn(async () => live);
    await initExperiences(document.querySelector<HTMLElement>('[data-experiences]')!, {
      apiKey: undefined,
      loadPlaces,
    });
    expect(loadPlaces).not.toHaveBeenCalled();
  });
});
