import { describe, expect, it, vi } from 'vitest';
import { Window } from 'happy-dom';
import { bestReview, mapGooglePlace, rankPlaces } from '@lib/places/ranking';
import { loadPlacesLibrary, searchTopPlaces, type GooglePlaceLike } from '@lib/places/google';
import type { PlaceSummary } from '@/types';

const place = (over: Partial<PlaceSummary>): PlaceSummary => ({
  id: over.name ?? 'x',
  name: 'Lugar',
  category: 'Parque',
  icon: 'trees',
  href: 'https://maps.google.com/?cid=1',
  ...over,
});

describe('rankPlaces', () => {
  it('ordena por media bayesiana: muchas reseñas buenas superan pocas perfectas', () => {
    const ranked = rankPlaces(
      [
        place({ name: 'Perfecto con 3', rating: 5, reviews: 3 }),
        place({ name: 'Muy bueno con 300', rating: 4.7, reviews: 300 }),
        place({ name: 'Bueno con 80', rating: 4.4, reviews: 80 }),
      ],
      { minReviews: 1 },
    );
    expect(ranked.map((p) => p.name)).toEqual([
      'Muy bueno con 300',
      'Bueno con 80',
      'Perfecto con 3',
    ]);
  });

  it('descarta lugares sin valoración, con nota baja o con pocas reseñas', () => {
    const ranked = rankPlaces([
      place({ name: 'Sin datos' }),
      place({ name: 'Nota baja', rating: 3.6, reviews: 500 }),
      place({ name: 'Pocas reseñas', rating: 4.9, reviews: 2 }),
      place({ name: 'Válido', rating: 4.5, reviews: 40 }),
    ]);
    expect(ranked.map((p) => p.name)).toEqual(['Válido']);
  });

  it('limita el número de resultados', () => {
    const many = Array.from({ length: 8 }, (_, i) =>
      place({ name: `L${i}`, rating: 4.5, reviews: 10 + i }),
    );
    expect(rankPlaces(many, { limit: 3 })).toHaveLength(3);
  });
});

describe('bestReview', () => {
  it('elige la reseña positiva mejor valorada con texto y la acorta en un límite de palabra', () => {
    const review = bestReview([
      { rating: 3, text: 'Regular', author: 'A' },
      { rating: 5, text: '', author: 'B' },
      {
        rating: 5,
        text: 'Un lugar precioso para caminar en familia, con vistas increíbles de las montañas y un ambiente muy tranquilo durante toda la tarde y la noche.',
        author: 'C',
      },
    ]);
    expect(review?.author).toBe('C');
    expect(review!.text.length).toBeLessThanOrEqual(121);
    expect(review!.text.endsWith('…')).toBe(true);
    expect(review!.text).not.toMatch(/\s…$/);
  });

  it('devuelve undefined si no hay reseñas positivas con texto', () => {
    expect(bestReview([{ rating: 2, text: 'Malo', author: 'A' }])).toBeUndefined();
    expect(bestReview(undefined)).toBeUndefined();
  });
});

describe('mapGooglePlace', () => {
  const google: GooglePlaceLike = {
    id: 'abc',
    displayName: 'Parque Sol Andino',
    rating: 4.6,
    userRatingCount: 128,
    googleMapsURI: 'https://maps.google.com/?cid=123',
    primaryType: 'park',
    primaryTypeDisplayName: 'Parque',
    reviews: [
      { rating: 5, text: 'Muy bonito y limpio', authorAttribution: { displayName: 'Ana' } },
    ],
  };

  it('convierte un Place de Google en un resumen con icono por tipo', () => {
    expect(mapGooglePlace(google)).toEqual({
      id: 'abc',
      name: 'Parque Sol Andino',
      category: 'Parque',
      icon: 'trees',
      rating: 4.6,
      reviews: 128,
      href: 'https://maps.google.com/?cid=123',
      review: { text: 'Muy bonito y limpio', author: 'Ana' },
    });
  });

  it('tolera campos ausentes', () => {
    const minimal = mapGooglePlace({ id: 'z', displayName: 'Sitio' });
    expect(minimal).toMatchObject({ id: 'z', name: 'Sitio', category: 'Lugar', icon: 'map-pin' });
    expect(minimal?.rating).toBeUndefined();
  });

  it('descarta lugares sin nombre o sin enlace', () => {
    expect(mapGooglePlace({ id: 'z' })).toBeUndefined();
  });
});

describe('searchTopPlaces', () => {
  it('consulta Places cerca de Samaniego en español y devuelve el top deduplicado', async () => {
    const searchByText = vi.fn(async (_request: Record<string, unknown>) => ({
      places: [
        {
          id: '1',
          displayName: 'Iglesia',
          rating: 4.8,
          userRatingCount: 210,
          googleMapsURI: 'u1',
          primaryType: 'church',
        },
        {
          id: '2',
          displayName: 'Parque',
          rating: 4.5,
          userRatingCount: 90,
          googleMapsURI: 'u2',
          primaryType: 'park',
        },
        {
          id: '1',
          displayName: 'Iglesia',
          rating: 4.8,
          userRatingCount: 210,
          googleMapsURI: 'u1',
          primaryType: 'church',
        },
        { id: '3', displayName: 'Tienda', rating: 3.1, userRatingCount: 40, googleMapsURI: 'u3' },
      ],
    }));
    const result = await searchTopPlaces(
      { Place: { searchByText } },
      { center: { lat: 1.3, lng: -77.6 } },
    );

    expect(result.map((p) => p.name)).toEqual(['Iglesia', 'Parque']);
    expect(searchByText).toHaveBeenCalledTimes(1);
    const request = searchByText.mock.calls[0]![0] as Record<string, any>;
    expect(request.textQuery).toMatch(/Samaniego/);
    expect(request.language).toBe('es');
    expect(request.locationBias).toMatchObject({ center: { lat: 1.3, lng: -77.6 } });
    expect(request.fields).toEqual(
      expect.arrayContaining(['rating', 'userRatingCount', 'reviews', 'googleMapsURI']),
    );
  });
});

describe('loadPlacesLibrary', () => {
  it('inyecta el script de Maps JS con la key y resuelve la librería places', async () => {
    const window = new Window({
      settings: {
        disableJavaScriptFileLoading: true,
        disableJavaScriptEvaluation: true,
        handleDisabledFileLoadingAsSuccess: true,
      },
    });
    const importLibrary = vi.fn(async () => ({ Place: { searchByText: vi.fn() } }));
    const promise = loadPlacesLibrary(
      'KEY',
      window as unknown as Parameters<typeof loadPlacesLibrary>[1],
    );

    const script = window.document.querySelector('script[src*="maps.googleapis.com"]');
    const src = new URL(script!.getAttribute('src')!);
    expect(src.searchParams.get('key')).toBe('KEY');
    expect(src.searchParams.get('loading')).toBe('async');
    expect(src.searchParams.get('language')).toBe('es');

    // Simula que el script de Google termina de cargar.
    (window as any).google = { maps: { importLibrary } };
    (window as any)[src.searchParams.get('callback')!]();

    await expect(promise).resolves.toHaveProperty('Place');
    expect(importLibrary).toHaveBeenCalledWith('places');
  });
});
